// The rules each file in src/content/ must follow. A file that breaks them fails
// the build with a message naming the file and field, so a mistake stops at the
// build instead of reaching the live site.
import { defineCollection, reference, type SchemaContext } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

// An image always comes with its description, because screen readers need one.
// Without this rule, a missing description would pass unnoticed.
const optionalImage = (image: SchemaContext['image']) =>
	// The caption is optional and shows under the image, for the story behind a photo.
	z.object({ src: image(), alt: z.string(), caption: z.string().optional() }).optional();

const posts = defineCollection({
	loader: glob({ base: './src/content/posts', pattern: '**/*.md' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			date: z.coerce.date({ error: 'Needs a date written like 2026-11-04' }),
			description: z.string(),
			image: optionalImage(image),
			// Sets the post beside a night sky whose stars light one per "##" heading and end
			// as the site's boat. Needs exactly eight headings. See src/components/NightSky.astro.
			nightSky: z.boolean().default(false),
			draft: z.boolean().default(false),
		}),
});

const projects = defineCollection({
	loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			summary: z.string(),
			date: z.coerce.date({ error: 'Needs a date written like 2026-11-04' }),
			featured: z.boolean().default(false),
			link: z.url().optional(),
			image: optionalImage(image),
			draft: z.boolean().default(false),
		}),
});

const journey = defineCollection({
	loader: glob({ base: './src/content/journey', pattern: '**/*.md' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			place: z.string(),
			// The one line shown for this chapter on the home page.
			line: z.string(),
			// Whole years rather than free text like "autumn 2019", because the timeline sorts on them.
			start: z.number().int(),
			// Left out for the current chapter.
			end: z.number().int().optional(),
			// Hides the years on the page, while "start" still sets the order. For a chapter
			// whose year would give away a birth date, or a placeholder with no real year yet.
			showYear: z.boolean().default(true),
			// Only a tiebreak for chapters starting in the same year, lower first. As the
			// main sort, adding a chapter would mean renumbering every chapter after it.
			priority: z.number().int().optional(),
			// Lays the writing out as numbered lessons. See src/components/LessonHeadings.astro.
			lessons: z.boolean().default(false),
			// For a chapter with lessons: one entry per lesson, in order, naming the file in
			// experience/ whose card shows under it, or "" for no card. A name that matches no
			// file fails the build.
			proof: z.array(z.union([z.literal(''), reference('experience')])).default([]),
			image: optionalImage(image),
			// A stretch of a YouTube video shown at the end of the chapter, such as a speech.
			// Times are written as on YouTube, "42:15". See src/components/VideoMoment.astro.
			video: z
				.object({
					youtube: z.string(),
					start: z.string().regex(/^\d+(:\d{2}){1,2}$/, 'Write the time like 42:15'),
					end: z.string().regex(/^\d+(:\d{2}){1,2}$/, 'Write the time like 49:06'),
					label: z.string(),
					quote: z.string().optional(),
					// A still from the video, shown behind the play button until someone presses it.
					poster: image().optional(),
				})
				.optional(),
			draft: z.boolean().default(false),
		}),
});

// A collection of one file, so the About text gets the same checks as everything else.
// The writing below the frontmatter is the first part of the page, who Sujith is. The
// lists here are fields rather than writing, because the page draws them as chips and bars.
const about = defineCollection({
	loader: glob({ base: './src/content', pattern: 'about.md' }),
	schema: z.object({
		title: z.string(),
		// The sentence under the title, and what link previews show.
		description: z.string(),
		languagesHeading: z.string(),
		// "score" is out of 5 and sets the length of the bar, because a word like
		// "Fluent" cannot be measured. "level" is the word shown beside it.
		languages: z.array(
			z.object({ name: z.string(), level: z.string(), score: z.number().int().min(1).max(5) }),
		),
		interestsHeading: z.string(),
		interests: z.array(z.string()),
		// An optional line under the interests.
		interestsNote: z.string().optional(),
		// The heading and paragraph that open the second part, what Sujith has done.
		doneHeading: z.string(),
		doneIntro: z.string(),
		// The last line of the page.
		closing: z.string(),
	}),
});

