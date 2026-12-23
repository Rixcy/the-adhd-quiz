import { frequency, questions, settings } from './questions.js'
import { summarise } from './results.js'

const $ = id => document.getElementById(id)
const total = questions.length
const responses = []
let index = 0
let finished = false
let current

function disc(level) {
  return `<svg class="disc" aria-hidden="true" viewBox="0 0 48 48">
    <rect y="${44 - 10 * level}" width="48" height="44" clip-path="url(#disc)" fill="url(#pencil)"/>
    <use href="#ring" stroke="currentColor" stroke-width="2.7" fill="none"/>
  </svg>`
}

function showWording() {
  const question = questions[index]
  const version = current.version
  const value = current.values[version]
  $('prompt').textContent = question.prompts[version]
  $('change').querySelector('span').textContent = version ? 'Original question' : 'Change question'
  $('example-title').textContent = question.topic
  $('situations').innerHTML = `<li>${question.examples[version]}</li><li>${question.examples[1 - version]}</li>`
  $('insight').textContent = question.insight

  const multiple = question.group === 'settings'
  const symbols = ['house', 'case', 'heart', 'pin', 'minus']
  $('choices').innerHTML = (multiple ? settings : frequency).map((label, i) => {
    const checked = multiple ? value?.includes(label) : value === i
    const icon = multiple ? `<svg class="icon place" aria-hidden="true"><use href="#${symbols[i]}"/></svg>` : disc(i)
    return `<label>
      <input type="${multiple ? 'checkbox' : 'radio'}" name="choice" value="${i}" ${checked ? 'checked' : ''}>
      ${icon}${label}
      <svg class="icon check" aria-hidden="true"><use href="#tick"/></svg>
    </label>`
  }).join('')
  $('next').disabled = value === null
}

function showQuestion() {
  const question = questions[index]
  const step = index + 1
  // While reviewing, keep edits separate until the user saves them.
  responses[index] ??= { version: 0, values: [null, null] }
  current = finished ? structuredClone(responses[index]) : responses[index]
  $('position').textContent = `Question ${step} of ${total}`
  $('track').innerHTML = questions.map((_, i) => `<span class="${i <= index ? 'filled' : ''}"></span>`).join('')
  $('period').textContent = question.group === 'childhood' ? 'Think back to childhood'
    : question.group === 'settings' ? 'Past 6 months · Select all that apply' : 'Think about the past 6 months'
  $('scene').src = question.art
  $('back').href = finished ? '#results' : index === 0 ? '#home' : `#q${index}`
  $('back').querySelector('span').textContent = finished ? 'Cancel' : 'Back'
  $('next').querySelector('span').textContent = finished ? 'Save' : step === total ? 'See results' : 'Next'
  showWording()
}

$('change').addEventListener('click', () => {
  current.version = 1 - current.version
  showWording()
  $('prompt').focus({ preventScroll: true })
})

$('choices').addEventListener('change', event => {
  const input = event.target
  let value = Number(input.value)
  if (input.type === 'checkbox') {
    const boxes = [...$('choices').querySelectorAll('input')]
    const nowhere = boxes.at(-1)
    if (input === nowhere) {
      for (const box of boxes.slice(0, -1)) box.checked = false
    } else {
      nowhere.checked = false
    }
    const selected = settings.filter((_, i) => boxes[i].checked)
    value = selected.length ? selected : null
  }
  current.values[current.version] = value
  $('next').disabled = value === null
})

function advance() {
  responses[index] = current
  if (index + 1 === total) finished = true
  location.hash = finished ? 'results' : `q${index + 2}`
}

$('skip').addEventListener('click', () => {
  current.values = [null, null]
  advance()
})

$('answer-form').addEventListener('submit', event => {
  event.preventDefault()
  if (!$('next').disabled) advance()
})

function traitRow({ trait, answer, frequent }) {
  const skipped = answer === null
  const marks = skipped ? '' : frequency.map((_, level) => {
    if (level !== answer) return `<i class="${level < answer ? 'past' : ''}"></i>`
    return `<i class="selected"><svg viewBox="0 0 48 48">
      <use href="#ring" fill="url(#pencil)" stroke="currentColor" stroke-width="3.6"/>
    </svg></i>`
  }).join('')
  const position = skipped ? '' : `style="--chosen: ${100 * answer / (frequency.length - 1)}%"`
  return `<li class="trait${frequent ? ' frequent' : ''}">
    <span class="topic">${trait}</span>
    <span class="scale" aria-hidden="true" ${position}>${marks}</span>
    <span class="response">${skipped ? 'Skipped' : frequency[answer]}</span>
  </li>`
}

