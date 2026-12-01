# Try it: build it with AI

Today you turn one activity from the **activity bank** (page 6) into an **interactive web page** that your own online learners can open on a phone or laptop. You do not need to code: you write a clear **brief** (a prompt), the AI writes the code, and you test it and ask for changes in plain English. Then you choose how much you want to **see of your learners' answers** — from nothing, to every answer appearing on your screen within seconds.

<!--
HOW TO EDIT
  ## Title   kind: section · card · step (time, do) · checklist · prompt · questions
  Times assume a 150-minute session; step 7 is homework.
  Menu names (Google Forms, Apps Script, Google Sites, AI tools) described as of 1 Dec 2026 — recheck before each semester.
-->

## Before you start
kind: card
- **Bring:** a laptop, a phone (to test as a learner) and headphones.
- **An AI chat tool that shows a live preview** of a web page — for example Gemini (Canvas), ChatGPT (Canvas) or Claude. Free plans differ and change; any one is enough.
- **A Google account** for steps 5–6. If your school account blocks sharing outside the school, use a personal account for the class trial.
- **Work in groups of 2–3**, one page per group.

## What you can build
kind: section

## Activities that work as a web page
kind: card
wide: yes
Not every activity in the bank needs a web page. These do well as one; the others (voice wall, co-writing, Mizou tasks, virtual exchange) already work better in existing tools.

| # (page 6) | Activity | What the page does | Level | What you, the teacher, see |
|---|---|---|---|---|
| 3 | Predict, listen, vote | Picture and title → vote → audio player → vote again | C | Live bars: votes before and after listening |
| 2 | Chat first, then speak | Everyone types one sentence; the teacher reveals them all at once | C | A sentence wall to talk about (names hidden) |
| 5 | Notice it | Click every past-tense verb in a short text; instant feedback | A or B | Scores and the most-missed words |
| 1 | Information gap | Link A shows the timetable, link B the trip plan; a box for the final plan | A or B | Each pair's final plan |
| 7 | Captioned debate | A slider: *how much do you agree?* before and after the debate | C | How opinions moved |
| 8 | Exit ticket | Two questions and a confidence scale | B or C | All answers in one sheet |
| 11 | Watch, answer, bring a question | Video, three questions, one question of my own | B | Answers and learner questions before the lesson |
| 16 | Small-group meeting | Role cards, an agenda, a timer, a 3-line report box | A or B | Each group's report |

Levels A, B and C are explained in the next card.

## Can I see my learners' answers instantly?
kind: card
wide: yes
Yes — but a single HTML file on its own cannot. It only runs on each learner's device, so their answers go nowhere. To see them, the page has to **send** each answer somewhere you can watch. There are three levels:

| | A · Self-check page | B · Page + Google Form | C · Google Apps Script live board |
|---|---|---|---|
| **How it works** | The page checks answers and gives feedback; nothing is sent | The page sends each answer to your Google Form in the background | Google hosts your page and saves answers to your Google Sheet; a second **teacher view** shows them live |
| **What you see** | Nothing — learners type their score in the meeting chat | A new row in the form's linked Sheet a few seconds after each answer (refresh to see it) | A teacher page that **updates itself every few seconds**; share it on screen in the live lesson |
| **Extra setup** | None | About 15 minutes: make a form, copy one link | About 30 minutes: paste two files, deploy once |
| **What learners open** | The file, or a link if you host it | The file, or a link if you host it | One link — no hosting needed |
| **Data you keep** | None | Nickname + answers, in your Google account | Nickname + answers, in your Google account |
| **Best for** | A first build; practice games | Exit tickets, quizzes, homework | Votes, sentence walls — anything the class looks at together |

Start with **A**. Add B or C once version 1 works.

## When a ready-made tool is better
kind: card
- If you only need **live votes, word clouds or a quiz**, the built-in polls in Meet, Teams or Zoom, or tools such as Mentimeter, Slido, Kahoot!, Wordwall or Padlet, already show live results without building anything. Their free plans have limits.
- Build your own when **no tool does the game you want**, or you want your own content, level and look.
- Either way, the lesson still needs **learner–learner talk** around the page: the page is the spark, not the whole lesson (Moore, 1989).
refs: moore1989

