# Decisions

Every lasting choice and why. Newest at the bottom. Before changing anything covered here, read the entry; if the reason no longer holds, add a new entry rather than editing the old one.

## 2026-11-03

**Audience: a personal home that recruiters happen to see.** Pages are written as a person talking about their life and work, not as a CV. This rules out keyword-stuffed headlines and a "hire me" home page.

**Stack: Astro, static output.** Content is separated from code, so editing words never means editing code; it is mainstream enough that a developer can take over without a handover. Plain HTML was rejected because shared parts (nav, footer) would be copied into every page and drift. Next.js was rejected as an app framework, more than a personal site needs. Wix and Framer were rejected because the site would live in their editor rather than in files Sujith owns.

**Content in Markdown collections with schemas.** Posts, projects and journey chapters are one Markdown file each. Schemas make a malformed file fail the build loudly, which is a check rather than a rule someone has to remember.

**Plain CSS with design tokens, no CSS framework.** Tailwind is widely known, but its class-heavy markup is hard to read for someone who does not code. One `tokens.css` file means the whole look changes from one place.

**No JavaScript framework.** Astro components output plain HTML. Interactivity, if any is ever needed, is added per component and recorded here.

**English only.** Adding languages later is possible in Astro but not planned; no i18n structure is built in now.

**Blog from day one.** It is a content collection like the others, so it costs little to include now and is awkward to retrofit into URLs and navigation later.

**Its own repo, separate from the main AI workspace repo.** The workspace holds private material and Windows-specific Python conventions that do not apply here; a developer cloning the site should get the site and nothing else. The working principles are shared through the user-level CLAUDE.md, not by nesting this repo inside the other.

**Public repo.** Code a developer can read is part of what the site demonstrates, and public repos get free hosting integrations everywhere. Trade-off: git history is permanent, so drafts stay in Obsidian until ready.

**Ownership, not self-hosting.** Sujith owns the code (GitHub) and the domain. The host is replaceable: the build output is plain files that can move to any static host. Running a personal server was considered and rejected; it adds patching and uptime work with no benefit for a static site.

**Host: Cloudflare, with the domain registered there too.** Free static hosting, domains sold at cost, and both managed in one account. Netlify and GitHub Pages are equal fallbacks. Confirm Cloudflare's current product for static sites at Phase 1, since its offering has been changing.

**Folder READMEs only at the root and in `src/content/`.** This departs from the workspace convention of a README in every folder. Astro's folder layout is a standard developers already know; extra READMEs there would be noise for them. `src/content/` gets one because it is where Sujith works most.

**Node 24 pinned in `.nvmrc`.** It is a long-term support release and was already installed on Sujith's machine, so there was nothing to install; Astro 7 needs 22 or newer. Move to the next LTS when 24 nears end of support (April 2028).

**Astro's template `AGENTS.md` and `README.md` not kept.** Our own README replaces theirs, and `CLAUDE.md` already does the job of agent instructions, so a second instructions file would drift from the first.

**Line endings fixed to LF with `.gitattributes`.** Windows and Mac/Linux write line breaks differently; without this rule, a developer on another system would see every line changed.

## 2026-11-04

**Cloudflare product: Workers with static assets, not Pages.** This settles the check the host entry asked for at Phase 1. Cloudflare's own Astro guide now deploys through Workers, and requests for static files are free and unlimited there. Pages still works but independent guides describe new features going to Workers first, so starting here avoids a later move. The site stays plain files, so the "any static host" escape route still holds.

**No Cloudflare adapter and no Wrangler dependency.** The adapter is only for pages built on demand, and every page here is built ahead of time. Wrangler is Cloudflare's upload tool; the deploy command runs it through `npx`, so it never joins `package.json` and there is nothing extra to keep updated. Astro's guide suggests installing it, and doing so becomes worthwhile only if a deploy ever breaks because a new Wrangler version changed behaviour.

**Journey chapters sort by start year, with `priority` only as a tiebreak.** Sujith proposed a priority number to settle chapters starting in the same year. Using it as the main sort was rejected because adding a chapter would mean renumbering those after it, and the numbers could disagree with the years.

**No tags on posts for now.** Tags need their own pages and do little until there are many posts; they can be added later.

