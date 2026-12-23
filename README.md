# The ADHD Quiz

An illustrated, 12-question reflection for adults. It helps people find examples of difficulties with attention, restlessness or impulses to discuss with a GP. It cannot diagnose or rule out ADHD and has not been clinically validated.

## Run it

Serve `site/` with a static web server. `npm start` runs Python 3’s HTTP server on port 8000. `npm test` runs the scoring and content tests with Node.js 20 or later. Neither command needs an install or build step.

The page keeps answers in memory only. Refreshing or closing the tab clears them. The site serves its own illustrations and fonts and has no analytics, account system or submission endpoint.

## How the reflection works

Five questions explore inattention and five explore hyperactivity and impulsivity over six months. Each has two everyday scenarios. Only the chosen version counts. Two more questions ask about childhood and day-to-day impact to guide the next steps.

The results highlight a group when at least three of its five situations come up often or very often. This describes a majority of the examples in the quiz, not a clinical threshold. Skips stay out of the counts. If either group has fewer than three answers, or the missing answers could change which groups stand out, the quiz leaves the comparison open.

Open **Sources** in the quiz for the NHS, NICE, Royal College of Psychiatrists and NIMH guidance and research on the limits of brief questionnaires. The scenarios and counting method are original to this project.
