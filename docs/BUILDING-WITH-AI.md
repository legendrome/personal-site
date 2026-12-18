# Building a website with AI as a colleague

What I learned building this site with an AI coding assistant (Claude Code), kept so my next website starts from here rather than from zero, and for anyone starting where I did. I had never coded before this project. Sections 1 to 8 are things I did or had to fix. Section 9 is what I plan to carry into building for someone else, and has not been tested yet.

Most of it holds for any project built with AI. Notes that only apply to a personal site are headed "On a personal site". My site, an ocean you dive through, is the worked example, and every file named here is in this repo, so you can open it.

The aim: to work with AI like a skilled colleague, not just make it work, and to know where you still need to steer.

## 1. Start before you are ready

I put this site off for a long time, worrying about how I would approach it, what I would even do, what I would put on it. I will never know what to do when I start something new. So I started, and gave myself to the journey.

I did set up as much as I could on day one: `CLAUDE.md`, `docs/DECISIONS.md`, and a phase plan with tests in `STATUS.md`. The rest of what is here I only learned by going through it.

## 2. Structure is everything

The AI's brain relies on what you give it, so what you give it has to be structured and split into files that each do one job. Then you iterate: check what it has, correct it, give it back, and over time you arrive at a system you know properly. Once that exists, you can have as many agents working from it as you want.

One thing to be precise about, because I first got it wrong: the AI remembers nothing between sessions. Every new conversation starts blank and reads the files. It felt like it learned how I work, and in a sense it did, but only because how I work was written down where it reads every time. The files are its whole memory of the project.

| File | What it holds | Why it exists |
|---|---|---|
| `CLAUDE.md` | How we work here: rules, where things live, what never to do | Every session starts with the same ground rules without my repeating them |
| `STATUS.md` | The current phase, what is next, a dated log | A session picks up where the last one stopped instead of rediscovering it |
| `docs/DECISIONS.md` | Every lasting choice and its reason, newest at the bottom | Settled questions stay settled; before changing something, the AI reads why it was done that way |
| `.claude/skills/` | Processes written step by step, such as how a page gets written | A good process happens every time, not only when I remember to ask |
| `.claude/agents/` | Helpers with one job, such as a fact-checker that did not write the draft | Some checks need eyes that did not do the work |

There is also a personal rules file outside the repo, `~/.claude/CLAUDE.md` in my user folder, which Claude Code reads in every project. It holds how I like to work everywhere. The project's own `CLAUDE.md` holds only what is true here, because a rule right for one project can be wrong for another.

Each fact lives in one file, and a change goes to the file that owns it. Copies drift.

Record the reason with the decision. "Plain CSS" gets argued with. "Plain CSS, because someone who does not code can read it" gets kept, or changed on purpose.

When a decision changes, add a new entry saying what it replaces. My decisions file once rejected starry decoration as gimmicky; later a post used stars to carry its structure, and the new entry explains why that case differs. You can read the history instead of finding a rule that quietly flipped.

Corrections become rules. My notes on writing live as a dated list in the writing skill, so they are read every time rather than remembered by me.

On a personal site: the repo is public, so these files are public. Mine hold method and reasons, never private material.

## 3. Ask for a colleague, not a tool

It started to feel like a colleague when I asked for more than execution. I asked the AI to tell me when my ideas were straying from what we had set out to deliver, and then to research the possible approaches, say which was best, and save that for later. Once each piece of the site was done, we came back to those saved changes, and I think they made the site better.

I also had to make clear what kind of help I wanted: thinking outside the box to make my ideas come to life, and proposing alternatives I would not have thought of.

In practice that meant asking for a recommendation with a reason rather than a menu of equal options, which only hands the decision back. It meant writing down what each piece was for, so "is this straying?" had an answer. Ideas for later went into `STATUS.md`. And every change came with a plain-English explanation, because a change I cannot follow is one I cannot maintain. That is the requirement under everything here: I must be able to change this site without AI, and a developer must be able to pick it up without me.

## 4. The working loop

Each piece went through roughly the same steps, and the loop got its first step late. Written briefs only arrived halfway through, for writing first and then for design. I would start with them now.

1. Brief: what this piece is for, and who it is for.
2. Mock: for anything visual, a quick preview first, because a correction is cheap before anything is built.
3. Approve or reject what I can see.
4. Build one page or one component, and preview it before the next.
5. Explain the change in plain English.
6. Record it: a decision in `DECISIONS.md`, progress in `STATUS.md`.
7. Hand test at the end of each phase: I make one change myself with no AI, following only the READMEs. If I cannot, the READMEs or the structure is wrong, and fixing it is part of the phase.

My first attempt to add a post on my own failed. I had copied formatting marks from the example in `src/content/README.md` that were not meant to be copied, and the build refused the file. That README now warns about it. Ten days later, turning my degree into a proof card, one of the highlighted achievements on the home page, showed the README never said how cards are ordered, so that got a rule and a field.

Big redesigns go on a separate branch, so the live site stays as it is until the whole redesign is ready. And the build runs before every commit, because the host runs the same build, and a broken one stops the live site updating.

## 5. Design needs an artistic mind

What I did not see on other websites, until I made one, is how much of an artistic mind it takes. You come up with a theme, a motif, a vision and the core reason the site is being made. Then a colour palette from that. Then a plan for the pages.

I wanted my site to be a look into me and my journey, so my landing page is longer than most. The sea came almost on a whim, and it turned out to fit quite literally: a dive into me. It could have been space, a rocket landing, or someone skydiving. Before the ocean, my mocks felt disjointed and none of them stuck.