## 2026-11-05

**Design direction: one ocean dive.** The page opens on a boat in the sky and scrolling descends through water that darkens to the sea floor. It came from Sujith, and it gives the site one idea to hang together, after earlier mocks felt disjointed. Rejected along the way: warm off-white paper (overdone on AI-made sites), a different background per chapter and sliding posters (these broke the flow of a single dive), red and green accents (jarring on the blue), and starry decoration (gimmicky).

**Two fonts: Unbounded for titles and Karla for reading.** Sujith chose Unbounded; Karla is a plain partner for long text. Using more display fonts was tried and looked messy.

**Fonts served through Astro's built-in Fonts API.** Astro downloads them at build time and serves them from this site, so there is no new dependency and visitors never contact Google. The trade-off is that a build needs to reach Google Fonts.

**Two sticky headers, handed over at the waterline.** One sits above the water and one below, each sticking only within its own part of the page, so the colour changes without JavaScript. A single header would not stay readable over both sky and water.

**One fixed header in place of the handed-over sticky ones.** Sujith wanted a header that stays put with no visible bar, like the one on Josh Comeau's blog. Both copies are now fixed to the same spot, and a clip-path on the sky and the water shows each only over its own area. That blog hides content behind solid strips, but those cannot match a gradient, so a blur does that job here. This replaces the earlier entry about two sticky headers.

**A solid sky bar that stops above the boat, with the header text carrying on into the water.** Sujith specified this after trying the blurred version: the bar hides the title as it scrolls away, and leaves just before the boat so the boat stays visible. The text stays in place and changes colour part way up the waves. This replaces the blur in the sky from the entry above; the water still uses a blur, because a solid bar would show against the gradient.

**The water header is solid and matches the water, using a small script.** Sujith wanted a solid bar that blends in at any depth, in place of the blur. The bar is painted with the same gradient as the water, and about ten lines of plain JavaScript in `BaseLayout.astro` keep the two lined up while scrolling. This is the first JavaScript on the site, and there is no library behind it. Without it the bar stays one shade of blue and everything still works. The gradient now lives once in `tokens.css`.

**The dive marks chapters by year, not age.** Showing ages beside years would let any visitor work out a birth date. Years alone, next to details such as when A-levels ended, still allow a rough guess at a birth year, so real years go in only when Sujith approves each chapter.

**The journey is the heart of the site, and Work holds passion projects that build up over time.** Sujith wants the value to come from his experiences and journey, with no need for the site to prove anything. So Work and Writing launch small and grow over the next few years, and their pages must look intentional with only one or two items. This replaces the earlier target of two project write-ups at launch.

**Words used across the site live in `src/content/site.json`, and the About text in `src/content/about.md`.** Both are checked by a schema like every other collection. This keeps the first line, headings and links out of page code, so changing them never means editing code. JSON is fussier than Markdown about commas and quotes, but these are short fields rather than prose, and a mistake fails the build with an error instead of reaching the site.

**Placeholders start with the word `Placeholder:` and use 1 to 5 as chapter order, with `showYear: false`.** A search for that word finds everything still unwritten. No real years, personal facts or draft chapters are committed until Sujith approves them, because the repo is public and its history is permanent. `showYear` stays available after that for any chapter whose year would give away a birth date.

**The corner year marker uses a small script and is absent without it.** Knowing which chapter is on screen needs JavaScript, and about twenty plain lines in `YearMarker.astro` do it with no library. Without JavaScript the marker stays hidden, because a label stuck on its first text would be wrong. Years are also in the page for screen readers, hidden from sight so sighted visitors do not get them twice. It replaces the depth gauge, which Sujith rejected.

**The pinned sentence stops pinning under 760px wide.** A phone has no room for two columns, and a sentence held above moving text would cover it.

**Only the header copy in view is reachable by keyboard, switched by the script in `BaseLayout.astro`.** Two copies meant keyboard users met every link twice, and each copy is out of sight for part of the page, so permanently hiding one would leave people landing on links they cannot see. Without JavaScript both stay on, which repeats the links but loses nothing.

**Contact is LinkedIn and GitHub links, with no form or email.** A form needs an outside service, and a plain-text email gets harvested by scrapers. This can change if people turn out to have no way of reaching Sujith.

