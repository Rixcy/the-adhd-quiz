import { frequency, questions } from './questions.js'

function count(items) {
  const answered = items.filter(item => item.answer !== null)
  const frequent = answered.filter(item => item.frequent)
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

function describe([first, second]) {
  const different = second && first.answer !== second.answer
  const phrase = item => different && item.shortPhrases ? item.shortPhrases[item.version] : item.phrases[item.version]
  const howOften = item => frequency[item.answer].toLowerCase()
  let text = `You said you ${howOften(first)} ${phrase(first)}`
  if (second) {
    const change = different ? `${howOften(second)} ` : ''
    text += ` and ${change}${phrase(second)}`
  }
  return text + '.'
}

function reflect(pattern, ranked, tips) {
  if (pattern === 'partial' || pattern === 'uncertain') {
    const partial = pattern === 'partial'
    const reason = partial
      ? 'You answered fewer than three questions in at least one group.'
      : 'Your answers to the questions you skipped could change which pattern stands out.'
    return {
      title: partial ? 'Too few answers to compare' : 'The picture is still open',
      detail: `${reason} Choose Review answers to revisit those questions, or leave them open.`,
    }
  }

  if (pattern === 'attention' || pattern === 'activity') {
    return {
      title: 'You described traits in\u00a0line with',
      highlight: pattern === 'attention' ? 'inattentive ADHD' : 'hyperactive-impulsive ADHD',
      detail: describe(ranked),
    }
  }

  if (pattern === 'both') {
    return {
      title: 'You described both inattentive and hyperactive-impulsive traits',
      detail: `${describe(tips)} These two kinds of traits can occur together in combined ADHD.`,
    }
  }

  const frequent = ranked.filter(item => item.frequent)
  if (frequent.length) {
    const [first, second] = frequent
    const other = frequent.find(item => item.group !== first.group)
    const number = ['', 'One', 'Two', 'Three', 'Four'][frequent.length]
    const kind = other ? '' : first.group === 'attention' ? 'inattentive ' : 'hyperactive or impulsive '
    const singular = frequent.length === 1
    return {
      title: `${number} ${kind}${singular ? 'trait' : 'traits'} came up often`,
      detail: `${describe([first, other ?? second])} ${singular ? 'This' : 'Both'} can occur with ADHD. Your other answers don’t show a wider pattern.`,
    }
  }

  return {
    title: ranked.length ? 'You described occasional difficulties' : 'You didn’t report frequent difficulties',
    detail: ranked.length
      ? `${describe(ranked)} Even occasional difficulties can affect daily life.`
      : 'You chose Never or Rarely for every situation you answered. This quiz can’t tell how much effort your routines take.',
  }
}

const settingPhrases = {
  Home: 'at home',
  'Work or study': 'at work or study',
  Relationships: 'in your relationships',
  Elsewhere: 'in another part of your life',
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

  const where = new Intl.ListFormat('en-GB').format(places.map(place => settingPhrases[place]))
  const multiple = places.length > 1
  let advice = multiple
    ? `You mentioned difficulties ${where}. Take an example from each`
    : `You said these difficulties affect you ${where}. Describe one recent example and how it affected you`
  if (childhood === null) advice += '. It’s fine if you can’t remember your childhood clearly.'
  else if (childhood < 2) advice += '. Mention when you first noticed the change.'
  else advice += multiple ? ' and, if you can, one from childhood.' : '. Mention a similar experience from childhood if you remember one.'
  return {
    title: 'Talk it through with your GP',
    text: `${advice} Ask what support is available and whether an ADHD assessment could help.`,
  }
}

// One answer per topic: 0–4 for frequency, a list for settings, or null for a skip.
export function summarise(answers, versions = []) {
  const items = questions.map((question, index) => ({ ...question, index, answer: answers[index] }))
  const ratings = items.filter(item => item.trait).map(item => ({
    ...item,
    frequent: item.answer >= 3,
    version: versions[item.index] ?? 0,
  }))
  const traits = {
    attention: ratings.filter(item => item.group === 'attention'),
    activity: ratings.filter(item => item.group === 'activity'),
  }
  const attention = count(traits.attention)
  const activity = count(traits.activity)
  const childhood = items.find(item => item.group === 'childhood').answer
  const places = items.find(item => item.group === 'settings').answer
  const pattern = compare(attention, activity)
  const ranked = (traits[pattern] ?? ratings)
    .filter(item => item.answer >= 2)
    .sort((a, b) => b.answer - a.answer)
  const tips = ranked.slice(0, 1)
  if (pattern === 'both') tips.push(ranked.find(item => item.group !== ranked[0].group))

  return {
    answered: answers.filter(answer => answer !== null).length,
    attention,
    activity,
    traits,
    pattern,
    reflection: reflect(pattern, ranked, tips),
    next: nextStep(places, childhood, pattern),
    tips,
  }
}
