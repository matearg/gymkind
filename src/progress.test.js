import test, { beforeEach } from 'node:test'
import assert from 'node:assert/strict'
import { saveProgress, loadProgress, isSafetyAccepted, acceptSafety } from './progress.js'

const resting = {
  area: 'torso', phase: 'rest', index: 2, set: 2,
  swapped: [false, false, true, false, false], restUntil: 1_090_000, changedAt: 1_000_000,
}

beforeEach(() => {
  const items = new Map()
  globalThis.localStorage = {
    getItem: key => items.get(key) ?? null,
    setItem: (key, value) => items.set(key, String(value)),
    removeItem: key => items.delete(key),
  }
})

test('restores the same state', () => {
  saveProgress(resting)
  assert.deepEqual(loadProgress(resting.changedAt + 1000), resting)
})
test('drops progress older than 12 hours', () => {
  saveProgress(resting)
  assert.ok(loadProgress(resting.changedAt + 12 * 3_600_000))
  assert.equal(loadProgress(resting.changedAt + 12 * 3_600_000 + 1), null)
})
test('plan, done and null clear what was saved', () => {
  for (const s of [{ ...resting, phase: 'plan' }, { ...resting, phase: 'done' }, null]) {
    saveProgress(resting); saveProgress(s)
    assert.equal(loadProgress(resting.changedAt), null)
  }
})
test('ignores damaged data', () => {
  const bad = ['{', 'null', '{}', ...[{ area: 'x' }, { index: 7 }, { set: 0 }, { swapped: [] }, { restUntil: null }]
    .map(change => JSON.stringify({ ...resting, ...change }))]
  for (const text of bad) {
    localStorage.setItem('gymkind.progress', text)
    assert.equal(loadProgress(resting.changedAt), null, text)
  }
})
test('works when storage is blocked', () => {
  globalThis.localStorage = { getItem() { throw Error() }, setItem() { throw Error() }, removeItem() { throw Error() } }
  saveProgress(resting); acceptSafety()
  assert.equal(loadProgress(0), null)
  assert.equal(isSafetyAccepted(), false)
})
test('remembers that the safety note was accepted', () => {
  assert.equal(isSafetyAccepted(), false)
  acceptSafety()
  assert.equal(isSafetyAccepted(), true)
})
