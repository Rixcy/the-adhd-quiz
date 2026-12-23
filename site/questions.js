export const frequency = ['Never', 'Rarely', 'Sometimes', 'Often', 'Very often']
export const settings = ['Home', 'Work or study', 'Relationships', 'Elsewhere', 'Nowhere']

export const questions = [
  {
    group: 'attention',
    topic: 'Losing the thread',
    trait: 'Losing the thread',
    phrases: [
      'lose track of what you’re reading',
      'lose the thread of a conversation',
    ],
    art: 'art/reading.webp',
    prompts: [
      'How often do you reach the end of a page and realise you’ve taken nothing in?',
      'How often do you lose the thread of a conversation you care about?',
    ],
    examples: [
      'You finish reading an email, then scroll straight back up to find out what it said.',
      'A friend asks what you think. You heard their voice, but missed the last few sentences.',
    ],
    insight: 'Staying focused can take effort even when the subject matters to you. Think about a typical week, rather than one especially tiring day.',
    tip: 'After a paragraph or a conversation, pause and put the main point into a few words. Ask for important details in writing.',
  },
  {
    group: 'activity',
    topic: 'Feeling restless',
    trait: 'Feeling restless',
    phrases: [
      'feel the urge to get up when you sit down to relax',
      'feel restless even when you look still',
    ],
    art: 'art/resting.webp',
    prompts: [
      'When you sit down to relax, how often do you feel an urge to get up and do something?',
      'How often do you feel restless inside, even when you look perfectly still?',
    ],
    examples: [
      'You settle in for a film, then find yourself looking for little jobs to do around the room.',
      'You stay in your seat on a train, but spend the trip fighting the urge to pace the aisle.',
    ],
    insight: 'In adults, hyperactivity can feel like an internal need to move. Other people might not see how much effort it takes to sit still.',
    tip: 'Try a short walk before a seated activity, or split a long task into stretches with movement breaks.',
  },
  {
    group: 'attention',
    topic: 'Finishing tasks',
    trait: 'Unfinished tasks',
    shortPhrases: ['leave tasks unfinished', 'switch tasks before finishing'],
    phrases: [
      'leave the last step of a task unfinished',
      'start a new task before finishing the last one',
    ],
    art: 'art/checklist.webp',
    prompts: [
      'The tricky part of a task is done. How often do you leave the last little step unfinished?',
      'How often do you start a new job with just one step left on the previous one?',
    ],
    examples: [
      'You fill in a form, find the documents and attach them. Days later, it’s still sitting in drafts.',
      'You do the washing and drying, but start another job before putting the clothes away.',
    ],
    insight: 'Following through means keeping the goal in mind right to the end. Think of times your attention shifted, rather than times you chose to stop.',
    tip: 'Write down the very last action before you start a task. “Email the file to Sam” gives you a clearer finish line than “finish project”.',
  },
  {
    group: 'activity',
    topic: 'Jumping into conversations',
    trait: 'Interrupting',
    phrases: [
      'jump in before someone finishes speaking',
      'answer before you’ve heard the whole question',
    ],
    art: 'art/talking.webp',
    prompts: [
      'When a thought pops into your head, how often do you jump in before someone finishes?',
      'How often does your answer slip out before you’ve heard the whole question?',
    ],
    examples: [
      'Halfway through a friend’s story, you start telling them about something similar that happened to you.',
      'You answer a question in a meeting, then realise the person was about to ask something quite different.',
    ],
    insight: 'This is about the pause between having a thought and saying it. Being chatty, or taking part in a lively conversation, is different from struggling to hold back.',
    tip: 'Jot down one word to hold your thought during a meeting. That way you can listen to the rest without having to rehearse your reply.',
  },
  {
    group: 'attention',
    topic: 'Organising steps',
    trait: 'Trouble planning',
    phrases: [
      'find it hard to decide where to start',
      'get the steps of a plan muddled',
    ],
    art: 'art/juggling.webp',
    prompts: [
      'You have a few things to do. How often do you get stuck deciding where to start?',
      'How often do the steps of a plan get muddled, even when you know the end goal?',
    ],
    examples: [
      'You spend your free hour switching between three small jobs, unsure which one to tackle first.',
      'You’re cooking a meal and only remember the longest part needs to go in the oven when everything else is ready.',
    ],
    insight: 'Organising a task involves deciding what matters, putting steps in order and estimating time. A routine or another person’s structure can make this much easier.',
    tip: 'Choose one task with a deadline. Write the first two actions on paper and keep the rest of the list out of sight until you’ve done those.',
  },
  {
    group: 'activity',
    topic: 'Fidgeting',
    trait: 'Fidgeting',
    phrases: [
      'tap your feet or fidget with your hands',
      'keep shifting in your seat',
    ],
    art: 'art/fidgeting.webp',
    prompts: [
      'When you need to sit still, how often do you catch your feet tapping or your hands fidgeting?',
      'How often do you keep shifting in your seat to get through a meal or meeting?',
    ],
    examples: [
      'Someone points out that your bouncing knee has been shaking the table. You hadn’t noticed.',
      'During a talk you keep moving from one position to another, even in a comfortable chair.',
    ],
    insight: 'Small movements can happen without you thinking about them. Fidgeting is common and, on its own, tells you little about ADHD.',
    tip: 'If movement helps, try standing for a phone call or picking a seat where you can stretch without interrupting anyone.',
  },
  {
    group: 'attention',
    topic: 'Remembering plans',
    trait: 'Forgetting plans',
    phrases: [
      'forget plans',
      'remember an errand only after getting home',
    ],
    art: 'art/reminder.webp',
    prompts: [
      'How often does a plan slip your mind as soon as you dismiss the reminder?',
      'How often do you remember an errand only after you’ve got back home?',
    ],
    examples: [
      'You see a reminder to call the dentist, finish making tea and don’t think of it again until closing time.',
      'You walk past the postbox with a letter in your bag, then spot it when you get home.',
    ],
    insight: 'You can remember a plan perfectly when prompted and still miss the moment to act on it. Think about what happens with the reminders you normally use.',
    tip: 'Set a reminder for a time when you can act on it. If you need to make an appointment, try setting one for the moment the phone line opens.',
  },
  {
    group: 'activity',
    topic: 'Waiting your turn',
    trait: 'Difficulty waiting',
    phrases: [
      'find it hard to wait in a queue',
      'find it hard to wait your turn in a group',
    ],
    art: 'art/waiting.webp',
    prompts: [
      'The queue is moving. How often do you still find it hard to wait your turn?',
      'When people take turns in a group, how often is it hard to hold back until yours?',
    ],
    examples: [
      'You leave a short queue without the thing you came for, even though you have time to wait.',
      'During a board game you keep reaching for the dice before the previous player is done.',
    ],
    insight: 'Most of us dislike delays. The thing to notice is whether an ordinary wait takes a lot of effort or changes what you do.',
    tip: 'For a predictable wait, have a small activity ready, like a short playlist. For group tasks, ask for a clear order so you know when you’re up.',
  },
  {
    group: 'attention',
    topic: 'Keeping track of things',
    trait: 'Losing things',
    phrases: [
      'retrace your steps to find something you just had',
      'have to hunt for things before leaving home',
    ],
    art: 'art/keys.webp',
    prompts: [
      'How often do you retrace your steps for something you just had in your hand?',
      'How often does getting out of the door turn into a hunt for something you need?',
    ],
    examples: [
      'You put your phone down to pour a drink and have to ring it to work out where it went.',
      'You’re ready on time, but the last ten minutes go on looking for your travel card.',
    ],
    insight: 'A quick shift in attention can make it hard to recall where you left something. Think about repeated searches, even when you eventually find the item.',
    tip: 'Give one item a permanent, visible home near where you use it, like a hook for your keys beside the door.',
  },
  {
    group: 'activity',
    topic: 'Acting on impulse',
    trait: 'Acting on impulse',
    phrases: [
      'agree to plans before checking your other commitments',
      'press “send” or “buy” before thinking it through',
    ],
    art: 'art/button.webp',
    prompts: [
      'How often do you say yes to a plan before checking what you’ve already agreed to?',
      'How often do you hit “send” or “buy” before giving yourself time to think it through?',
    ],
    examples: [
      'You volunteer to cover a shift, then realise you’ve already promised to pick someone up.',
      'You order something the moment you see it, then remember you already have one at home.',
    ],
    insight: 'This explores acting before weighing up the consequences. Think of moments when you meant to pause, rather than decisions you deliberately made quickly.',
    tip: 'Try keeping a stock reply ready: “Let me check and get back to you.” For online purchases, leave things in the basket until tomorrow.',
  },
  {
    group: 'childhood',
    topic: 'Looking back',
    art: 'art/school.webp',
    prompts: [
      'How often did you run into similar difficulties before you turned 12?',
      'At primary school age, how often did things like this come up at home or in class?',
    ],
    examples: [
      'You needed someone beside you to finish getting ready, even though you knew the routine.',
      'You often missed part of a lesson while daydreaming, or found it hard to wait for your turn to speak.',
    ],
    insight: 'ADHD starts in childhood, but support and routines can make it harder to spot. If you can’t remember, skip this question. You don’t need school records to speak to your GP.',
  },
  {
    group: 'settings',
    topic: 'Everyday impact',
    art: 'art/settings.webp',
    prompts: [
      'Where have these patterns regularly made life harder for you?',
      'Think of the extra time, effort or stress these things can cause. Where has that affected you?',
    ],
    examples: [
      'At home, bills get missed. At work or in education, finishing on time takes a lot of extra hours.',
      'A friend feels unheard in conversations, or you struggle to wait your turn at a sports club.',
    ],
    insight: 'Specialists ask about the effect on daily life across different settings. Count the places where you struggle, even if other people don’t see the effort involved.',
  },
]