**Every inner page opens at the depth it sits in the home page dive.** It keeps the one-ocean idea going across the whole site. About stays in the sky because it is about who Sujith is now, on the boat; Work starts in mid water and Writing in deep water. Chapter colours are worked out from a chapter's position, so adding a chapter needs no new colours, and the bottom of one chapter matches the top of the next. Sujith approved this from a mock, and asked for it to be creative rather than having a set vision.

**The RSS feed is hand-written, with no package.** It is about thirty lines and `@astrojs/rss` would add a dependency to save very little. The feed carries each post's title and description, not its full text, which keeps the file simple.

**"Back to the dive" returns to the exact spot left on the home page.** Sujith found going all the way back up to the boat frustrating. The browser's back button cannot do this reliably, because after reading two chapters it steps back through them first. So the home page notes its scroll position in the browser's session storage when you leave, and only this link asks to return there. Clicking the name in the header still starts at the boat, and without JavaScript the link just goes to the top.

**Headings and short lines are filled in, while chapter lines and writing stay as placeholders.** Sujith found navigating through placeholders confusing and asked for titles. They come from the mock he saw and from what he has said, and he can reword them in `site.json`. Chapter lines stay out until he approves them, because they come from drafts he has not signed off and the repo is public.

**The site's voice is upbeat, with no negative statements.** Sujith finds that negative lines kill the vibe, so headings, labels and short lines say what is good rather than what is missing.

**A rope runs from the boat down the home page to an anchor on the sea floor.** It gives the eye something to follow and makes the bottom a place you arrive at, and it answers Sujith's point that a good site lives in its smaller details. It stays in the left gutter so it can never cross any words. Only the home page has it, because only the home page is the whole dive. The same test applies to future details: would taking it away make the site feel less like a dive?

**Icons and the preview image are drawn by `scripts/make-images.mjs`.** Pictures cannot read `tokens.css`, so they hold their own copy of the colours, and the script makes them easy to redraw. It uses sharp, which already comes with Astro, so nothing new was added; if Astro ever stops including sharp, the script needs it installed first. The image has no words, because a link preview already shows the title and description.

**The site address is set to the test address for now.** (Replaced on 2026-11-14: the address is now sujithbandaru.com, see below.) The feed and link previews need full addresses, so this must change to sujithbandaru.com in Phase 4 or they will point at the wrong place.

## 2026-11-06

**The anchor drops as you scroll, using position: sticky.** Sujith wanted it to fall with the visitor, not wait at the bottom. It holds at the bottom edge of the screen while the rope pays out behind it, and lands on the sea floor as the page ends. Sticky positioning does this with no JavaScript. The anchor is small because it has to fit in the 16px gutter to stay clear of the text. This changes how the anchor behaves in the earlier entry about the rope.

**The domain work is paused while the site itself gets finished.** Sujith wants to focus on the pages first, so the `site` address stays on the test address for now, even though sujithbandaru.com already serves the site.

**A wider page margin, set by `--page-gutter`.** Sujith found the anchor too close to the text. Widening the margin on every page fixes that and keeps all content lined up with the header name, where moving only the rope would have left it no room. It replaces the 16px margin in the anchor entry above, so the anchor is now larger too.

**The sea floor is drawn by hand in code, with no downloaded images.** Flat shapes match the boat and take their colours from `tokens.css`, so restyling the site restyles the floor. Only the home page has it, because only the home page is the whole dive.

## 2026-11-08

**About is in two parts: who Sujith is, then what he has done.** His vault note asks for a visual CV covering everything so far. He chose to keep the first part about him as a person, to invite people to understand him, and put the experience second. His About paragraphs moved between the parts without rewording.

**The experience part is grouped by journey chapter, newest first, and stays on the deck.** Grouping under his own chapter lines makes the CV part read as his story and ties About to the journey. It stays above the water, because the home dive already uses depth for time going forward, and sinking while going back in time would contradict it.

**Each role is its own file in `src/content/experience/`.** Adding a role is then adding a file, like a post or project, and the build checks each one. A file names its chapter, and a name that matches no chapter fails the build. Languages and interests are fields in `about.md`, because the page draws them as bars and chips.

