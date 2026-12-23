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

test('the desktop result explains the two highest ratings and keeps the scales in question order', () => {
  const report = summarise([4, 2, 4, 1, 3, 3, 3, 0, 2, 1, 3, ['Home', 'Work or study']])
  assert.equal(report.reflection.highlight, 'inattentive ADHD')
  assert.equal(report.reflection.detail, 'You said you very often lose track of what you’re reading and leave the last step of a task unfinished.')
  assert.deepEqual(report.traits.attention.map(row => row.index), [0, 2, 4, 6, 8])
  assert.deepEqual(report.traits.activity.map(row => row.answer), [2, 1, 3, 0, 1])
  assert.equal(report.attention.frequent, 4)
  assert.equal(report.activity.frequent, 1)
  assert.match(report.next.text, /at home and at work or study/)
})

test('two frequent experiences get a specific explanation without a group match', () => {
  const report = summarise([1, 1, 3, 1, 2, 2, 4, 0, 1, 1, 2, ['Home']])
  assert.equal(report.pattern, 'neither')
  assert.equal(report.reflection.title, 'Two inattentive traits came up often')
  assert.match(report.reflection.detail, /^You said you very often forget plans and often leave tasks unfinished\./)
  assert.equal(report.traits.attention[3].trait, 'Forgetting plans')
  assert.match(report.next.text, /at home/)
})

test('each trait uses the selected wording and never invents a second example', () => {
  for (const [i, question] of questions.entries()) {
    if (!question.trait) continue
    assert.equal(new Set(question.phrases).size, 2)
    for (const version of [0, 1]) {
      const answers = Array(12).fill(null)
      answers.fill(0, 0, 10)
      answers[i] = 3
      const { reflection } = summarise(answers, { [i]: version })
      assert.match(reflection.title, /^One .*trait came up often$/)
      assert.ok(reflection.detail.startsWith(`You said you often ${question.phrases[version]}.`))
    }
  }
  const alt = summarise([4, 0, 3, 0, 3, 0, 0, 0, 0, 0, null, null], [1])
  assert.match(alt.reflection.detail, /lose the thread of a conversation/)
  assert.doesNotMatch(alt.reflection.detail, /reading/)
})

test('three frequent answers in one or both groups change which examples lead', () => {
  const answers = [4, 3, 3, 4, 2, 3, 0, 0, 0, 0, null, ['Nowhere']]
  const activity = summarise(answers)
  assert.equal(activity.reflection.highlight, 'hyperactive-impulsive ADHD')
  assert.match(activity.reflection.detail, /very often jump in .* and often feel the urge/)
  assert.doesNotMatch(activity.reflection.detail, /reading/)
  answers[4] = 3
  const both = summarise(answers)
  assert.equal(both.pattern, 'both')
  assert.match(both.reflection.detail, /very often lose track .* and jump in .*combined ADHD/)
  assert.deepEqual(both.tips.map(item => item.index), [0, 3])
})

test('mixed frequent, occasional and rare answers get distinct explanations', () => {
  const answers = [4, 3, 4, 3, 0, 0, 0, 0, 0, 0, 4, ['Relationships', 'Elsewhere']]
  const mixed = summarise(answers)
  assert.equal(mixed.reflection.title, 'Four traits came up often')
  assert.match(mixed.reflection.detail, /reading and often feel the urge/)
  assert.match(mixed.next.text, /in your relationships and in another part of your life/)
  answers.fill(1, 0, 10)
  assert.match(summarise(answers).reflection.detail, /Never or Rarely/)
  answers[5] = 2
  const occasional = summarise(answers)
  assert.match(occasional.reflection.detail, /sometimes tap your feet/)
  assert.equal(occasional.reflection.highlight, undefined)
  assert.match(occasional.next.title, /GP/)
})

test('skipped rows remain distinct from Never even when there are only context answers', () => {
  const answers = [4, 3, 4, 3, 3, 0, null, 1, null, null, 4, ['Home']]
  const uncertain = summarise(answers)
  assert.equal(uncertain.pattern, 'uncertain')
  assert.match(uncertain.reflection.detail, /Review answers/)
  assert.equal(uncertain.reflection.highlight, undefined)
  assert.deepEqual(uncertain.traits.activity.map(row => row.answer), [3, 3, 0, 1, null])
  answers[9] = 0
  assert.equal(summarise(answers).pattern, 'attention')
  answers.fill(null, 0, 10)
  const partial = summarise(answers)
  assert.equal(partial.answered, 2)
  assert.equal(partial.attention.answered, 0)
  assert.equal(partial.activity.answered, 0)
  assert.equal(partial.tips.length, 0)
  assert.match(partial.reflection.detail, /Review answers/)
  assert.doesNotMatch(partial.reflection.detail, /You said|Never/)
})
