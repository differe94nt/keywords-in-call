# Try it: build it with AI

Today you turn one activity from the **activity bank** (page 6) into an **interactive web page** — a game with levels, drag and drop and instant feedback — that your own online learners can open on a phone or laptop. You do not need to code: you write a clear **brief** (a prompt), the AI writes the code, and you test it and ask for changes in plain English. Then you choose how much you want to **see of your learners' answers** — from nothing, to every answer appearing on your screen within seconds.

<!--
HOW TO EDIT
  ## Title   kind: section · card · step (time, do) · checklist · prompt · questions
  Times assume a 150-minute session; step 7 is homework.
  Menu names (Google Forms, Google Sites, AI tools) described as of 1 Dec 2026 — recheck before each semester.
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
| 3 | Predict, listen, vote | Picture and title → vote → audio player → vote again | B | Votes before and after listening, in the Sheet |
| 2 | Chat first, then speak | Everyone types one sentence and sends it | B | All the sentences in the Sheet, to share on screen (hide the nickname column) |
| 5 | Notice it | Click every past-tense verb in a short text; instant feedback | A or B | Scores and the most-missed words |
| 1 | Information gap | Link A shows the timetable, link B the trip plan; a box for the final plan | A or B | Each pair's final plan |
| 7 | Captioned debate | A slider: *how much do you agree?* before and after the debate | B | How opinions moved |
| 8 | Exit ticket | Two questions and a confidence scale | B | All answers in one sheet |
| 11 | Watch, answer, bring a question | Video, three questions, one question of my own | B | Answers and learner questions before the lesson |
| 16 | Small-group meeting | Role cards, an agenda, a timer, a 3-line report box | A or B | Each group's report |

Levels A and B are explained in the next card.

## Can I see my learners' answers instantly?
kind: card
wide: yes
Yes — but a single HTML file on its own cannot. It only runs on each learner's device, so their answers go nowhere. To see them, the page has to **send** each answer somewhere you can watch. Today we use two levels:

| | A · Self-check page | B · Page + Google Form |
|---|---|---|
| **How it works** | The page checks answers and gives feedback; nothing is sent | The page sends each answer to your Google Form in the background |
| **What you see** | Nothing — learners type their score in the meeting chat | A new row in the form's linked Sheet a few seconds after each answer; share the Sheet on screen |
| **Extra setup** | None | About 15 minutes: make a form, copy one link |
| **What learners open** | The file, or a link if you host it | The file, or a link if you host it |
| **Data you keep** | None | Nickname + answers, in your Google account |
| **Best for** | A first build; practice games | Votes, exit tickets, quizzes, homework |

Start with **A**. Add B once version 1 works.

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
| **2 What & game** | The activity, its language goal, the **game type**, the **mechanics** (drag and drop, levels…) and how each level gets harder | Activity 5: a drag-and-drop sorting game with three levels, from sorting verbs to typing them |
| **3 Content** | Your own items — or ask the AI to draft them, then **you** check them | A 120-word story with 8 past-tense verbs (pasted below) |
| **4 Screens** | What the learner sees and does, screen by screen | Start screen with a nickname box → the story → a results screen |
| **5 Feedback** | What happens after right and wrong answers; retries; score | Right: turns green. Wrong: a hint, try once more. Score at the end |
| **6 Limits** | Technical rules for the file | One HTML file; no login; works on a phone; large buttons; no outside libraries |

**Three habits:** change **one thing at a time**; **save every version** (activity-v1.html, v2…); and **check the answer key yourself** — AI makes mistakes in answer keys.
refs: kohnke2023 | llmlisten

## The game menu
kind: card
wide: yes
Choose **one game type** for part 2 of your brief. Each fits some activities in the bank (page 6) better than others.

