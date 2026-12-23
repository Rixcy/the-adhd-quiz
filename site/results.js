import { questions } from './questions.js'

function count(items) {
  const answered = items.filter(item => item.answer !== null)
  const frequent = answered.filter(item => item.answer >= 3)
  return {
    frequent: frequent.length,
    topics: frequent.map(item => item.topic),
    answered: answered.length,
    skipped: items.length - answered.length,
  }
}

function compare(attention, activity) {
  if (attention.answered < 3 || activity.answered < 3) return 'partial'

  // Leave the comparison open if different answers to skipped questions could change it.
  for (const group of [attention, activity]) {
    if (group.frequent < 3 && group.frequent + group.skipped >= 3) return 'uncertain'
  }

  if (attention.frequent >= 3 && activity.frequent >= 3) return 'both'
  if (attention.frequent >= 3) return 'attention'
  if (activity.frequent >= 3) return 'activity'
  return 'neither'
}

export const reflections = {
  attention: {
    title: 'Inattention stood out',
    detail: 'You described more frequent difficulties with focus, organisation or follow-through. These can be part of inattentive ADHD, even without much visible restlessness.',
  },
  activity: {
    title: 'Restlessness and impulses stood out',
    detail: 'You more often described an urge to move or difficulty pausing before acting. These experiences can be part of hyperactive-impulsive ADHD.',
  },
  both: {
    title: 'Both patterns stood out',
    detail: 'You often noticed difficulties in both groups. In combined ADHD, people experience inattention as well as hyperactivity or impulsivity.',
  },
  neither: {
    title: 'No clear pattern stood out',
    detail: 'You marked fewer than half the situations in each group as frequent. Even one difficulty can have a big impact, and this quiz can’t see how much effort your routines take.',
  },
  uncertain: {
    title: 'The picture is still open',
    detail: 'Different answers to the questions you skipped could change which pattern stands out. We’ve left the comparison open rather than guessing. You can revisit those questions below.',
  },
  partial: {
    title: 'Too few answers to compare',
    detail: 'You answered fewer than three questions in at least one group. We can’t draw a pattern from that. You can revisit any questions you skipped or leave them open.',
  },
}

function nextStep(places, childhood, pattern) {
  if (places === null) {
    return {
      title: 'Notice what gets in the way',
      text: 'Try noting when a difficulty comes up, where it happens and how it affects you. If it’s getting in the way of everyday life, speak to your GP. You don’t need a particular score to ask for help.',
    }
  }
  if (places.includes('Nowhere')) {
    return {
      title: 'Keep track of what helps',
      text: pattern === 'neither'
        ? 'You didn’t report regular disruption. If things change, note what’s different, including sleep and stress. You can still talk to your GP about any concerns.'
        : 'You didn’t report regular disruption. Notice which routines and support make daily life manageable. If keeping those up takes a toll, that’s worth discussing with your GP too.',
    }
  }

  const example = places.length > 1
    ? 'Pick an example from each part of life you selected. Explain what happened and what it cost you in time, stress or missed opportunities.'
    : 'Describe one recent difficulty and its impact. Think about whether it happens in other parts of life too.'
  let history = 'Mention when you first noticed the change.'
  if (childhood === null) history = 'It’s fine if you can’t remember your childhood clearly.'
  if (childhood >= 2) history = 'Mention a similar experience from childhood if you remember one.'
  return {
    title: 'Talk it through with your GP',
    text: `${example} ${history} Ask what support is available and whether a specialist ADHD assessment could help.`,
  }
}

// One answer per topic: 0–4 for frequency, a list for settings, or null for a skip.
export function summarise(answers) {
  const items = questions.map((question, i) => ({ ...question, answer: answers[i] }))
  const attention = count(items.filter(item => item.group === 'attention'))
  const activity = count(items.filter(item => item.group === 'activity'))
  const childhood = items.find(item => item.group === 'childhood').answer
  const places = items.find(item => item.group === 'settings').answer
  const pattern = compare(attention, activity)
  const strongest = items.filter(item => item.tip && item.answer >= 2)
    .sort((a, b) => b.answer - a.answer)
  const first = strongest.find(item => item.group === pattern) ?? strongest[0]
  const tips = first ? [first] : []
  if (pattern === 'both') tips.push(strongest.find(item => item.group !== first.group))

  return {
    answered: answers.filter(answer => answer !== null).length,
    attention,
    activity,
    pattern,
    next: nextStep(places, childhood, pattern),
    tips,
  }
}