**Grades and contact details stay off the page.** Sujith wants the page to be about his journey, not his marks. The summer 2025 internship shows as "Finance intern" without naming the company, which he approved.

**Chapter years are real now.** They come from his vault note, and he agreed the Malmö start year can show, since it does not give away his birth year.

## 2026-11-09

**About uses the full width on wide screens, while paragraphs stay narrow.** Sujith noticed everything sat on the left with the right side empty. Lines stay at `--line-length`, because long lines are tiring to read. From 60em up, languages and interests sit beside the writing, and each chapter's name and line move to the left of the rope. From 75em up, roles sit in two columns. On a laptop two columns would squeeze each role to a few words a line. The page's overall limit is `--wide-length`. Phones are unchanged.

## 2026-11-11

**About, Work and Writing open with their own sentence, not a giant one-word title.** Three pages with the same giant word and small line read like a template. The page name is now a small label and still the `h1`, so screen readers hear it first, and the intro sentence is the headline. Chapter, project and post pages keep their big titles, because those titles are already different on every page. This is the `labelled` option in `src/components/PageHead.astro`.

**Ocean wording is kept to the site's one idea.** The boat in the first line and the dive (with "Back to the dive", "On the boat", "Keep diving" and "Come aboard", which Sujith chose to keep) stay. The rest became plain: "The bottom.", "Back to the top" and a plain page-not-found page. Too many sea puns together read like a generated theme.

**A basketball on the sea floor instead of the starfish.** The starfish looked like clip art, and the basketball is a nod to his years as captain. If it ever feels silly, delete the `ball` group in `src/components/SeaFloor.astro`.

**Chapters on the home page take two fifths of the screen, not two thirds.** The dive still feels slow, without long stretches of empty water on a computer. Phones are unchanged.

**Chapters can be built around lessons, starting with Warwick.** Sujith wanted chapters to read as if they were structured for a reason, not as a cleaned-up version of what he said. Warwick now opens with why he went, gives three lessons each with its story, and closes on what he took with him. His sentences are unchanged apart from order, four short headings and one joining line. The other chapters may follow, one at a time.

**Lesson numbers are solid with bubbles rising behind them.** Outlined numbers showed lines crossing inside the 1, because the title font builds some digits from overlapping shapes. The number is the sky mixed into the chapter's water, so it looks soft but hides the bubbles. Each bubble rises and sways at its own speed, and anyone who asks their device for reduced motion sees them still.

**The numbers are added by a small script, not a Markdown plugin.** Astro 7's Markdown engine needs an extra package (`@astrojs/markdown-remark`) for plugins, and a few lines of script avoid that dependency. Without JavaScript the headings still show, just without the numbers. The script is `src/components/LessonHeadings.astro`, and the styles are in `src/components/Reading.astro`.

**On big screens, chapter text is a little larger and centred with the chapter list.** On a wide screen the text sat on the left and the chapter list at the far right, with a gap between. From 75em up the text grows to `--size-text-large` and the two sit together in the middle. Lines keep the same number of words, because line length is measured in letters. Sujith wants to decide later what fills the space either side, as the site grows. Laptops and phones are unchanged.

## 2026-11-14

**Warwick is rewritten around Sujith's own idea: the difference between what something is worth and what makes it worthwhile.** It came from a writer-style interview, not from polishing his earlier notes. Each lesson shows the moment, the change and proof in real work, and ties back to that idea. The home page line changed to match.

**The lesson layout folds each story and shows one big line and a card.** At a glance the chapter is three numbers, three lines and two cards, so a skimmer gets the point in seconds and a curious reader opens the stories. Cards name files in `src/content/experience/` rather than repeating them, so each role is written once. Built in `src/components/LessonHeadings.astro`.

**A wrong name in `proof` or in an experience file's `chapter` stops the build.** Astro only logs these and finishes anyway, so the card or role would silently vanish from the live site. The checks in `src/lib/content.ts` stop the build and name the file instead.

**The site's address is sujithbandaru.com.** The domain already served the site through Cloudflare, so the change was the `site` address in `astro.config.mjs`, which full links in link previews and the feed are built from. The test address stays on for now rather than being switched off the night before Sujith first shares the site; turning it off or redirecting it, and making www work, come after.