## How to write the brief
kind: section

## The six parts of a good brief
kind: card
wide: yes
An AI builds what you describe, and guesses at everything you leave out. A good brief has six parts:

| Part | Say… | Example |
|---|---|---|
| **1 Who** | Learners, age, level, device | 20 university learners, CEFR B1, mostly on phones |
| **2 What** | The activity and its language goal | Activity 5 from the bank: notice past-tense verbs in a story |
| **3 Content** | Your own items — or ask the AI to draft them, then **you** check them | A 120-word story with 8 past-tense verbs (pasted below) |
| **4 Screens** | What the learner sees and does, screen by screen | Start screen with a nickname box → the story → a results screen |
| **5 Feedback** | What happens after right and wrong answers; retries; score | Right: turns green. Wrong: a hint, try once more. Score at the end |
| **6 Limits** | Technical rules for the file | One HTML file; no login; works on a phone; large buttons; no outside libraries |

**Three habits:** change **one thing at a time**; **save every version** (activity-v1.html, v2…); and **check the answer key yourself** — AI makes mistakes in answer keys.
refs: kohnke2023 | llmlisten

## Prompt · The brief (fill in the brackets)
kind: prompt
Use this for any activity. Delete lines you do not need.
```text
I am an English teacher with no coding background. Build an interactive web page for my online class.

1 WHO: [number] learners, [age], CEFR [level]. They will open the page on [phones / laptops] during a [live video lesson / homework].
2 WHAT: The activity is "[name]" — [one sentence: what learners do]. Language goal: [e.g. notice past-tense verbs].
3 CONTENT: Use exactly this content: [paste your text, questions, answers].
   (Or: Draft [8] items at CEFR [level] and list them with the answers at the end of your reply so I can check them.)
4 SCREENS:
   - Screen 1: [title, short instructions in simple English, a box for a nickname — no real names]
   - Screen 2: [the task]
   - Screen 3: [results / what to do next, e.g. "Type your score in the meeting chat"]
5 FEEDBACK: [what happens after a right answer, a wrong answer, how many tries, whether to show the score]
6 LIMITS:
   - One single HTML file with all styles and code inside. No outside libraries, fonts or images from other websites.
   - No login. Nothing is saved or sent anywhere.
   - Works on a phone screen. Large buttons and text. Do not use colour as the only signal of right or wrong.
   - Instructions on screen in simple English at CEFR [level].

Show me a preview. Then tell me in three short steps how to save it as a file and open it.
```

## Prompt · Worked example: activity 5, level A
kind: prompt
A complete brief for *Notice it* as a click game. Replace the story with your own.
```text
I am an English teacher with no coding background. Build an interactive web page for my online class.

1 WHO: 20 university learners, CEFR B1, on phones, during a live video lesson.
2 WHAT: "Find the past" — learners click every past-tense verb in a short story. Goal: notice regular and irregular past forms.
3 CONTENT: Use this story: [paste a 120-word story you are allowed to use].
   The past-tense verbs are: [list them]. Only these words count as correct.
4 SCREENS:
   - Screen 1: title "Find the past", one-line instructions, a nickname box, a Start button.
   - Screen 2: the story. Every word can be clicked. A counter shows "found 3 of 8". A "Finished" button.
   - Screen 3: the score, the verbs they missed shown in context, and the line "Type your score in the chat, then wait for your breakout room."
5 FEEDBACK: A correct word turns green and cannot be clicked again. A wrong word shakes and turns grey, with no penalty.
6 LIMITS: One single HTML file, all code inside, no outside libraries. No login, nothing saved or sent. Works on a phone. Large text. Use a tick or cross as well as colour.

Show me a preview. Then tell me in three short steps how to save it as a file and open it.
```

## Prompt · Fix one thing
kind: prompt
When something is wrong, describe it like a bug report. Add a screenshot if the tool accepts images.
```text
When I [did what — e.g. clicked "Finished" on my phone],
I expected [what should happen],
but [what happened instead].
Fix only this. Keep everything else exactly the same. Give me the complete file again.
```

