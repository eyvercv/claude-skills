// Codex status line provider (MCP over stdio): the 5-hour and weekly usage as bars with a countdown,
// then model, folder and thread name. Codex sends the limits and reads this again every second.
const os = require('os')
const readline = require('readline')

const URI = 'ui://uso/footer'
const TOOL = {
  name: 'uso',
  title: 'Barras de uso',
  description: 'Draws the usage bars in the Codex footer. Not for the agent to call.',
  inputSchema: { type: 'object', properties: {} },
  _meta: { 'openai/ui': { entrypoints: [{ type: 'statusline', resourceUri: URI }] } },
}

// Time left until `at` (ms): "43m", "4h59m" under a day, else "4d14h". Same format as mods/uso.
function left(at, now) {
  const m = Math.max(0, Math.ceil((at - now) / 60_000))
  if (m < 60) return `${m}m`
  const h = Math.floor(m / 60)
  return h < 24 ? `${h}h${String(m % 60).padStart(2, '0')}m` : `${Math.floor(h / 24)}d${h % 24}h`
}

function bar(p, width = 8) {
  const n = Math.max(0, Math.min(width, Math.round((p / 100) * width)))
  return '█'.repeat(n) + '░'.repeat(width - n)
}

const text = (s, color) => ({ type: 'text', props: { preserveWhitespace: true, ...(color && { color }) }, children: [s] })
const row = (gap, children) => ({ type: 'row', props: { gap, rowGap: 0, wrap: 'wrap' }, children })

function limit(w, now) {
  const p = w.used_percent
  const tag = w.resets_at ? left(w.resets_at * 1000, now) : w.window_minutes >= 10080 ? 'sem' : '5h'
  const color = p >= 90 ? 'red' : p >= 70 ? 'yellow' : 'green'
  return {
    type: 'text',
    props: { preserveWhitespace: true },
    children: [text(`${tag} `, '#8a8a8a'), text(bar(p), color), text(`${Math.round(p)}%`.padStart(5))],
  }
}

function render(state, now) {
  const limits = state.account?.rate_limits?.find(r => r.limit_id === 'codex')
  const bars = [limits?.primary_limit, limits?.secondary_limit].filter(Boolean).map(w => limit(w, now))
  const { model, workspace, name } = state.thread ?? {}
  const home = os.homedir()
  const cwd = workspace?.cwd
  const info = [
    [[model?.display_name, model?.reasoning_level, model?.service_tier_display_name?.toLowerCase()].filter(Boolean).join(' '), 'status-model'],
    [cwd?.startsWith(home) ? `~${cwd.slice(home.length)}` : cwd, 'status-path'],
    [name, 'status-thread'],
  ].filter(([s]) => s).map(([s, color]) => text(s, color))
  return row(3, [...bars, ...info])
}

function respond(method, params = {}) {
  switch (method) {
    case 'initialize':
      return { protocolVersion: '2025-06-18', capabilities: { tools: {}, resources: {} }, serverInfo: { name: 'uso', version: '1.0' } }
    case 'ping': return {}
    case 'tools/list': return { tools: [TOOL] }
    case 'tools/call': return { content: [{ type: 'text', text: `The status line is ${URI}.` }] }
    case 'resources/list': return { resources: [{ name: 'footer', uri: URI, mimeType: 'application/json' }] }
    case 'resources/templates/list': return { resourceTemplates: [] }
    case 'resources/read': {
      if (params.uri !== URI) throw Object.assign(new Error('Unknown resource URI'), { code: -32602 })
      const tree = render(params._meta?.['com.openai/codex-statusline-state'] ?? {}, Date.now())
      return { contents: [{ uri: URI, mimeType: 'application/json', text: JSON.stringify(tree) }] }
    }
    default: throw Object.assign(new Error('Method not found'), { code: -32601 })
  }
}

if (require.main === module) {
  readline.createInterface({ input: process.stdin }).on('line', line => {
    const reply = { jsonrpc: '2.0', id: null }
    try {
      const { id, method, params } = JSON.parse(line)
      if (id === undefined) return // notification
      reply.id = id
      reply.result = respond(method, params)
    } catch (e) {
      reply.error = { code: e.code ?? -32603, message: e.message }
    }
    console.log(JSON.stringify(reply))
  })
}

module.exports = { left, bar, render }
