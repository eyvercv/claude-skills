import { expect, test } from 'claude-code/testing'

import { bar, label, left, nextMonth, when } from './register'

test('bars and labels stay a fixed width', async () => {
  expect(bar(0, 8)).toBe('░░░░░░░░')
  expect(bar(50, 8)).toBe('████░░░░')
  expect(bar(130, 8)).toBe('████████')
  expect(label(7.4)).toBe('  7%')
  expect(label(100)).toBe('100%')
  expect(when(new Date(2026, 11, 18, 17, 5).toISOString())).toBe('18/12 17:05')
  expect(when(nextMonth(new Date(2026, 11, 18)))).toBe('01/01 00:00')
  const now = Date.parse('2026-12-18T12:00:00Z')
  expect(left('2026-12-18T12:42:10Z', now)).toBe('43m')
  expect(left('2026-12-18T16:59:00Z', now)).toBe('4h59m')
  expect(left('2026-12-23T10:00:00Z', now)).toBe('4d22h')
  expect(left('2026-12-18T11:00:00Z', now)).toBe('0m')
})
