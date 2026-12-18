const test = require('node:test')
const assert = require('node:assert')
const os = require('node:os')
const path = require('node:path')
const { spawnSync } = require('node:child_process')
const { left, bar, render } = require('./uso')

const now = Date.parse('2026-12-18T12:00:00Z')
const flat = n => (typeof n === 'string' ? n : n.children.map(flat).join(n.type === 'row' ? ' '.repeat(n.props.gap) : ''))
const state = {
  account: { rate_limits: [{
    limit_id: 'codex',
    primary_limit: { used_percent: 99, window_minutes: 300, resets_at: now / 1000 + 72 * 60 },
    secondary_limit: { used_percent: 13, window_minutes: 10080, resets_at: now / 1000 + 110 * 3600 },
  }] },
  thread: { name: null, model: { display_name: 'GPT', reasoning_level: 'high' }, workspace: { cwd: path.join(os.homedir(), 'x') } },
}

test('countdown', () => {
  assert.equal(left(now + 42.2 * 60_000, now), '43m')
  assert.equal(left(now + 299 * 60_000, now), '4h59m')
  assert.equal(left(now + 110 * 3600_000, now), '4d14h')
})
test('bars', () => {
  assert.equal(bar(0), '░░░░░░░░')
  assert.equal(bar(130), '████████')
})
test('footer', () => {
  assert.equal(flat(render(state, now)), `1h12m ████████  99%   4d14h █░░░░░░░  13%   GPT high   ~${path.sep}x`)
  assert.equal(flat(render({}, now)), '')
})
test('answers MCP requests and survives bad input', () => {
  const ask = (id, method, params) => JSON.stringify({ jsonrpc: '2.0', id, method, params })
  const input = ['{bad', JSON.stringify({ method: 'notifications/initialized' }), ask(1, 'tools/list'), ask(2, 'nope'),
    ask(3, 'resources/read', { uri: 'ui://uso/footer', _meta: { 'com.openai/codex-statusline-state': state } })].join('\n')
  const out = spawnSync(process.execPath, [path.join(__dirname, 'uso.js')], { input, encoding: 'utf8' }).stdout.trim().split('\n').map(l => JSON.parse(l))
  assert.equal(out.length, 4)
  assert.equal(out[1].result.tools[0].name, 'uso')
  assert.equal(out[2].error.code, -32601)
  assert.match(flat(JSON.parse(out[3].result.contents[0].text)), /████████  99%/)
})
