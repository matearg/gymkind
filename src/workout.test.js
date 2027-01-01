import test from 'node:test'
import assert from 'node:assert/strict'
import { workoutReducer as reduce, secondsLeft } from './workout.js'

const T = 1_000_000
// Runs actions 1 s apart, so the double-tap guard doesn't apply
const run = (...types) => types.reduce(
  (s, type, i) => reduce(s, { type, now: T + (i + 1) * 1000 }),
  reduce(null, { type: 'choose', area: 'piernas', now: T }))

test('choosing shows the plan; starting opens set 1 of exercise 1', () => {
  assert.equal(run().phase, 'plan')
  const s = run('start')
  assert.deepEqual([s.phase, s.index, s.set], ['exercise', 0, 1])
})
test('a finished set starts a 90 s rest that already points to the next set', () => {
  const s = run('start', 'setDone')
  assert.deepEqual([s.phase, s.index, s.set], ['rest', 0, 2])
  assert.equal(s.restUntil, s.changedAt + 90_000)
})
test('set 3 leads to the next exercise', () => {
  const s = run('start', 'setDone', 'endRest', 'setDone', 'endRest', 'setDone')
  assert.deepEqual([s.phase, s.index, s.set], ['rest', 1, 1])
})
test('15 sets lead to cardio without a rest, then done, then home', () => {
  const sets = ['start', ...Array(14).fill(['setDone', 'endRest']).flat(), 'setDone']
  assert.equal(run(...sets).phase, 'cardio')
  assert.equal(run(...sets, 'endCardio').phase, 'done')
  assert.equal(run(...sets, 'endCardio', 'home'), null)
})
test('swapping restarts the sets and swapping again goes back', () => {
  const s = run('start', 'setDone', 'endRest', 'swap')
  assert.deepEqual([s.set, s.swapped[0], s.swapped[1]], [1, true, false])
  assert.equal(run('start', 'swap', 'swap').swapped[0], false)
})
test('actions from another phase change nothing', () => {
  const s = run('start')
  assert.equal(reduce(s, { type: 'endCardio', now: T + 9000 }), s)
})
test('a double tap does not skip the rest', () => {
  const s = run('start', 'setDone')
  assert.equal(reduce(s, { type: 'endRest', now: s.changedAt + 200 }), s)
  assert.equal(reduce(s, { type: 'endRest', now: s.changedAt + 600 }).phase, 'exercise')
})
test('the countdown stays between 0 and 90', () => {
  const s = run('start', 'setDone')
  assert.equal(secondsLeft(s, s.changedAt + 30_000), 60)
  assert.equal(secondsLeft(s, s.changedAt + 3_600_000), 0)
  assert.equal(secondsLeft(s, s.changedAt - 3_600_000), 90)
})
test('buttons work after the clock moves back', () => {
  const s = run('start', 'setDone')
  assert.equal(reduce(s, { type: 'endRest', now: s.changedAt - 3_600_000 }).phase, 'exercise')
})
test('a double tap does not skip the summary', () => {
  const s = run('start', ...Array(14).fill(['setDone', 'endRest']).flat(), 'setDone', 'endCardio')
  assert.equal(reduce(s, { type: 'home', now: s.changedAt + 200 }), s)
})
test('a double tap on continue does not finish a set', () => {
  const saved = run('start')
  const s = reduce(null, { type: 'restore', state: saved, now: T + 3_600_000 })
  assert.deepEqual(s, { ...saved, changedAt: T + 3_600_000 })
  assert.equal(reduce(s, { type: 'setDone', now: s.changedAt + 200 }), s)
})