| Game type | What learners do | Bank activity | Language it suits |
|---|---|---|---|
| **Sort it** | Drag words or sentences into 2–4 boxes | 5 Notice it | Grammar groups: regular/irregular, formal/informal |
| **Match it** | Drag a word to its definition, picture or second half | 11 Watch, answer | Vocabulary, collocations |
| **Put it in order** | Drag sentences or events into the right order | 3 Predict, listen; 4 Jigsaw | Listening and reading for sequence; linking words |
| **Fill the gap** | Drag, choose or type the missing word | 5 Notice it; 11 | Grammar in context |
| **Memory cards** | Turn over two cards at a time to find pairs | Warm-up for any live lesson | Vocabulary, collocations, question–answer pairs |
| **Quiz show** | Rounds of questions with lives and hints | 8 Exit ticket | Review of a unit |
| **Branching story** | Choose what to say; the story changes | 6 Interview the bot; the hotel complaint on page 5 | Politeness, functions, pragmatics |
| **Two-player escape room** | Player A and player B see different clues and must talk to find each code | 1 Information gap; 16 Small-group meeting | Speaking: asking, checking, negotiating meaning |

## The mechanics menu
kind: card
wide: yes
Then choose **two or three mechanics**. Put the words in the third column into your brief.

| Mechanic | What it adds | Say in the brief | Watch out |
|---|---|---|---|
| **Drag and drop** | Hands-on sorting, matching and ordering | "Drag with a finger on phones; tapping a card, then a box, also works" | Ordinary drag and drop often fails on phones — always ask for both |
| **Levels** | A path from easy to hard | "Three levels; unlock the next at 6 of 8; replay allowed" | Each level should need **more language**, not only more speed |
| **Timer** | Excitement in a live class | "An optional 60-second timer that learners can switch off" | Anxious learners: keep it optional |
| **Points and stars** | Motivation and a clear target | "1–3 stars per level" | No public ranking by name |
| **Lives** | Careful thinking instead of guessing | "3 lives per level; losing all three restarts the level" | Not so strict that weaker learners give up |
| **Hints** | Support without giving the answer | "A Hint button shows the first letter or the rule" | Hints should teach, e.g. show the rule |
| **Random order** | Replay value; less copying | "Shuffle the items every time" | — |
| **Progress bar** | Learners know where they are | "Show the level and question number" | — |
| **Final badge** | An ending that leads to talk | "An end screen with a badge and a speaking task for a partner" | The real task can be after the game |

## Levels that teach
kind: card
- **Climb from noticing to using:** Level 1 *recognise* (click or sort) → Level 2 *choose in context* (drag the right form into a gap) → Level 3 *produce* (type it, or say it to a partner).
- **Or keep the task and take away help:** more items, more distractors, no hints, a timer.
- **The last level can leave the screen:** *"Now tell your partner three things you did last weekend."* The game prepares; people still talk.
- **Feedback says why**, not only right or wrong: *"went is irregular: go → went."*
- **Test for guessing:** if a learner can win by clicking at random, add distractors or ask them to type.
refs: moore1989

## Prompt · The brief (fill in the brackets)
kind: prompt
Use this for any activity. Delete lines you do not need.
```text
I am an English teacher with no coding background. Build an interactive web page for my online class.

1 WHO: [number] learners, [age], CEFR [level]. They will open the page on [phones / laptops] during a [live video lesson / homework].
2 WHAT AND GAME:
   - Activity: "[name]" from the activity bank — [one sentence: what learners do]. Language goal: [e.g. use past-tense verbs].
   - Game type: [sort it / match it / put it in order / fill the gap / memory cards / quiz show / branching story / two-player escape room].
   - Mechanics: [choose 2–3: drag and drop · levels · timer · points and stars · lives · hints · random order · progress bar · final badge].
   - Levels: Level 1 [easiest, e.g. recognise], Level 2 [harder, e.g. choose in context], Level 3 [hardest, e.g. type or say it].
     Unlock the next level when [6 of 8 are correct]. Learners can replay any level.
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
   - If there is drag and drop, it must work with a finger on a phone (use pointer events, not HTML5 drag and drop), and tapping an item, then its place, must also work.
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

## Game prompts
kind: section
Six ready-made briefs, one for each kind of game. Keep the structure; change the content, level and number of items. Each one is level A — add the Level B prompt later if you want the scores.

## Prompt · Sort it, three levels (activity 5)
kind: prompt
Drag and drop, levels, stars, an optional timer.
```text
I am an English teacher with no coding background. Build a drag-and-drop game in one HTML file for my online class.

