import { expect, test } from 'claude-code/testing'

import { bar, label, nextMonth, when } from './register'

test('bars and labels stay a fixed width', async () => {
  expect(bar(0, 8)).toBe('░░░░░░░░')
  expect(bar(50, 8)).toBe('████░░░░')
  expect(bar(130, 8)).toBe('████████')
  expect(label(7.4)).toBe('  7%')
  expect(label(100)).toBe('100%')
  expect(when(new Date(2026, 11, 18, 17, 5).toISOString())).toBe('18/12 17:05')
  expect(when(nextMonth(new Date(2026, 11, 18)))).toBe('01/01 00:00')
})
