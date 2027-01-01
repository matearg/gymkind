import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { AREAS, getExercise } from './routines.js'

const all = AREAS.flatMap(a => a.exercises.flatMap(e => [e.main, e.alt]))

test('three areas with five exercises and an alternative each', () => {
  assert.deepEqual(AREAS.map(a => a.id), ['piernas', 'torso', 'core'])
  for (const a of AREAS) assert.equal(a.exercises.length, 5)
  assert.equal(new Set(all.map(e => e.name)).size, 30)
})
test('every exercise is complete', () => {
  for (const e of all) {
    for (const key of ['name', 'muscle', 'find', 'avoid']) assert.ok(e[key], `${e.name}: ${key}`)
    assert.ok(e.setup.length && e.steps.length, e.name)
    assert.ok(e.seconds === null || e.seconds === 30, e.name)
    assert.ok(e.weight === null || e.weight.length > 0, e.name)
  }
})
test('wger clips exist and have a credit; YouTube ids are valid', () => {
  for (const { name, video: v } of all) {
    if (v.type === 'wger') {
      assert.ok(v.author && v.source.startsWith('https://wger.de/'), name)
      for (const ext of ['mp4', 'jpg']) assert.ok(existsSync(`public/videos/${v.slug}.${ext}`), name)
    } else {
      assert.match(v.id, /^[\w-]{11}$/, name)
      assert.ok(v.title && v.channel, name)
    }
  }
})
test('getExercise follows swaps', () => {
  const s = { area: 'piernas', index: 1, swapped: [false, true, false, false, false] }
  assert.equal(getExercise(s).name, 'Zancada con mancuernas')
})
test('the weight pin is explained wherever it is mentioned', () => {
  const pinned = all.filter(e => e.weight?.includes('pasador'))
  assert.ok(pinned.length > 0)
  for (const e of pinned) assert.match(e.weight, /pila de placas con números.*clavija/, e.name)
})
test('the seated calf raise is loaded while the safety lock is on', () => {
  const { setup } = all.find(e => e.video.slug === 'talones-sentado')
  const load = setup.findIndex(s => s.includes('disco'))
  const unlock = setup.findIndex(s => s.includes('suelta el seguro'))
  assert.ok(load >= 0 && load < unlock)
})