1 WHO: [20] university learners, CEFR [B1], mostly on phones, in a live video lesson.
2 WHAT AND GAME: "Past Sort". Goal: regular and irregular past-tense verbs.
   - Level 1: drag 8 past-tense verbs into two boxes, REGULAR and IRREGULAR.
   - Level 2: 8 sentences with a gap; drag the correct past form (from 3 choices) into each gap.
   - Level 3: a 6-sentence story with the base verbs in brackets; learners TYPE the past forms.
   - Unlock the next level at 6 of 8 correct. Replay allowed. 1–3 stars per level.
   - An optional 90-second timer that learners can switch off.
3 CONTENT: [paste your verbs and sentences] (or: draft them at CEFR B1 and list every answer at the end so I can check them).
4 SCREENS: start (nickname, Play) → a level map with locked and unlocked levels → the levels → an end screen with stars and the line "Tell your partner three things you did last weekend."
5 FEEDBACK: a wrong drop slides back and shows a one-line reason (e.g. "go → went: irregular"). A progress bar shows the level and item.
6 LIMITS: one HTML file, no outside libraries; drag and drop works with a finger on phones (pointer events, not HTML5 drag and drop), and tap-an-item-then-tap-a-box also works; large buttons; a tick or cross as well as colour; nothing saved or sent.
```

## Prompt · Put the story in order (activities 3 and 4)
kind: prompt
For after listening or reading. Drag and drop, levels, hints.
```text
I am an English teacher with no coding background. Build a "put it in order" game in one HTML file for my online class.

1 WHO: [20] learners, CEFR [A2–B1], on phones, right after they listen to a short story in a live lesson.
2 WHAT AND GAME: learners drag the events of the story into the right order.
   - Level 1: 4 events. Level 2: 6 events. Level 3: the same 6 events, plus a gap before each one where learners drag the right linking word (first, then, after that, later, finally).
   - A Hint button shows which event comes first. Unlock the next level when the order is fully correct. Shuffle the events every time.
3 CONTENT: the story events are: [paste them in the correct order]. (I will check the order.)
4 SCREENS: start → levels → an end screen: "In your breakout room, retell the story using the linking words."
5 FEEDBACK: a "Check" button marks each event right or wrong; wrong events can be moved again.
6 LIMITS: one HTML file, no outside libraries; drag and drop works with a finger on phones (pointer events) and also by tapping; large text; nothing saved or sent.
```

## Prompt · Memory cards (vocabulary)
kind: prompt
Turn-over pairs, levels, an optional timer.
```text
I am an English teacher with no coding background. Build a memory card game in one HTML file for my online class.

1 WHO: [20] learners, CEFR [B1], on phones, as a warm-up in a live lesson.
2 WHAT AND GAME: cards are face down; learners turn over two at a time to find a pair: a collocation and its meaning, e.g. "make a decision" / "decide".
   - Level 1: 6 pairs. Level 2: 8 pairs. Level 3: 10 pairs with an optional 2-minute timer.
   - Count the turns; fewer turns = more stars. Shuffle the cards every time.
3 CONTENT: [paste your pairs] (or: draft 10 make/do collocations at CEFR B1 with meanings, and list them so I can check them).
4 SCREENS: start → levels → an end screen: "Write one sentence using two of these in the meeting chat."
5 FEEDBACK: a found pair stays face up; a wrong pair turns back after 1 second.
6 LIMITS: one HTML file, no outside libraries; cards are large enough to tap on a phone; nothing saved or sent.
```

## Prompt · Branching story (politeness)
kind: prompt
Choices that change the story, levels, points. Use in pairs: they decide together before each choice.
```text
I am an English teacher with no coding background. Build a "choose what to say" story game in one HTML file.

