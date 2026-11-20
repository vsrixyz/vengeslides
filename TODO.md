# To do

Open work, as releases: one per week, in this order. What's done goes in `LOG.md`; design notes are in `notes/`.

| Release | Goal | Deadline | Plan | Next |
| --- | --- | --- | --- | --- |
| [0.3 Editor](#03-editor) | Writing a deck in the browser feels easy | Fri 27 Nov | [editor-design.md](notes/editor-design.md) | "Changed on disk" loses typing |
| [0.4 Slide types](#04-slide-types) | A few slide types, each one beautiful | Fri 4 Dec | [grid-design.md](notes/grid-design.md) | The eyebrow and the content |
| [0.5 Accessibility](#05-accessibility) | Decks meet WCAG 2.2 AA | Fri 11 Dec | [accessibility.md](notes/accessibility.md) (to write) | Write the plan |
| [0.6 Dark mode](#06-dark-mode) | Light and dark that really work | Fri 18 Dec | [dark-mode.md](notes/dark-mode.md) (to write) | Decide what light and dark mean |
| [0.7 Themes](#07-themes) | Real themes on a small, clean base | Fri 25 Dec | [themes.md](notes/themes.md) (to write) | Audit the base CSS and tokens |
| [0.8 Venge skin](#08-venge-skin) | Venge itself (editor, library, sidebar) has its own look, apart from the decks | Fri 1 Jan | [venge-skin.md](notes/venge-skin.md) (to write) | Write the plan |
| [0.9 Library](#09-library) | A redesigned library for finding and opening decks | Fri 8 Jan | [library.md](notes/library.md) (to write) | Write the plan |
| [0.10 Prompt](#010-prompt) | One short prompt turns any markdown into a deck | Fri 15 Jan | [prompt.md](notes/prompt.md) (to write) | Check slides 18–28 of substack-landscape |
| [0.11 Export](#011-export) | PDF, one HTML file, an easy click-through | Fri 22 Jan | [export.md](notes/export.md) (to write) | Check a printed PDF |
| [0.12 Obsidian plugin](#012-obsidian-plugin) | A note in Obsidian previews and presents as a deck | Fri 29 Jan | [obsidian-plugin.md](notes/obsidian-plugin.md) | Settle its open questions |
| [0.13 Docs](#013-docs) | Crafted documentation for people writing decks and themes | Fri 5 Feb | [docs.md](notes/docs.md) (to write) | Write the plan |
| [1.0 Full release](#10-full-release) | Venge is public: on npm, and at vengeslides.com to download | Fri 12 Feb | [release.md](notes/release.md) (to write) | Write the plan |

## 0.3 Editor

Plan: [`notes/editor-design.md`](notes/editor-design.md).

- [ ] **Finish the editor.** Built: `npm run venge` (library) and `npm run edit`, a box per slide, live preview, saved as you type, the slide toolbar and the Deck toolbar. Still to do: search in the markdown pane (a place for it in the pane's sticky header), the Add slide picker, then a version with no install.
- [ ] **"Changed on disk" loses the box's text.** The editor says to reload, but reloading replaces the box with the file, and there's no draft kept, so unsaved typing is gone. Proposed fix: the editor follows the file, loading changes from disk whenever the box has nothing unsaved. Add a way to collapse the editor: collapsed, it saves first and the disk wins; open, unsaved typing wins. Not decided: whether an open box with nothing unsaved still loads from disk (proposed: yes, or a keystroke saves stale text over the change).
- [ ] **A slide's layout label can say `grid`.** Seen on glou-glou slide 9 (a quote); expected `headline`. Not reproduced in Chrome later: no box said `grid`.
- [ ] **Bug: the servers don't pick up `lib/` changes.** `scripts/dev.js` rebuilds `dist/` when `src/` or `vendor/` changes, but `lib/render.js` and the front matter reader (`src/deck-config.js`) are loaded once at start. A new front matter option does nothing until `npm run dev` is restarted, and nothing says so. The editor's server (`npm run venge`) has the same problem with `lib/edit.js` and `lib/library.js`: a server started before the upload code refused uploads with a bare 403.
- [ ] **Make slide and cluster options easier to add.** They are HTML comments (`<!-- .slide: class="dark" -->`, `<!-- .cluster: class="stack" -->`), and one slip, such as a missing colon, quietly does nothing. How is not decided.
- [ ] **Some WYSIWYG editing.**
- [ ] **Uploaded images: easier to delete.**
- [ ] **Uploaded images: browse ones already uploaded,** to pick one again.

## 0.4 Slide types

Plan: [`notes/grid-design.md`](notes/grid-design.md).

What Venge can make, and making each type beautiful. Most items were found while checking the example decks.

- [ ] **Spacing that means what it says.** Trim text boxes to cap height and baseline (`text-box`, one CSS line in Chrome), so a gap is the visible gap in any font. Then space only between neighbours: a smaller gap within a run of paragraphs, a bigger one after a heading, each gap owned by one element.
- [ ] **The eyebrow and the content.** Above a left-aligned heading it now sits in the text. Everywhere else it is top centre, outside the layout, and content starts just under it, so pictures nearly touch it and `bleed` runs under it. Options: push the content down on slides with an eyebrow, or move it to a footer. Not rechecked since the eyebrow became a marked line. A fixed header, body and footer on every slide is a business-slide house style, not ours; solve it on these slides instead.
- [ ] **Sections: the title should sit higher.** The title and the sections are centred together, so with one row of cards the title floats in the middle of the slide. Wanted: the title near the top.
- [ ] **Heading sizes feel off; `#` should be bigger.** Outside headline slides, `#` is `--deck-text-heading` (56px), so a `#` title over sections looks no bigger than a prose heading. Check the whole heading scale across layouts.
- [ ] **Cards run almost to the slide edges?** About 40px from each side, where other layouts keep `--deck-inset-x` (128px). Found on the old `cards` layout; not rechecked on sections with `cards`.
- [ ] **Bug: on `split`, per-picture captions overflow.** Two pictures with their own captions in one half share its height without counting the captions, so the last caption runs off the bottom (`examples/focus-mode`, "Decisions, decisions").
- [ ] **Bug: `data-count` counts tiles, not pictures.** With one caption per picture, `deck-pictures` gets the number of tiles. The docs say it's the number of pictures. They differ when one captioned paragraph holds several pictures.
- [ ] **One way to fit content.** Today "too much on the slide" is handled six ways: the text shrink on sections, the picture cap on sections, the CSS height cap on picture groups, text that scales with cell width, the 9–10 "dense" step, and the `r-fit-text` box fit, each with its own numbers. Think through one fit step that every layout uses. Approach: one scale factor for text sizes and gaps together, the same for side-by-side cells, with a floor. Past the floor, the build command may warn; the slide never does.
- [ ] **Layout names clash.** The `image` layout clashes with "image" (anything not text), and the `sections` layout and `deck-section` clash with "cluster". Pick new names.
- [ ] **Prose stretches to its content.** Instead of scrolling inside the frame, a prose slide grows as tall as its text. Wanted: a whole document can be one slide.
- [ ] **Charts: replay the animation.** Charts animate once, the first time their slide comes into view (`src/deck-charts.js`). Replay it each time the slide is shown.
- [ ] **Charts: step through the data.** Reveal a chart one series or one bar per click, like fragments.

## 0.5 Accessibility

Plan: [`notes/accessibility.md`](notes/accessibility.md) (a placeholder).

The decks people present and share meet WCAG 2.2 level AA. After Slide types, which settles the markup; before Dark mode and Themes, which have to meet its contrast rules.

- [ ] **Write the plan.** `notes/accessibility.md` is a placeholder: goal, what's decided, what's left out, how it works.
- [ ] **Audit a built deck against WCAG 2.2 AA.** Glou-glou and the test deck, by hand and with an automated checker. At least: text contrast on every background and fill, keyboard navigation, what a screen reader announces per slide, alt text on pictures and charts, reduced motion for transitions and auto-advance, the page language, and heading order.

## 0.6 Dark mode

Plan: [`notes/dark-mode.md`](notes/dark-mode.md) (a placeholder).

- [ ] **Write the plan.** `notes/dark-mode.md` is a placeholder: goal, what's decided, what's left out, how it works.
- [ ] **A better light/dark.** `dark` mostly means "make the text light", and there's no real light mode. Rethink both names and what they do. Approach: pick light or dark text from what's behind it, and give image backgrounds a tone, instead of marking slides `dark` by hand.
- [ ] **`spectrum`: dark text on dark fills.** On glou-glou slide 55, the `theme-1` (blue) card keeps the dark body text, which is hard to read. Text keeps its colour on every fill for now.

## 0.7 Themes

Plan: [`notes/themes.md`](notes/themes.md) (a placeholder).

- [ ] **Write the plan.** `notes/themes.md` is a placeholder: goal, what's decided, what's left out, how it works.
- [ ] **Audit the base CSS and tokens for excess.** Do this before writing more themes.
- [ ] **Token rules for themes.** A theme stores only what differs from the base; a token is added only when a second theme needs a different value; an unknown token or a typo in a theme fails loudly.
- [ ] **Later: fonts.** A size correction per font (`size-adjust`), once themes use fonts of different widths; fallback fonts for other scripts, including CJK, once decks come in other languages.
- [ ] **Detailed theming.** Two themes so far: `dark` and `signal`.
- [ ] **Check Reveal's arrows and progress bar on each theme.** Turned on by `arrows` and `progress-bar`; only seen on content-framework.

## 0.8 Venge skin

Plan: [`notes/venge-skin.md`](notes/venge-skin.md) (a placeholder).

- [ ] **Write the plan.** `notes/venge-skin.md` is a placeholder: goal, what's decided, what's left out, how it works.

## 0.9 Library

Plan: [`notes/library.md`](notes/library.md) (a placeholder).

- [ ] **Write the plan.** `notes/library.md` is a placeholder: goal, what's decided, what's left out, how it works.

## 0.10 Prompt

Plan: [`notes/prompt.md`](notes/prompt.md) (a placeholder).

The longform prompt (`docs/longform-prompt.md`) is an output of this project, beside the editor and the built decks: someone pastes long writing into ChatGPT, Ollama or Claude and gets a deck that uses only our layouts and options. It should ask little of them: one short prompt, nothing to install. First test: `examples/substack-landscape/`, made from a brand-research write-up. Slides 1–17 were checked in a browser; 18–28 weren't.

- [ ] **Write the plan.** `notes/prompt.md` is a placeholder: goal, what's decided, what's left out, how it works.
- [ ] **Check slides 18–28 of `examples/substack-landscape/`** in Chrome Dev.
- [ ] **The headline count doesn't match the list.** "Six topics perform well" lists five; the sixth is only in the notes. The prompt's checklist doesn't catch it.
- [ ] **A slide with no headline.** The Free / Paid split states its point only in the notes.
- [ ] **A split with an empty half.** "The liver appears in no title in the scan" is a heading alone on the left; it should be the headline above both halves.
- [ ] **Extra front matter.** The model kept Obsidian's `date-created` and `date-modified`. Harmless, but the prompt says not to.
- [ ] **On `split`, `##` reads barely bigger than body text.** Fix the prompt (steer splits to `#`) or the heading scale; see "Heading sizes feel off" under 0.4 Slide types.
- [ ] **Test more sources and models.** One deck is not a test: try a short essay, a document with images, one with a table of numbers, and one in another language, on more than one model.

## 0.11 Export

Plan: [`notes/export.md`](notes/export.md) (a placeholder).

How a finished deck leaves the editor and reaches the people who'll see it.

- [ ] **Write the plan.** `notes/export.md` is a placeholder: goal, what's decided, what's left out, how it works.
- [x] **PDF from the browser.** The editor's export tab opens `?print-pdf` in a new tab, then the print dialog. One page per slide, fragments not split.
- [x] **Check a printed PDF.** The content framework deck (35 slides) printed with backgrounds, tinted photos, fonts embedded and text selectable. Charts not checked.
- [x] **PDFs are as big as the photos.** The print view now shrinks photos to 2880px (quality 0.8) before the dialog; the content framework PDF went from 31.5 MB to 12.1 MB. Files on disk are untouched.
- [ ] **Built decks still serve photos at full size.** `venge build` copies them as they are. Shrinking there needs an image library in Node (`sharp` or a WebAssembly codec); left until a photo-heavy deck goes on a website.
- [ ] **A PDF command.** `venge pdf talk.md`, if wanted. Chrome's `--print-to-pdf` flag prints before Reveal lays out the pages, so it has to drive Chrome and wait.
- [ ] **One HTML file.** A deck someone can open and click through without unpacking a folder. Today a build is a folder.
- [ ] **Whole-website output.** Decide if this is still wanted.
- [ ] **Add Reveal's speaker view.** `Note:` text is parsed but never shown. Vendor the notes plugin at Reveal 5.2.0, record its license, turn it on in `src/deck-start.js`, and document the `S` key in `docs/reference.md`.
- [ ] **Check `scroll: true` outside the editor.** In a built deck, and when printing.

## 0.12 Obsidian plugin

Plan: [`notes/obsidian-plugin.md`](notes/obsidian-plugin.md). A separate repo; a few changes land here in `src/`. The plan estimates about 3 weeks of work, then Obsidian's review queue, so one week covers a first part.

- [ ] **Settle the plan's open questions.** Whether the preview follows the cursor, and desktop only for v1.
- [ ] **The spike (day 1).** The four questions in the plan: the sandboxed frame loads `deck.js` and vault images, Reveal's messages reach the pane, full screen works, and how long a re-render takes.
- [ ] **Build it as the plan says.** Then Obsidian's community review.

## 0.13 Docs

Plan: [`notes/docs.md`](notes/docs.md) (a placeholder).

- [ ] **Write the plan.** `notes/docs.md` is a placeholder: goal, what's decided, what's left out, how it works.

## 1.0 Full release

Two parts: the package on npm, and vengeslides.com, where people download it. Done means a stranger can get Venge from either and make a deck by following its instructions alone.

Plan: [`notes/release.md`](notes/release.md) (a placeholder).

- [ ] **Write the plan.** `notes/release.md` is a placeholder: goal, what's decided, what's left out, how it works.
- [ ] **Launch vengeslides.com.** A site where people download whatever there is to download.
- [ ] **Decide what people download.** The npm package, a desktop app (maybe Electron), or both.
- [ ] **Rewrite the README.** Thin: what it is, install, one example, a link to `docs/reference.md`.
- [ ] **Clean the repo.** Check for secrets (in files and in git history) and remove files that aren't useful to someone using or working on the package.
- [ ] **Delete old branches.** `grid-v1` and `new-slide-model` are merged into `main`. The remote branches `package-setup`, `simplify-base-css`, `site-options` and `slide-review-fixes` are fully in `main` too. `claude/grid-design-2afdd8` has 14 commits that never reached `main` (design notes, plus prototypes: the stack arrangement, shapes for 5, 7 and past 9, the petrus deck); check them against `notes/grid-design.md` first.
- [ ] **Proposed: check the name.** Whether `vengeslides` is free on npm.
- [ ] **Proposed: try it as a stranger.** `npm pack`, install the file in an empty folder, and follow the README from there.