## Prompt · Check before you share
kind: prompt
Ask the AI to check its own work — then check the answers yourself anyway.
```text
Check the page you made, as a careful teacher would:
1 List every correct answer the page accepts. Is each one really correct? Is any correct answer missing?
2 List every line of text learners will read. Is the English correct and at CEFR [level]?
3 Does anything break on a small phone screen, or if a learner clicks very fast or presses Back?
4 Does the page save or send anything? It should [save and send nothing / send only a nickname and answers to my form].
Tell me what you would change, but do not change anything yet.
```

## Going live
kind: section

## Level B · How to get your form link
kind: card
- **Make a Google Form** with **short-answer** questions only: *Nickname*, *Answer* (add more if the page sends more, e.g. *Score*).
- In **Settings**, turn **off** *Collect email addresses* and *Limit to 1 response* — the second needs learners to sign in, and the page cannot do that.
- Open the **⋮ (More)** menu → **Get pre-filled link**. Type NICK and ANSWER into the boxes → **Get link** → **Copy link**. Paste it into the prompt below; the AI finds the codes (*entry.123456*) in it.
- In **Responses**, click **Link to Sheets**. Keep the Sheet open in the live lesson: each answer appears as a new row.

## Prompt · Level B: send answers to my Google Form
kind: prompt
Paste after version 1 works.
```text
Now add one thing to the page. Every time a learner [presses "Finished" / answers a question], send their nickname and [their answer / their score] to my Google Form, so I can see the answers in the form's Google Sheet.

My form's pre-filled link is: [paste the link]
In that link, NICK is the nickname question and ANSWER is the answer question.

Send it to the form's "formResponse" address with fetch and mode "no-cors". After sending, show "Sent ✓".
If sending fails, the activity must still work normally. Change nothing else. Give me the complete file again.
```

## Prompt · Level C: a live board with Google Apps Script
kind: prompt
For a teacher view that updates itself. You paste two files into Google's script editor; the AI writes them and the steps.
```text
I am an English teacher with no coding background. Build my activity as a Google Apps Script web app with a live teacher view.

THE ACTIVITY: [paste your brief from the first prompt, parts 1–5]

WHAT I NEED:
1 Two files, Code.gs and Index.html, each complete in its own code block so I can copy and paste them.
2 Learners open one link. They type a nickname (no real names, no email), do the activity, and each answer is saved as a new row in the Google Sheet the script belongs to: time, round, nickname, question, answer, correct or not.
3 A teacher view at the same link with ?view=teacher at the end, protected by a PIN that I choose and that is checked in Code.gs, not in the page.
4 The teacher view updates itself every 5 seconds and shows the answers as [a bar chart of votes / a wall of sentences / a score table]. Add a "Hide nicknames" button for sharing my screen, and a "New round" button that starts a new round without deleting old answers.
5 Use LockService so answers sent at the same moment are not lost.
6 No outside libraries. No login for learners. Works on phones.

Then give me numbered steps for a beginner:
- create the Sheet and open Extensions → Apps Script; where to paste each file;
- deploy as a web app (Execute as: Me; Who has access: Anyone);
- what the "Google hasn't verified this app" warning means when I authorise my own script;
- where to find the learner link and how to open the teacher view;
- how to update the same link after I change the code (Manage deployments → Edit → New version).
```

## Sharing the page
kind: card
- **Level C:** share the web-app link. Learners see a small Google notice at the top; that is normal.
- **Levels A and B — send the file:** upload the .html file to your class platform or chat. It opens in any browser on a laptop; on some phones it opens as text — test on both.
- **Levels A and B — a link through Google Sites:** in a new Google Site, **Insert → Embed → Embed code**, paste the whole file, then **Publish**. Learners get one link that works on phones.
- **The AI tool's own share link:** some tools can share the preview. Check whether learners must sign in, and test again — answers sent to a form are often blocked inside a preview.
- **Have a plan B:** a Google Form or the meeting chat, in case the link fails.

## Lab plan
kind: section
Steps 1–6 in class (about 150 minutes); step 7 is homework.