**Sujith's graduation speech is embedded from YouTube, not downloaded.** The recording belongs to the school, which published it publicly with embedding allowed, so embedding is the use on offer, with nothing to download or store. The page shows a quote and a play button, and loads YouTube's privacy-enhanced player only when pressed, so the page stays fast and visitors who never watch are not tracked. Sujith checked that the speech names no one and holds nothing private. It sits at the end of Hyderabad, linked from the student council entry on About.

**Pages are written through a set process, kept in the repo.** Rewriting Warwick showed that polishing notes makes a page smoother but not better, and that a brief and an interview find what the page is for. The process (brief, interview, format, spine and outline, follow-ups, draft with a fact check, build, revision) is `.claude/skills/write-page/SKILL.md`, with the fact check in `.claude/agents/fact-checker.md`. Both hold method and no private content, so they live in the public repo and travel with the project; a stranger can read how the pages were made. Sujith's answers stay in his vault. The site never depends on them: every page is still plain Markdown he can edit by hand.

## 2026-11-16: the design pass

**The site keeps the ocean dive and gets sharper rather than replaced.** A fresh audit found the problems were information and hierarchy (a recruiter cannot tell who Sujith is or how to reach him within seconds), not the theme, which is the most memorable thing about the site. Of three directions (a refined dive, a paper logbook, a nautical chart), Sujith chose the refined dive. The audit and plan are summarised in `STATUS.md`.

**The design pass lives on its own branch until Sujith is happy with all of it.** He wants to change a copy, not the live site, until satisfied. A git branch (`redesign`) in a second folder (a "worktree") does that: `main` stays what is live and can still take small fixes, and the redesign is merged and pushed in one go at the end. The branch stays on his computer, because pushing it would put work in progress in the public repo.

**Text sizes come from a six-step type scale.** The nine separate sizes in `src/styles/tokens.css` now each point at one of six steps (`--step--1` to `--step-4`), so headings always sit in proportion and the whole site's type can be resized from one place. Component files still use the named sizes, so nothing outside `tokens.css` had to learn the steps.