The vision then met the reader. A senior design audit found that a recruiter could not tell who I was or how to reach me in the first seconds. I kept the ocean. The home page became a pitch through the ocean's zones, leading with what I have done, and the full journey moved to its own page, because I wanted the site to become mainly a showcase.

Later I wrote a short design brief: four words for how the site should feel (curious, grounded, promising, with warmth) and the two readers it is for. Changes borrowed one at a time from other sites drift into a collection of nice ideas. The brief is the yardstick.

### The craft

One loud colour. The site is two soft colours, sky and deep water, and one loud one, buoy orange. Orange means "act here" or "you are here" and nothing else, because a loud colour only works while it is rare.

The headline is what the page is about. On inner pages the page name is a small label and the sentence about the page is the main heading. Three pages with the same giant one-word title read like a template.

A type scale. Six sizes in proportion, set once in `src/styles/tokens.css`, so the whole site's type changes from one place.

Line length. Paragraphs stay narrow even on a large monitor, because lines across a whole screen are tiring to read.

Measure. A friend found white text on light blue tiring. It measured about 5:1. The water is darker and the text warmer now, at 7:1 or more, dipping to about 6.5:1 under a sun ray.

Restraint. Too many sea puns read like a generated theme, so most went and a few I liked stayed. Warm off-white paper is overdone on AI-made sites. A clip-art starfish became a basketball, a nod to my years as captain. A scrolling effect on the jellyfish was too subtle to notice, and motion nobody notices is only code to maintain.

The detail test. Would taking this away make the site feel less like itself? On mine, that means less like a dive. The rope from the boat to the anchor passes.

Motion respects people. Everything that moves stops for visitors whose device asks for less motion, and the site works with JavaScript off.

The rejects are in the decisions file too: the frosted-glass header, the fish that swam backwards half the time, the depth gauge that was removed and came back with a new job.

On a personal site: the motif can be personal. Make sure the first screen still tells a stranger who you are and what to do next.

## 6. Writing, where the AI needs me most

The AI gets writing wrong, a lot. However much I try to teach it how I write, it still sounds formulaic, especially when a story has a lesson or a reveal in it. The formula: set up the scene, bring in the problem, "so I...", then a lesson to tie it off. It is a smart formula. It is also repetitive, and that takes away from the lure of writing.

I like to venture a bit more. If a lesson is minor, I am abrupt about it. If it is major, I explore how not knowing it affected me, why I would suggest it next time, and where it came up again. That is now a rule in `.claude/skills/write-page/SKILL.md`. The AI still struggles with it.

Polishing my notes on one chapter three times made it smoother and no better. A brief and ten interview questions found what it was about; one question did most of the work: "If a close friend asked what this changed in you, in one sentence, what would you say?" That became the writing process, in the same skill file: brief, interview, format, outline, draft, fact check, build, revision.

The fact check is a separate helper, `.claude/agents/fact-checker.md`. It reads only the draft and my own answers and flags every sentence they do not back. Invented reasons are the main thing it looks for. It ran on this guide too.

The words stay mine. The AI edits; it does not supply facts, feelings or reasons I did not give.

Writing about myself showed me how focused on experience and lessons I am. It is one of my strong suits, and putting understanding first gives me the confidence to take on problems of any kind.

On a personal site: write for two readers at once, a recruiter skimming and a friend reading closely. Keep the tone upbeat. Avoid anything a professional reader could take literally as an overclaim.

## 7. See it as the visitor does

Name the readers. Mine are a recruiter skimming, and friends and strangers who wander in.

Before I first shared the site, I read every page as the person receiving it would, and fixed what read badly.

The first seconds matter: can a stranger tell who this is and what to do next before scrolling? That was the audit's main finding on my site.

Real devices. My graduation speech player looked fine on a computer and sat small in the corner of its panel on an iPhone.

The checks at the end of the design pass went through keyboard order, the contrast of every text colour, reduced motion, and every page at 320px, 640px and 1280px wide. They found three places where small text was below the accessibility floor.

## 8. Ship safely

Pushing is publishing. Commit freely in small steps; push only when you mean to publish.

Git history is permanent, including a draft deleted later, so unfinished writing stays out of the repo until it is ready.

Unwritten text started with the word `Placeholder:`, so one search found everything left to write.

No new dependency without a written reason. Each one is something to understand and keep updated.

On a personal site: nothing about other people or private matters goes up without approval of that specific content. No plain-text email address, because scrapers harvest it. Think about what can be worked out, not only what is said: ages beside years on a timeline would give away a birth date, so my chapters show years only.

## 9. Working for someone else (not tested yet)

What I plan to carry into building a site for a client. On my own site I was both the client and the director. For someone else, they own the facts and the final say, I direct, and the AI works with me.

Their facts are theirs, as mine were: nothing invented, everything confirmed. The brief asks who else has to agree. Mocks come first. The hand test becomes the handover, with the owner making a change from the README alone. Their material stays in their project.

I will rewrite this section once it has been through a real project.

## 10. Starting your own

Copy these from this repo into the new project, keep their shape, and replace everything that is about this site:

- `CLAUDE.md`: the one requirement, where things live, and rules with reasons.
- `STATUS.md`: phases, each ending in a hand test, and a dated log.
- `docs/DECISIONS.md`: empty, with its first line saying how to use it.
- `.claude/skills/write-page/SKILL.md` and `.claude/agents/fact-checker.md`, if the site has writing in it.
- `README.md`: for a person with no AI running, with a table of plain-language tasks and the file that owns each.

Then write the brief, and start.

## 11. Be bold

Be bold and creative, but at every phase think about how you can improve what you have just done. Do not be satisfied with it. Yearn for more.

Given it was my own project, I do not count anything as wasted time. Some attempts were unfortunate. I wish I had had these lessons at the beginning, and now I do. Here is to the next project.