## Pick an activity and a level
kind: step
time: 10 minutes
do:
- Each group chooses **one activity** from the table above (or another from page 6) and **one level**: A, B or C.
- Write one sentence: *By the end, my learners will be able to …*

## Write the brief
kind: step
time: 20 minutes
do:
- Fill in **the brief** prompt above. Write your own content (a story, a question, a picture description), or ask the AI to draft it and mark it *to check*.
- **Swap briefs** with another group. Read theirs: what would the AI have to guess? Underline it; give it back.
- Fix the underlined parts.

## Build version 1
kind: step
time: 20 minutes
do:
- Paste the brief into your AI tool. Look at the preview.
- Save it as **groupname-v1.html**. If you copy the code into a text editor, save it as plain text (on a Mac, in TextEdit first choose *Format → Make Plain Text*).
- Open the file in a browser on your laptop.

## Test as a learner, then fix
kind: step
time: 25 minutes
do:
- Another group plays your page **on a phone and a laptop** and writes down every problem: what they did, what they expected, what happened.
- Run **Check before you share**, then check the answer key **yourselves**.
- Fix one problem at a time with **Fix one thing**. Save each version (v2, v3…).

## Go live
kind: step
time: 30 minutes
do:
- **Level B:** make the form, copy the pre-filled link, run the Level B prompt.
- **Level C:** make the Sheet, run the Level C prompt, follow its steps to deploy.
- **Level A:** host it on Google Sites, or add a results screen that tells learners what to type in the chat.
- Send **three fake answers** from your own phone. Did they arrive? How long did they take?

## Run it live, online
kind: step
time: 30 minutes (2 rounds)
do:
- Everyone joins the video meeting **with headphones**. Group A posts its link in the chat; everyone else joins as learners **on their phones**.
- Group A teaches **5 minutes** around its page: set up the task, let learners play, then share the **teacher view** or Sheet on screen and use what it shows — *what did most of you choose? why?* — ending with **learner–learner talk** in breakout rooms.
- Observers use the **e-CIC observation sheet** below. Then 5 minutes of feedback, and swap.
refs: moorhouse2023 | guichon2016

## Revise and write a teacher note (homework)
kind: step
time: 30 minutes, after class
do:
- Make one more version based on the feedback.
- On Padlet, post the link (or the file) and a **teacher note** of five lines: who it is for; the language goal; what learners do before, during and after the page; **what data it collects and where it goes**; plan B if the link fails.
- Play two other groups' pages and leave one suggestion each.

## Sheets and checklists
kind: section

## e-CIC observation sheet
kind: card
wide: yes
| Technology | Managing the online space | Online interaction |
|---|---|---|
| Did the link open first time, on phones too? | Were instructions clear before learners opened the page? | Did the teacher use the results to start talk, not just show them? |
| Did the teacher recover from a problem quickly? | Did everyone know when to use the page and when to speak? | Did the teacher wait long enough after a question (allowing for delay)? |
| Could learners see and hear what they needed? | Was the time on the page right? | Did learners talk to each other, not only to the page? |
| Was the teacher view easy to read when shared? | Did anyone get left out (old phone, weak connection)? | Did the teacher's feedback help learners say it better? |
The three column headings are the three competencies in Moorhouse, Li and Walsh (2023). The questions in each column are **our own adaptation**, not the paper's list.
refs: moorhouse2023 | guichon2016

## Before you share the link
kind: checklist
- I checked every answer in the answer key myself
- It works on a phone and a laptop, and with a weak connection
- Learners need no login and no paid account
- It asks for a nickname only — no real names, emails or student numbers
- Learners are told what is saved and who sees it
- If learners are under 18, the school has agreed to what is collected
- Two people outside my group tested it
- I have a plan B if the link fails
- I will delete the answers when the course ends

## Reflect
kind: questions
- Which part of the brief did the AI get most wrong at first? What did you add to fix it?
- Did seeing answers instantly change what you said to the class? Would you use level A, B or C again — and for which activity?
- Where in your page is the learner–learner interaction? If there is none, where in the lesson does it happen?
- What would you never let an AI page collect from your learners?