**One warm accent, buoy orange (#ff8a3d), for the main action on a page.** This amends the 2026-11-05 entry that rejected red and green accents: those competed with the water, while a single warm colour used only for buttons such as "Get in touch" gives the eye one place to land. It is not used for focus outlines, because orange on the light sky is too faint to see.

**Four breakpoints, written the same way everywhere.** CSS cannot put breakpoints in variables, so they are listed at the top of `tokens.css` and every file uses one of them. The old 600px and 760px phone breakpoints became one, `(width < 48em)`.

**Shared small details are tokens:** the 2px line, the 4px link underline offset, the label letter spacing and the pill radius, so they match everywhere and change in one place. Links also inherit the colour of the text around them, which fixed a link on About showing the browser's default blue. Karla is now loaded at weight 700, which labels already used, so the browser no longer fakes the bold. The soft text colour on the sky went from 70% to 78% strength, lifting its contrast from about 4.7:1 to 5.8:1.

**The home page is a pitch, and the journey has its own page.** Sujith wants the site to become mainly a showcase of what he has done, with his story as one part. So the home page dives through the ocean's real zones, each holding a short preview that links on: what he has done (proof cards) in the sunlit zone, first because that is what most visitors came for, then where he has been (the voyage map) in the twilight zone, then writing in the midnight zone, then contact on the sea floor. The full journey moved to a new Journey page, where the big sentence and the route hold still while chapters scroll past and each stop lights up. Work leads with the proof cards. The menu is Work, Journey, Writing, About. A role becomes a proof card with `featured: true` and a `result` line in its experience file, so the showcase grows without code.

**A depth gauge is back, naming zones rather than years.** The 2026-11-05 entry replaced a depth gauge with a year marker, because years told the story better than metres. On the new home page the sections are ocean zones, so the gauge names the zone you are in; years stay on the chapters and the route. A small anchor rides on the gauge as a slider: drag it, or click the line, to move up and down the page. It is a proper slider for keyboards and screen readers too (focus it, then arrow keys, Page Up and Down, Home and End; it announces the zone), because a control only some people can use would fail the accessibility floor. It is hidden on phones, where a thumb already scrolls. The year marker is unused for now.

**The scenery was redrawn and given life, with no new dependencies.** The sea floor is now three layers, palest at the back (atmospheric perspective), with kelp, a sea fan, brain coral, a school of fish that swims across the way it faces (an early version drifted back and forth, so half the time it swam backwards) and the basketball half buried in rippled sand. The anchor swings as it falls and settles as it lands (a scroll-driven animation; browsers without it show it still), with bubbles rising from it. Light rays near the surface, a jellyfish in the dark middle and marine snow lower down fill the dive. At the sea floor an anglerfish's glowing lure hangs beside "Get in touch", the one light in the dark. All movement is transform or opacity, the cheapest things for a browser to draw, and all of it stops for visitors whose device asks for less motion.

**A pale sun in the home page's corner holds Sujith's photo, and its rays reach into the water.** The rays needed a source, so a quarter of a sun sits top right, and its rays cross the sky and carry on below the waves on exactly the same lines. They enter the water at the wave itself, cut to its curve, because starting them at the flat top of the water left a visible gap under the wave. Each fades out at its own depth within the sunlit zone, set per ray, so they do not all stop on one line. The ray positions live once, in `src/lib/sunrays.ts`; a small script in `DiveScenery.astro` works out each ray's path in the water from the real sizes of the sky and the sunlit zone, and redraws when the page resizes. Without JavaScript the rays stop at the waves. The sun is pale gold rather than orange, because the orange "Get in touch" button should stay the one standout on the first screen. The photo in it (his Warwick graduation, cropped to head and shoulders, with no location data in the file) links to About. About stays in the menu row, last, and sits on the sun: in the home page's sky header it takes a box as wide as the sun minus the page margin, so it always lands on the sun and the other links always stop short of it at every screen width. While the sun is on screen it turns deep amber, which stands apart from the sun and from the navy links without adding a second bright colour. The photo sits in the sun's top-right corner, to the right of About, and also links to About; on phones, where About fills the small sun's top edge, it drops just below the menu row. (Two earlier versions were tried: About in the normal menu over the sun, where other links slid onto the sun as the window resized, and About moved out of the menu into the sun, which Sujith did not want.)

**Inner pages: the headline is the main heading, back links say where they go, and About leads with experience.** On About, Work, Writing and Journey the big sentence is now the h1, the page's main heading, with the page name as a small label above it, because the sentence is what the page is about (this replaces the 2026-11-11 arrangement, which kept the small label as the h1). "Back to the dive" became "Back to home", since a visitor arriving from a link does not know what the dive is; chapters link back to the Journey page, and projects and posts to Work and Writing. About now runs: the writing beside Sujith's photo and languages, then what he has done, then what he does off the clock, so a recruiter reaches the experience before the video games.

**Search engines and link previews get the full picture, with no new dependency.** A sitemap (`src/pages/sitemap.xml.js`, hand-written like the RSS feed, reading the same content as the pages) and a `robots.txt` let search engines find every page. Link previews now carry the site name, title and description for every platform, and posts are marked as articles with their date. The preview picture, drawn by `scripts/make-images.mjs`, now matches the new first screen: the pale sun with Sujith's photo, its rays, the boat and the waves, because a face makes a shared link far more likely to be noticed. The home page also carries structured data (schema.org, a Person: name, photo, university, languages, LinkedIn and GitHub), every fact read from the content files, so a search for his name can show them. Analytics and an email link were left out for now; each needs Sujith's say-so.

**The final checks changed three looks to keep contrast at 4.5:1.** Measuring every text colour against its background found small text below the accessibility floor in three places. The rays in the water are now much fainter (they lifted the light water behind text too much); the proof cards are panels of deeper water rather than lighter, which also makes them stand out more; and places not yet reached on the Journey page's route keep full-strength names and show only an empty dot, instead of fading. The duplicate photo link in the sun is skipped by keyboards and screen readers, who meet About in the menu just before it.

**Both headers on the home page share one layout.** The links sat in different places above and below the waves, because only the sky's copy made room for the sun; both copies now use the same layout, and only the sky's turns About amber. The solid water-coloured bar behind the underwater header now fills in only a wave's height below the top of the water, so the sun's rays entering the water are no longer cut off by it; just under the waves there is no text for the bar to hide. (A frosted-glass header was tried first and rejected by Sujith.)

**Roles are ordered by when they were finished, and the degree card shows his grade.** In his hand test Sujith made his Warwick degree a proof card, and moved its start date to put it first, which showed the README never said how cards are ordered. He wants things ordered by completion, since a role counts once it is done, so experience files take an optional `finished` date that sets the order on About and in the cards, falling back to the start `date` for anything still going. Finish dates were filled in for the five cards from their own "when" text. The degree card's result is his 2:1, which reverses the earlier choice to leave grades off the site; he confirmed it on 2026-11-16.

**Under water, the mouse moves through water.** In Chrome and Edge the cursor leaves a wake below the waterline: a small rimless patch of rippled water just behind it, stretched along its direction and stronger the faster it moves, so the cursor feels like an object dragged through water (an SVG displacement filter applied with backdrop-filter). A first version, a 120px lens with an outline, felt like a bubble rather than a wake. It stays small because the cost grows with the area: measured while moving, frames stayed at about 6ms with none over 33ms. Safari and Firefox cannot filter what is behind an element, so there the cursor leaves a short trail of rising bubbles. It is mouse only, off with reduced motion, fades when the mouse stops, and never blocks clicks. A full-page distortion was ruled out as too heavy for ordinary laptops. Alongside it, the header bar now lets clicks through (only its links catch them) and the photo in the sun sits under the menu, because in Firefox the photo had covered About.

**Each section's page opens in the water of its home page zone.** The 2026-11-05 rule (each inner page opens at its dive depth) still holds, but the home page's order changed, so the depths moved with it: Work opens in sunlit water (shallow to mid), Journey in twilight water (mid to deep) and Writing in midnight water (deep to the floor). The gradients are named after the zones in `tokens.css`. The chapter pages moved with Journey: together they now span the twilight zone, from mid water at Malmö to deep water at Now, each page continuing exactly where the previous one ends, instead of the whole dive from the surface to the sea floor.

**Home is the boat and name in the menu, and only pages inside a section get a back button.** The "Back to home" links at the top and bottom of every inner page repeated what the name in the menu already does, as it does on almost every site. They are gone, along with the trick that returned you to your spot on the home page (the browser's back button still does that). The name now carries the little boat from the tab icon, which marks it as the logo, and underlines on hover; on phones the boat alone is the home link, so four links still fit. Chapters, projects and posts get one pill-shaped back button at the top, such as "← Journey", still a link underneath because it goes to another page. The footer keeps "Back to the top". This replaces the 2026-11-16 entry that renamed the links "Back to home".

**The test address is turned off, and www sends visitors to sujithbandaru.com.** Two copies of the site at two addresses split search results and link previews, so the site now lives at one address. The test address (personal-site.bsujith-pro.workers.dev) is off through `"workers_dev": false` in `wrangler.jsonc` rather than the Cloudflare dashboard, because each deploy otherwise switches it back on. It is off rather than redirected, because a redirect would need Worker code, and the site deliberately has none. Branch preview links are a separate setting and keep working. www and the switch from plain http to https live in the Cloudflare dashboard, not the repo: a proxied www record, the "Redirect from WWW to root" rule and "Always Use HTTPS".

## 2026-11-22: motion and a design brief

**Design work has a yardstick: curious, grounded, promising, with warmth.** Changes borrowed one at a time from other sites drift into a collection of nice ideas, so each design choice is now judged against these four words and the two readers (a recruiter skimming, and friends and strangers who wander). The brief and the audit made against it are in Sujith's vault (Website/Design brief), because they are working notes; lasting choices still come here.

**Orange means "act here" or "you are here", and nothing else.** This sharpens the 2026-11-16 accent entry. The site already follows the "two soft colours, one loud" principle (sky and deep water, then buoy orange), and the loud colour only works while it is rare, so this one test decides any new use of orange.

**Things move with the scroll, gently, in plain CSS.** On the Journey page each chapter drifts up and comes into focus as it reaches you, and in chapters and posts headings settle into place, number first, then heading, then line. Both are scroll-driven animations (`animation-timeline: view()`), so they move only as fast as the reader scrolls and need no JavaScript or library. Browsers without the feature, and visitors who ask for less motion, see everything in place. A version that made the home page's jellyfish and snow move at different speeds while scrolling was tried and dropped: it was too subtle to notice, and motion nobody notices is only code to maintain. The rays were left alone, because they are drawn on exact lines from the sun and only show on the first screen or so.

**Marine snow is separate specks, placed at random when the site is built.** It was two tiled patterns sliding down together, which looked evenly spaced and mechanical. Now 120 specks each get a random place, size, brightness, fall speed and sway, with bigger clumps sinking faster, and CSS animates each one. Randomness at build time gives most of the life of a live particle animation without running JavaScript in the visitor's browser. The numbers to tune sit at the top of `src/components/DiveScenery.astro`.

**Short pages fill the screen with water, and the footer gap is smaller.** Writing, with one post, was shorter than the screen, so a strip of bare page showed under the footer. Pages that open under water now stretch to at least the screen's height, with the spare space above the footer (the usual "sticky footer" pattern, rather than pinning the footer, which would cover text on long pages). The space under the footer is halved, to match the space above it.

## 2026-12-11: scenery on every page, easier reading, wide screens

**The deeper you go, the more the light comes from life itself.** The scenery used to stop at the home page. Now each inner page has a light touch for its depth: sun rays on Work and projects, a jellyfish beside the route on Journey, snow on Writing and behind post titles, and one slow cloud on About. Chapter pages go from sunlight at the first to glowing specks at the last, worked out from the chapter's position, so a new chapter needs no setup. On pages read top to bottom the scenery stays around the title, because movement beside paragraphs pulls the eye. Each creature is one component shared with the home page (`MarineSnow`, `Jellyfish`, `SunRays`, `Cloud`), so the snow's numbers now live in `MarineSnow.astro`.

**The home page shows three proof cards, and Work shows them all.** Showing the same full set twice gave no reason to open Work. Home also ends on the latest chapter, so a reader leaves on what is next.

**Text in the water has at least 7:1 contrast.** A friend found white on light blue tiring, and measuring showed the top of Home and Work at about 5:1. The shallow and mid water are darker, the text is a warm white, and headings are semi-bold and smaller so they lead without shouting. Under a sun ray the contrast dips to about 6.5:1. Cream on black was the suggestion, but it would have cost the sea.

**The menu changes colour along the curve of the waves.** This adds to the two headers of 2026-11-05. They meet at a straight line, which left navy text on the water wherever a wave rose above it, and the darker water made that worse. A third copy of the menu, for the eye only, is cut to the waves' outline.

**LinkedIn is a badge in the menu.** The menu already stays on screen, so this keeps contact in reach everywhere without a floating button, which would cover text on phones. It comes before the links because About has to be last to sit on the sun. To fit it, phone menu text is the small size.

**Past 1600px wide, the whole site grows with the screen.** On a large monitor the content stopped at laptop size and left half the screen empty. Almost every size is relative, so one setting, `--size-root`, scales them all together, up to 140%. Card rows may also spread wider (`--cards-length`). Paragraphs keep their line length, because lines that cross a whole monitor are tiring to read.

## 2026-12-17: night sky posts

**A post can opt into a night sky with `nightSky: true`.** Made for "I had never done this before", a post about early startup work told as eight questions. Each question lights a star, and at the end the stars turn out to be the site's boat, which is the post's own closing line: you see one star at a time, and the rest come together around it. The 2026-11-03 direction rejected starry decoration as gimmicky. This is a different case, because here the stars carry the post's structure and meaning rather than decorating the page, and it applies only to posts that opt in. Sujith chose it from the formats offered while the post was being written, and approved the draft and preview on 2026-12-17.

The stars are drawn at build time and a short script only switches them on, so without JavaScript the finished boat shows and the post reads normally. The build stops when such a post does not have exactly eight `##` headings, because the boat has eight stars and a missing one would only show as a broken drawing. The page is one flat shade of night (`--water-night`) rather than the midnight gradient, so the sky strip on a phone matches the page behind it.

## Open questions

**Domain.** “2026-11-03 - Registered sujithbandaru.com at Cloudflare, auto-renew on.”
2026-11-03 - Registered sujithbandaru.com at Cloudflare

