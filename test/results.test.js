import test from 'node:test'
import assert from 'node:assert/strict'
import { questions } from '../site/questions.js'
import { summarise } from '../site/results.js'

test('the fixed length includes context, examples and another way to ask each question', () => {
  assert.equal(questions.length, 12)
  for (const group of ['attention', 'activity']) {
    assert.equal(questions.filter(q => q.group === group).length, 5)
  }
  for (const question of questions) {
    assert.equal(new Set(question.prompts).size, 2)
    assert.ok(question.insight && question.examples.length >= 2)
  }
})

test('counts often and very often separately from sometimes, never and missing', () => {
  const result = summarise([3, 1, 3, 0, null, 2, 4, 3, 2, null, 4, ['Home']])
  assert.equal(result.answered, 10)
  assert.equal(result.pattern, 'attention')
  assert.deepEqual(result.attention, {
    frequent: 3, answered: 4, skipped: 1,
    topics: ['Losing the thread', 'Finishing tasks', 'Remembering plans'],
  })
  assert.deepEqual(result.activity, { frequent: 1, answered: 4, skipped: 1, topics: ['Waiting your turn'] })
  assert.equal(result.tips[0].topic, 'Remembering plans')
})

test('a skip that could change the comparison is not silently scored as never', () => {
  const answers = [3, 3, 4, 3, 4, 1, 1, 1, 0, null, 0, null]
  assert.equal(summarise(answers).pattern, 'uncertain')
  answers[9] = 0
  assert.equal(summarise(answers).pattern, 'attention')
  answers[9] = 3
  const both = summarise(answers)
  assert.equal(both.pattern, 'both')
  assert.deepEqual(both.tips.map(item => item.group), ['attention', 'activity'])
})

test('childhood and impact change advice without adding points', () => {
  const traits = [4, 3, 1, 3, 0, 3, 2, 2, 1, 2]
  const impact = summarise([...traits, 3, ['Work or study', 'Relationships']])
  const noImpact = summarise([...traits, 0, ['Nowhere']])
  assert.equal(impact.pattern, 'activity')
  assert.equal(noImpact.pattern, 'activity')
  assert.match(impact.next.text, /childhood/)
  assert.notEqual(impact.next.title, noImpact.next.title)
  assert.equal(noImpact.tips[0].group, 'activity')
})

test('daily difficulties prompt GP advice even without frequent answers', () => {
  const result = summarise([...Array(10).fill(0), null, ['Home']])
  assert.equal(result.pattern, 'neither')
  assert.equal(result.tips.length, 0)
  assert.match(result.next.title, /GP/)
  assert.match(result.next.text, /can’t remember/)
})

test('skipping everything or most of one group never implies a low or one-sided score', () => {
  const empty = summarise(Array(12).fill(null))
  assert.equal(empty.answered, 0)
  assert.equal(empty.pattern, 'partial')
  assert.equal(empty.tips.length, 0)
  assert.equal(summarise([4, 0, 4, 0, 4, null, 4, null, 4, null, 3, ['Home']]).pattern, 'partial')
})