// The second part of About: one file per role, course or note, shown under the journey
// chapter it belongs to. Kept apart from the chapters so a new role is a new file, and
// a chapter's own page stays about the story rather than the CV.
const experience = defineCollection({
	loader: glob({ base: './src/content/experience', pattern: '**/*.md' }),
	schema: z.object({
		// The journey file this belongs under, by its file name without .md. A name that
		// matches no chapter fails the build, so a typo cannot hide an entry.
		chapter: reference('journey'),
		// Left out for a plain note, which shows just its writing.
		title: z.string().optional(),
		organisation: z.string().optional(),
		// The dates as shown, free text so "Summer 2025" works.
		when: z.string().optional(),
		// When it started. Left out for a note, which then comes after the dated entries.
		date: z.coerce.date({ error: 'Needs a date written like 2026-11-04' }).optional(),
		// When it was finished, which sets the order (most recently finished first) on About
		// and in the proof cards, because a role counts once it is done. Left out while it is
		// still going, and then the start date is used. Write "2025" or "2025-08" in quotes
		// if the exact day does not matter.
		finished: z.coerce.date({ error: 'Needs a date written like "2025-08" or "2025"' }).optional(),
		// Shows this role as a proof card on the home page and on Work. Keep it to the four
		// or so strongest, because a pitch with ten highlights has none.
		featured: z.boolean().default(false),
		// The one line on its proof card: the result, ideally with a number in it.
		result: z.string().optional(),
		draft: z.boolean().default(false),
	}),
});

// Words used across the site, kept out of the page code so changing them never means
// editing code. The parser lets site.json be one plain list of fields, without the
// extra wrapper Astro otherwise expects around each entry.
const site = defineCollection({
	loader: file('./src/content/site.json', {
		parser: (text) => ({ site: JSON.parse(text) }),
	}),
	schema: z.object({
		name: z.string(),
		// The first screen: one plain sentence about Sujith, the two buttons, and a few
		// headline facts, so someone with half a minute knows who he is and how to reach him.
		heroLine: z.string(),
		contactLabel: z.string(),
		// Describes the photo in the sun for people who cannot see it. The photo itself is
		// src/assets/portrait.webp.
		portraitAlt: z.string(),
		// Describes the link preview picture, public/preview.png.
		previewAlt: z.string(),
		diveLabel: z.string(),
		glanceHeading: z.string(),
		glance: z.array(z.object({ text: z.string(), href: z.string().optional() })).max(4),
		// The home page is a dive through the ocean's real zones, one part of the site in
		// each. The zone names are the small labels above each section.
		surfaceZone: z.string(),
		workZone: z.string(),
		journeyZone: z.string(),
		writingZone: z.string(),
		floorZone: z.string(),
		proofHeading: z.string(),
		journeyHeading: z.string(),
		journeyLink: z.string(),
		journeyTitle: z.string(),
		projectsHeading: z.string(),
		firstLine: z.string(),
		description: z.string(),
		pinnedSentence: z.string(),
		workHeading: z.string(),
		writingHeading: z.string(),
		floorHeading: z.string(),
		floorLine: z.string(),
		markerStart: z.string(),
		chapterLink: z.string(),
		backUp: z.string(),
		skipLink: z.string(),
		nav: z.array(z.object({ label: z.string(), href: z.string() })),
		workTitle: z.string(),
		workIntro: z.string(),
		allWork: z.string(),
		projectLink: z.string(),
		writingTitle: z.string(),
		writingIntro: z.string(),
		allWriting: z.string(),
		keepDiving: z.string(),
		journeyEnd: z.string(),
		backUpTo: z.string(),
		lostTitle: z.string(),
		lostLine: z.string(),
		lostLink: z.string(),
		// The toggle that opens a folded lesson, and the label on its card.
		storyLabel: z.string(),
		proofLabel: z.string(),
		// LinkedIn stays optional until Sujith gives the address, and its link is left out until then.
		linkedin: z.url().optional(),
		github: z.url(),
	}),
});

export const collections = { posts, projects, journey, about, experience, site };
