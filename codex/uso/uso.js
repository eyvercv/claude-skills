// Codex hook (SessionStart, Stop): prints the 5-hour and weekly usage as bars with a countdown.
// Codex's own footer only takes built-in text items, so the bars travel in the hook's systemMessage.
const fs = require('fs')
const os = require('os')
const path = require('path')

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

// Last account limits in a session log; other limit ids ("premium") come with empty windows.
function lastLimits(text) {
  for (const line of text.split('\n').reverse()) {
    if (!line.includes('"rate_limits"')) continue
    try {
      const r = JSON.parse(line).payload?.rate_limits
      if (r?.limit_id === 'codex' && (r.primary || r.secondary)) return r
    } catch {} // a line still being written
  }
  return null
}

function render(limits, now) {
  return [limits.primary, limits.secondary].filter(Boolean).map(w => {
    const at = w.resets_at * 1000
    const reset = at <= now // the window already restarted since this was logged
    const p = reset ? 0 : w.used_percent
    const tag = reset ? (w.window_minutes >= 10080 ? 'sem' : `${Math.round(w.window_minutes / 60)}h`) : left(at, now)
    const color = p >= 90 ? 31 : p >= 70 ? 33 : 32
    return `${tag} \x1b[${color}m${bar(p)}\x1b[0m ${Math.round(p)}%`
  }).join('   ')
}

// Limits belong to the account, so the most recently written session has the freshest ones.
function newestLimits(dir) {
  const files = fs.readdirSync(dir, { recursive: true })
    .filter(f => f.endsWith('.jsonl'))
    .map(f => path.join(dir, f))
    .map(f => ({ f, t: fs.statSync(f).mtimeMs }))
    .sort((a, b) => b.t - a.t)
    .slice(0, 10)
  for (const { f } of files) {
    const r = lastLimits(fs.readFileSync(f, 'utf8'))
    if (r) return r
  }
  return null
}

if (require.main === module) {
  let out = {}
  try {
    const home = process.env.CODEX_HOME || path.join(os.homedir(), '.codex')
    const limits = newestLimits(path.join(home, 'sessions'))
    if (limits) out = { systemMessage: render(limits, Date.now()) }
  } catch {} // the bars are decoration: never fail a Codex turn over them
  console.log(JSON.stringify(out))
}

module.exports = { left, bar, lastLimits, render }