1 WHO: [20] learners, CEFR [B1], in pairs in breakout rooms; one shares the screen.
2 WHAT AND GAME: the learner is a hotel guest with a problem. At each step they choose one of 3 replies: too direct, polite, or unclear. The story changes with each choice.
   - Level 1: the room is too noisy (3 steps). Level 2: the bill is wrong (4 steps). Level 3: speak to the manager (5 steps).
   - Points: polite = 3, unclear = 1, too direct = 0. Unlock the next level with [7] points.
   - Before each choice, show: "Talk with your partner for 30 seconds: which reply would work best? Why?"
3 CONTENT: write the story and replies at CEFR B1. List all replies with their points at the end so I can check them.
4 SCREENS: start → levels → after each choice, the staff member's reaction → an end screen showing the best replies and one useful phrase from each level.
5 FEEDBACK: after each choice, one line on why it sounds polite or not (e.g. "Could you…? is softer than I want…").
6 LIMITS: one HTML file, no outside libraries; large buttons; nothing saved or sent.
```

## Prompt · Two-player escape room (activity 1)
kind: prompt
An information gap as a game: two links, three rooms, the code needs both players.
```text
I am an English teacher with no coding background. Build a two-player escape room in one HTML file.

1 WHO: learners in pairs, CEFR [B1], each on their own phone, in a breakout room with cameras or voice on.
2 WHAT AND GAME: one file for both players.
   - 3 rooms (levels). In each room, Player A sees half the information and Player B sees the other half. To get the 3-digit code that opens the next room, they must TALK; neither screen shows the whole answer.
   - Room 1: [A has a train timetable, B has the time they must arrive — the code is the train number].
   - Room 2: [A has a menu with prices, B has the budget and food allergies — the code is the total price].
   - Room 3: [A has a map, B has directions — the code is the house number].
   - Both players type the code on their own screens. 3 tries per room, then a hint.
3 CONTENT: write the clues at CEFR B1. List every code and how to work it out so I can check them.
4 SCREENS: a start screen that asks "Are you Player A or Player B?" (partners choose different ones) and says "Do not show your screen to your partner — talk!" → rooms 1–3 → "You escaped!" with the question "Which question helped you most?"
5 FEEDBACK: a wrong code shakes; after 3 tries, show a hint sentence the player can say to their partner.
6 LIMITS: one HTML file, no outside libraries; works on phones; nothing saved or sent.
```

## Prompt · Quiz show with lives (activity 8)
kind: prompt
Rounds, lives, a 50:50 hint — a review game for the end of a unit.
```text
I am an English teacher with no coding background. Build a quiz show game in one HTML file for my online class.

1 WHO: [20] learners, CEFR [B1], on phones, at the end of a live lesson.
2 WHAT AND GAME: three rounds that get harder: Round 1 multiple choice, Round 2 choose the correct sentence, Round 3 type the missing word.
   - 3 lives for the whole game; a 50:50 hint that removes two wrong answers, once per round.
   - Shuffle the questions. Show the round, the question number and the lives left.