function traitGroup(label, { answered, frequent, skipped }, rows) {
  const total = answered
    ? `<strong>${frequent} of ${answered}</strong> ${answered === 1 ? 'situation' : 'situations'} came up often or very often.`
    : 'No answers.'
  return `<section>
    <h2>${label}</h2>
    <p>${total}${skipped ? ` ${skipped} skipped.` : ''}</p>
    <ul class="answers">${rows.map(traitRow).join('')}</ul>
  </section>`
}

function showResults() {
  const answers = responses.map(({ version, values }) => values[version])
  const report = summarise(answers, responses.map(response => response.version))
  const { title, highlight, detail } = report.reflection
  $('answered').textContent = `${report.answered} of ${total} answered`
  $('result-title').textContent = title
  if (highlight) {
    const accent = document.createElement('span')
    accent.textContent = highlight
    $('result-title').append(' ', accent)
  }
  $('reflection').textContent = detail
  $('counts').innerHTML = traitGroup('Inattention', report.attention, report.traits.attention)
    + traitGroup('Hyperactivity & impulsivity', report.activity, report.traits.activity)
  const tips = report.tips.map(item =>
    `<h3>${item.topic} <span>· ${frequency[item.answer]}</span></h3><p>${item.tip}</p>`
  ).join('')
  $('advice').innerHTML = `<div><h3>${report.next.title}</h3><p>${report.next.text}</p></div>`
    + (tips ? `<div>${tips}</div>` : '')
  $('answer-list').innerHTML = answers.map((answer, i) => {
    const label = answer === null ? 'Skipped' : Array.isArray(answer) ? answer.join(', ') : frequency[answer]
    return `<li><a href="#q${i + 1}">
      <span>${i + 1}. ${questions[i].topic}</span><strong>${label}</strong>
      <svg class="icon" aria-hidden="true"><use href="#edit"/></svg>
    </a></li>`
  }).join('')
}

$('clear').addEventListener('click', () => {
  finished = false
  responses.length = 0
  for (const id of ['answered', 'result-title', 'reflection', 'counts', 'advice', 'answer-list']) {
    $(id).replaceChildren()
  }
  location.hash = 'q1'
})

for (const button of document.querySelectorAll('[data-open]')) {
  button.addEventListener('click', () => {
    const dialog = $(button.dataset.open)
    if (dialog.id === 'guide') {
      const scoring = button.id === 'scoring'
      $('guide-intro').hidden = scoring
      $('method').open = scoring
    }
    dialog.showModal()
    dialog.scrollTop = 0
  })
}

for (const dialog of document.querySelectorAll('dialog')) {
  dialog.addEventListener('click', event => {
    if (event.target === dialog || event.target.closest('[data-close]')) dialog.close()
  })
}

function render() {
  document.querySelector('dialog[open]')?.close()
  const step = Number(location.hash.match(/^#q(\d+)$/)?.[1])
  let page = 'home'
  if (step >= 1 && step <= total && step <= responses.length + 1) {
    index = step - 1
    showQuestion()
    page = 'quiz'
  } else if (location.hash === '#results' && finished) {
    showResults()
    page = 'results'
  } else {
    $('start').href = finished ? '#results' : `#q${index + 1}`
    $('start').querySelector('span').textContent = finished ? 'See results' : responses.length ? 'Resume quiz' : 'Start the quiz'
  }
  for (const section of document.querySelectorAll('main > section')) section.hidden = section.id !== page
  const title = page === 'quiz' ? $('position').textContent : page === 'results' ? 'Your results' : ''
  document.title = title ? `${title} | The ADHD Quiz` : 'The ADHD Quiz'
  window.scrollTo(0, 0)
  if (location.hash) $(page).querySelector('h1').focus({ preventScroll: true })
}

window.addEventListener('hashchange', render)
render()