3 CONTENT: [paste 15 questions with answers] (or: draft 15 questions on [today's topic] at CEFR B1, and list every answer so I can check it).
4 SCREENS: start → rounds → an end screen with the score and two lines: "One thing I can now say" and "One thing still unclear" for learners to type in the chat.
5 FEEDBACK: after each answer, show the correct answer and one sentence explaining it.
6 LIMITS: one HTML file, no outside libraries; large buttons; nothing saved or sent.
```

## Prompt · Add levels to my game
kind: prompt
When version 1 works but is too easy or too short.
```text
My game works. Now add levels. Keep the current game exactly as it is, as Level 1.
Level 2: [the same task with more items / with distractors / without hints].
Level 3: [learners type or say the answer instead of choosing it].
Add a level map. Lock each level until the learner gets [6 of 8] on the one before. Allow replay.
Change nothing else. Give me the complete file again.
```

## Prompt · Make it feel like a game
kind: prompt
Polish, without changing the content.
```text
Make my page feel more like a game, without changing any questions or answers:
- a progress bar and the level number
- 1–3 stars per level and a final badge screen
- a short animation for right and wrong answers
- sound effects that are OFF until the learner turns them on
- shuffle the order of the items each time
Keep it fast on old phones. Give me the complete file again.
```

## Fix and check
kind: section

## Prompt · Fix one thing
kind: prompt
When something is wrong, describe it like a bug report. Add a screenshot if the tool accepts images.
```text
When I [did what — e.g. clicked "Finished" on my phone],
I expected [what should happen],
but [what happened instead].
Fix only this. Keep everything else exactly the same. Give me the complete file again.
```

## Prompt · Drag and drop does not work on my phone
kind: prompt
The most common problem with game pages.
```text
On my phone, I cannot drag the cards — the page scrolls instead.
Make drag and drop work with a finger: use pointer events, stop the page from scrolling while a card is being dragged, and also let learners tap a card and then tap the place where it goes.
Change nothing else. Give me the complete file again.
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

## Sharing the page
kind: card
- **Levels A and B — send the file:** upload the .html file to your class platform or chat. It opens in any browser on a laptop; on some phones it opens as text — test on both.
- **Levels A and B — a link through Google Sites:** in a new Google Site, **Insert → Embed → Embed code**, paste the whole file, then **Publish**. Learners get one link that works on phones.
- **The AI tool's own share link:** some tools can share the preview. Check whether learners must sign in, and test again — answers sent to a form are often blocked inside a preview.
- **Have a plan B:** a Google Form or the meeting chat, in case the link fails.

## Lab plan
kind: section
Steps 1–6 in class (about 150 minutes); step 7 is homework.

## Pick an activity, a game and a level
kind: step
time: 10 minutes
do:
- Each group chooses **one activity** from the table above (or another from page 6), **one game type** from the game menu, and **one level**: A or B.
- Write one sentence: *By the end, my learners will be able to …*

## Write the brief
kind: step
time: 25 minutes
do:
- Choose **two or three mechanics**, including **levels**, and plan what makes each level harder (see *Levels that teach*).
- Fill in **the brief** prompt above, or start from one of the six **game prompts**. Write your own content (a story, a question, a picture description), or ask the AI to draft it and mark it *to check*.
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
- Then try **Add levels to my game** or **Make it feel like a game**. Can anyone win by guessing?

## Go live
kind: step
time: 30 minutes
do:
- **Level B:** make the form, copy the pre-filled link, run the Level B prompt.
- **Level A:** host it on Google Sites, or add a results screen that tells learners what to type in the chat.
- Send **three fake answers** from your own phone. Did they arrive? How long did they take?

## Run it live, online
kind: step
time: 30 minutes (2 rounds)
do:
- Everyone joins the video meeting **with headphones**. Group A posts its link in the chat; everyone else joins as learners **on their phones**.
- Group A teaches **5 minutes** around its page: set up the task, let learners play, then share the **Sheet** on screen and use what it shows — *what did most of you choose? why?* — ending with **learner–learner talk** in breakout rooms.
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
| Was the Sheet easy to read when shared? | Did anyone get left out (old phone, weak connection)? | Did the teacher's feedback help learners say it better? |
The three column headings are the three competencies in Moorhouse, Li and Walsh (2023). The questions in each column are **our own adaptation**, not the paper's list.
refs: moorhouse2023 | guichon2016

## Before you share the link
kind: checklist
- I checked every answer in the answer key myself
- It works on a phone and a laptop, and with a weak connection
- Drag and drop works with a finger, and by tapping
- Each level needs more English, not only more speed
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
- Did seeing answers instantly change what you said to the class? Would you use level A or B again — and for which activity?
- Which mechanic made learners **use more English**, and which only made the game more fun?
- Where in your page is the learner–learner interaction? If there is none, where in the lesson does it happen?
- What would you never let an AI page collect from your learners?
