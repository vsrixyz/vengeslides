# Log

What changed and why, one entry per working session, newest first. Open work is in `TODO.md`.

## 2026-12-07: installing on a site, in the README and reference (`main`)

- **New:** "Installing" in `docs/reference.md` and a short version in the README "Use it on a site". It isn't on npm, so one command installs the newest commit from GitHub by name; running it again updates, then the site is restarted or rebuilt so it copies the new `dist/`. Asked for after V's site kept serving an old runtime: its `package.json` pins a commit, so a plain `npm install` changed nothing.
- **Fixed in the reference:** it said `npm install -g vengeslides`, which can't work while the package isn't on npm. Now it says `npx vengeslides` once installed in a project.
- **Checked:** the command's lookup prints the newest commit (`abfc8ef`), and installing a named commit into a new project works. **Not checked:** running it again over an older install. In this sandbox, any npm install that had to swap one git version for another, or look up a branch, hung, even outside the sandbox over https. So following `main` with `npm update` (suggested to V earlier) is unconfirmed and not in the docs.
- **TODO (0.13 Docs):** the README's slide type list is out of date.

## 2026-12-07: M shows the markdown again in published decks (`main`)

- **Back:** in a published deck, M opens the current slide's markdown in a panel beside the slides, with the slide number and type; M or Hide closes it. It was removed on 19 Nov when the editor got its own markdown pane, and was missed on V's website. Rebuilt from the old `deck-source.js` and its CSS, starting closed.
- **Not in the editor:** the editor's preview marks its deck `data-editor`, so its own M (hiding the markdown pane) is the only one. Not printed.
- **Left out:** the old `source: true` option that started the panel open, and the dotted red line for hidden sections.
- **Docs:** the Presenting keys table, the page classes table and the file list in `docs/reference.md`.
- **Checked** in headless Chrome Dev on glou-glou (the extension wasn't connected): the panel is closed at first, M on slide 2 opens it with slide 2's markdown and the deck narrows beside it, and a second M closes it. In the editor, M hides the markdown pane and the preview has no panel. 20 of 20 tests pass. **Not checked:** on V's website, or at phone width.

## 2026-11-30: the test deck stays out of the library (`main`)

- **The library no longer lists this package's `test/` folder** (`lib/library.js`). The test deck showed up beside the examples, so it got edited in the editor by mistake, which broke the snapshot test. Only this package's own `test/` is skipped; a `test` folder in someone's own decks is still listed. Documented under "Working on this package" in `docs/reference.md`.
- **Checked:** the library from the repo folder lists the 7 example decks and no test deck. 20 of 20 tests pass. Not checked in the browser.
- **Undone, as asked:** the 29 Nov editor edits to `test/fixtures/deck.md`.
- **Committed:** the 29 Nov editor edit to glou-glou's third-level heading example.

## 2026-11-30: the servers restart when their code changes (`main`)

- **`npm run dev`, `npm run venge` and `npm run edit` restart by themselves** when their own code changes. Before, each server loaded its code once, so a change to `lib/` or the front matter reader did nothing until a manual restart, and nothing said so. They now use Node's built-in watch: `lib/`, `src/deck-config.js`, and `scripts/` or `bin/` (`package.json`). Pages don't reload by themselves after a restart; reload to see the change.
- **Checked** on a throwaway copy of the project. Without the fix, a change to `lib/page.js` didn't show until a restart. With it, the change showed on both servers without a manual restart, and a change to `src/deck-config.js` also restarted the server. 20 of 20 tests pass.
- **Left out of the commit:** editor edits to `examples/glou-glou/glou-glou.md` and `test/fixtures/deck.md` from 29 Nov. The test deck edit makes the snapshot test fail.

## 2026-11-29: the editor follows the file (`main`)

- **Changes made elsewhere now show up in the editor.** Before, the editor read the deck once. After a change in another editor, it showed old text, refused every save, and reloading lost the typing. Now it checks the file every second while its tab is showing and loads any change, keeping your slide and cursor (`src/editor/editor.js`).
- **The other change always wins.** If a save is refused because the file changed first, the editor loads the file and drops the typing that wasn't saved yet. We chose this over asking keep-mine-or-theirs, since the window is about 300 ms. The server's refusal message no longer says to reload.
- **Docs:** `docs/reference.md` (editor), `notes/editor-design.md` (when something goes wrong). The item is removed from `TODO.md`, and the table's next step for 0.3 is now search.
- **Checked in Chrome** on a three-slide test deck: a change on disk shows in the box and the preview with the cursor kept, normal typing saves and stays, typing right after an outside change is replaced by the file, a front matter change updates the Deck box and the theme, and there were no console errors. **Not checked:** a large deck (it reads the whole file every second), or two editor tabs on one deck.

## 2026-11-29: editor merged into `main` (`main`)

- **`editor` merged into `main`.** `main` had no commits of its own since the branches split, so `main` just moved forward to `c68b40c` and no merge commit was needed. Nothing was pushed.
- **Checked:** `npm test` passes on `editor` before the merge (20 of 20). The test servers need a local port, which the sandbox blocks, so the tests ran outside it.

## 2026-11-29: example deck edits from the editor (`editor`)

- **Committed edits made while trying the editor.** Glou-glou has a new title and subtitle, the `convex` transition and a two-column test slide, and no longer sets `arrows` or `theme`. Focus-mode has a speaker note, and content-framework loses an empty `theme:` line.
- **Added `examples/glou-glou/assets/2025-11-18-153612.png`.** No deck uses it yet.
- **Not checked:** these decks haven't been built or looked at in a browser, and the tests weren't run.

## 2026-11-20: three TODO items (`editor`)

- **Added to 0.3 Editor:** deleting uploaded images more easily, and browsing images already uploaded.
- **0.4 Slide types:** "Prose stretches to its content" already covered the prose request; added that a whole document as one slide is the aim.

## 2026-11-20: 0.5 Accessibility (`editor`)

- **New release 0.5 Accessibility** (Fri 11 Dec): decks meet WCAG 2.2 AA. After Slide types, which settles the markup; before Dark mode and Themes, which have to meet its contrast rules. Placeholder plan `notes/accessibility.md`; tasks: write the plan, audit a built deck (contrast, keyboard, screen reader, alt text, reduced motion, language, heading order).
- **Later releases moved a week:** Dark mode is 0.6, through Docs at 0.13; 1.0 Full release is due Fri 12 Feb. The placeholder plans carry the new numbers and dates.
- **Assumed:** level AA, the usual target.

## 2026-11-20: smaller PDFs: photos shrunk in the print view (`editor`)

- **Now:** before the print dialog, the editor's print view draws each photo larger than 2880×1620 onto a canvas at that size (JPEG quality 0.8; non-JPEG as PNG) and swaps it in. A copy that isn't smaller keeps the original; a photo on several slides shares one copy. Files on disk are untouched. The script moved to `src/editor/print.js`.
- **Why:** the content framework PDF was 31.5 MB, nearly all camera-size photos: too big to email, slow to preview. Shrinking at build time was the first choice, to keep originals, but Node needs an image library for it; the browser can already do it, so PDF only for now.
- **Size picked from measurements** on the 11 photos (30.4 MB): 3840 q0.85 → 19.6 MB, 2880 q0.8 → 10.7 MB, 1920 → 5.8 MB. 2880 stays sharp full screen on a laptop.
- **Checked:** tests; headless Chrome with an empty cache: PDF 12.1 MB (was 31.5), 35 pages, photos and tints in, slide 9 still fits, `print()` 1.3 s after opening.
- **Correction:** the earlier note that headless Chrome leaves out background photos was wrong; my test server ran in a copy of the deck with no `assets/`.
- **Not checked:** the real dialog with this change; how sharp the photos look on a 4K display.

## 2026-11-20: print fits slides at page size (`editor`)

- **Fixed:** in print view, the text fit on sections slides (`fitSlide` in `src/deck-chrome.js`) ran before Reveal moved the slides into their pages, so it measured them at the window's size. A wide window gave too little shrinking and the slide ran off the page (content framework slide 9 lost its last lines); a small window gave too much. Every slide is now fitted again on `pdf-ready`.
- **Export waits for slide backgrounds too:** the print dialog now also waits for `data-background-image` photos to decode, not just `<img>` pictures, so a cold cache doesn't print blank backgrounds.
- **Found by** reading the content framework PDF: 35 pages, right size, backgrounds, photos and fonts in; 31 MB because photos go in at camera size (now a line in `TODO.md`).
- **Checked:** tests; in Chrome at 1280×800 and 2560×1440 windows, slide 9 fits at 0.85 and no slide overflows when `print()` is called; headless Chrome at 1280, 1920 and 2560 gives the same fit.
- **Not checked:** the real dialog with a cold cache; headless Chrome's PDF leaves out the background photos even after waiting (the dialog in normal Chrome keeps them), not looked into.

## 2026-11-20: export opens the print dialog (`editor`)

- **Now:** the print view that export opens calls the print dialog by itself, once Reveal says the pages are laid out (`pdf-ready`) and fonts and pictures have loaded. Only the editor's `/_/deck` page with `&print-pdf` does this; a built deck's `?print-pdf` still just shows the pages.
- **Why:** opening the view and then pressing ⌘P was one step too many.
- **Checked:** tests, and in Chrome on the Substack deck with `print` swapped for a stub: it was called once, right after `pdf-ready`, with all 25 pages laid out.
- **Not checked:** the real dialog and the saved PDF; charts mid-animation when the dialog opens; the print tab stays open after the dialog closes.

## 2026-11-20: PDF from the editor (`editor`)

- **Now:** the editor's rail has an export tab. It saves, then opens the deck's print view in a new tab (`/_/deck?deck=…&print-pdf`, a new server address that draws the deck as its own page, like the preview); ⌘P → Save as PDF. Pulled forward from 0.11 Export because it was needed now.
- **Fixed for printing:** the deck was pinned to the window (`position: fixed`), so only one page printed; in print view it's now in the page's flow. Each slide measured a pixel over 1080 and got two pages; `pdfMaxPagesPerSlide: 1` and `pdfSeparateFragments: false` are now defaults. Built decks get both fixes too.
- **Why `editor.html?…?print-pdf` failed:** it's the editor, not a deck; the preview frame has no address of its own.
- **Checked:** tests (a new one for `/_/deck`), and in Chrome on the Substack deck: export opens a new tab with 25 pages, each 1079px (Reveal's page height), slides laid out right.
- **Not checked:** a PDF actually saved from Chrome's Print dialog; a deck with pictures or charts; browsers other than Chrome.

## 2026-11-20: `venge` command (`editor`)

- **Now:** `package.json` lists `venge` as a second name for `bin/vengeslides.js`, so after `npm link` here (or a global install once published) `venge` and `venge edit deck.md` run from any folder. Documented in `docs/reference.md`.
- **Why:** to open real decks, such as the Substack deck in the Obsidian vault, without typing the repo's path.
- **Not checked:** `npm link` itself (it changes the global npm folder, so it's yours to run), and whether another package someone has installed already uses the name `venge`.

## 2026-11-20: lessons doc deleted (`editor`)

- **Deleted `notes/slide-layout-lessons.md`:** what we took from it is in `TODO.md` (0.4, 0.5, 0.6, 0.10), and its citations there are gone. Its "later" items (per-font size correction, CJK fonts) are one line in 0.6 Themes. It's still in git history before this commit.

## 2026-11-20: read the slide layout lessons (`editor`)

- **Read together**, as advice rather than rules. What we took went into `TODO.md`: "Spacing that means what it says" (new, 0.4), notes on "One way to fit content" and "The eyebrow and the content" (0.4), "A better light/dark" (0.5), "Token rules for themes" (new, 0.6) and "PDF output" (0.10). The reading task is done; 0.4's next step is the eyebrow again.
- **`notes/slide-layout-lessons.md`** opens with "Our take": what we took, what we didn't and why, and what waits.

## 2026-11-20: Full release, the Obsidian plugin, and the layout lessons (`editor`)

- **1.0 is now Full release** (Fri 5 Feb): the package on npm, and vengeslides.com, where people download whatever there is (perhaps a desktop app, such as Electron). New tasks: launch the site, decide what people download. `notes/npm-release.md` is now `notes/release.md`.
- **0.11 Obsidian plugin** (Fri 22 Jan), with its existing plan `notes/obsidian-plugin.md`: after Export, because the plugin previews decks and needs slide types and themes settled; before Docs, so the docs cover it. Its plan estimates about 3 weeks, against a one-week slot. Docs moved to 0.12 (Fri 29 Jan).
- **`notes/slide-layout-lessons.md`, skimmed:** §1 (alignment) and §3.1–3.11 (spacing, fitting) belong to 0.4 Slide types, §2 (theming) to 0.5 Dark mode and 0.6 Themes, §3.12 (PDF) to 0.10 Export. Reading it together is now the first task and the next step of 0.4, replacing "Go through slide-layout-lessons.md"; 0.5 and 0.6 point to their sections.

## 2026-11-20: a plan for each release (`editor`)

- **Now:** every release in `TODO.md` links to its plan in `notes/`, in a Plan column and at the top of its section. 0.3 Editor has `editor-design.md` and 0.4 Slide types `grid-design.md`. The other eight are placeholders (`dark-mode`, `themes`, `venge-skin`, `library`, `prompt`, `export`, `docs`, `npm-release`): release, deadline, goal, and "not written yet". Each has a "Write the plan" task in its release.

## 2026-11-20: work streams become dated releases (`editor`)

- **Why:** "Where it stands" repeated what each section already says; what's useful at a glance is the order and the date.
- **Now:** `TODO.md` is ten releases, one a week, in order: 0.3 Editor (Fri 27 Nov), 0.4 Slide types, 0.5 Dark mode, 0.6 Themes, 0.7 Venge skin, 0.8 Library, 0.9 Prompt, 0.10 Export, 0.11 Docs, 1.0 On npm (Fri 29 Jan). The table shows goal, deadline and next step. Order: the editor is under way; slide types before dark mode and themes, which build on the base CSS; the skin before the library so it gets the new look; docs and npm last.
- **New:** 0.7 Venge skin (how Venge looks, apart from the decks), 0.8 Library (a redesign), 0.11 Docs. No tasks yet in any of them. Outputs is now 0.10 Export.

## 2026-11-20: work streams; the log moves to LOG.md (`editor`)

- **Why:** `TODO.md` was grouped by when things were found (Next, Layout QA, Later), and the log was two thirds of it, so the big pieces of work were hard to see.
- **Now:** `TODO.md` opens with a table of seven work streams (Release on npm, Editor, Slide types, Dark mode, Themes, Prompt, Outputs: goal, where it stands, next step), then one section each. Every open item moved under its stream; the Deck toolbar ticked off "the deck settings pane". New items: rewrite the README and clean the repo (from the release goal), one HTML file to click through (Outputs), two checks left from the Deck toolbar, and two proposed release steps (name check, `npm pack` as a stranger).
- **Log:** moved here from `TODO.md`, unchanged apart from heading levels. `CLAUDE.md` points to both.
- **From the old Prompt QA list, already fixed:** the prompt keeps `>` for words someone actually said or wrote (a finding had been written as a quote).

## 2026-11-20: tests get their own deck; slide toolbar under the slide (`editor`)

- **Why:** the snapshot and API tests built `examples/glou-glou`, so editing an example to try something out failed the tests with no bug.
- **Now:** they build `test/fixtures/deck.md`, a short deck written for them: one slide of each type, a vertical slide, a built-in theme, accent, Reveal options, copied and missing pictures, a CSV and a JSON chart, a background picture, `</script>` in code, notes. Its pictures are SVGs so every file is text. `examples/` is free to edit.
- **Slide toolbar:** sits right under the slide instead of at the bottom of the window; the two are centred together. M hides it with the markdown pane, closes an open Colour or Image panel, and lets the slide take the toolbar's space. Checked in Chrome both ways.
- **Housekeeping:** `CLAUDE.md` now asks for a status report at the start of each session and a log entry and clean tree at the end.
- **Committed:** `notes/obsidian-plugin.md`, the strawman for an Obsidian plugin. A separate project; nothing built.

## 2026-11-19: Deck toolbar (`editor`)

- **Why:** the Deck box only showed what a deck already set, so nobody could see what else there was.
- **Now:** the Deck box's header is a row of buttons: Theme, Accent, Transition (style and speed), Advance, Numbers, Arrows, Progress, Loop, Scroll. Picked from Reveal's ~80 options; the rest are plumbing or fixed by our design (1920×1080 frame, `center`, hash URLs, input).
- **New front matter:** `transition`, `transition-speed`, `arrows`, `progress-bar`, `loop`, `auto-advance` (seconds), `scroll`. `deckConfig()` turns them, with `page-numbering`, into Reveal options (`deck.reveal`, only what differs from our defaults), carried on `.reveal` as `data-reveal`. `data-page-numbering` is gone. Reveal's arrow tutorial (a bouncing hint) is off.
- **Scroll view:** Reveal only builds it at start-up, before `deck-chrome.js` has built the slides, so backgrounds went missing. It now goes on afterwards through Reveal's own narrow-screen switch (`scrollActivationWidth: Infinity`).
- **Editor preview** never auto-advances, since that would move the cursor while you type.
- **Checked in Chrome** on a copy of content-framework: every button writes and removes its line, the file on disk, the preview's Reveal config, theme and accent; scroll view renders and follows the boxes. Not checked: a built deck with `scroll: true` outside the editor, print/PDF with scroll, arrows and progress bar colours on every theme.

## 2026-11-19: fitted numbers overflowing their boxes (`editor`, `8ec9793`)

- **Why:** after any re-render in the editor (Spectrum, Cards, a colour, typing), `r-fit-text` in a section grew to 864px and ran off the slide. Not caused by `spectrum`. Reveal resizes `r-fit-text` by width only, on every sync and slide load, and that ran after our height-aware size; mid-load it measured nothing and hit its cap (0.8 × slide height).
- **Now:** Reveal's resize fires a `fit` event; `deck-chrome.js` sizes the text to its box again on each one.
- **Checked in Chrome** on `substack-landscape` slide 4: right size on load, after `Reveal.sync()`, and after toggling Spectrum. Not checked: exported decks and print.

## 2026-11-19: tint has its own colour (`editor`)

- **Why:** the `tint` class blended the photo into the slide's background colour, so with the default background it did nothing, and the toolbar's Colour and Tint fought over one colour.
- **Now:** `data-tint="theme-2"` (or any colour) tints the background photo by itself; `data-background-color` stays the background. The `tint` class is gone. `content-framework`'s 12 tinted slides moved to `data-tint` with their old colour. In the editor, Tint opens the swatches; 0 takes it off. Removing the image removes the tint.

## 2026-11-19: toolbar (`editor`)

- **Built:** the toolbar under the preview, as decided below; icon over a word on each button. Colour and Image open a small panel above the button. Removing an image also removes tint.
- **Upload:** `POST /_/asset?deck=…&name=…` saves a picture or video into `assets/` beside the deck. A different file with the same name gets `-2`; the same file again is reused. Tested.
- **Pane header:** stays at the top as the slides scroll, with Top. Search is for later.
- **Checked in Chrome** on a copy of glou-glou: ↓ between boxes, the colour panel, and Cards and Spectrum appearing on a sections slide and redrawing it. Not checked: image upload, tint.

## 2026-11-19: toolbar decisions, `spectrum` (`editor`)

- **Renamed:** the `colors` slide class is now `spectrum` (each section filled with the next theme colour). Code, docs, the longform prompt and glou-glou.
- **Toolbar, decided:** layout (auto by default, split or prose); background colour (Default is the theme's own background, then the theme colours); background image (none by default, a URL or an upload into `assets/`). Controls appear only when they apply: tint only once there's an image (it does nothing without one), and Cards and Spectrum only on a slide with sections, as two on/off toggles, since both can be on at once (glou-glou has two such slides).

## 2026-11-19: editor layout (`editor`)

- **Slide strip removed:** its thumbnails were unstyled (Reveal draws backgrounds on a layer outside the slide, so a copied slide lost them). ← → and Esc already move through the deck, so the strip went rather than being fixed. Outside the text, those keys now reach the preview.
- **Markdown on the right,** preview on the left, to try it.
- **Decided, not built:** slide options move to a toolbar under the preview; the markdown keeps showing every line, `.slide:` comment included. The toolbar won't offer `dark`/`light` (to be rethought as one toggle for the theme's dark version) or motion. A background image can be a URL or an upload into `assets/`.
- **`big`:** removed in `31fbdaf`; dropped a leftover from `content-framework`.
- **Old markdown panel removed:** `src/deck-source.js`, its CSS, the `source` front matter option and its classes. M now belongs to the editor, where it slides the markdown pane out and back. The dotted red line for sections past ten went with the panel. `deckSlideType()` (the editor's slide label) moved to `deck-chrome.js`.
- **One box per slide:** each slide is its own text field, so the cursor can't land between slides, and changing slide jumps straight to its box (no glide). Typing a `---` line splits a box. Each box has delete and a + to add a slide after it; delete has no undo. Scrolling the pane no longer changes slide. The "Slide n of N" count moved to the bar above the preview.
- **Bug fixed:** removing the panel's CSS also removed the rule that sized `.reveal` to the window, so every deck drew at zero height. `deck-page.css` sizes it again. The snapshot test didn't catch it (it checks HTML only).
- **Front matter box:** the front matter folds open above the slides in its own box and is joined back on save, `---` lines unchanged (checked on LF, CRLF, empty and front-matter-only files).

## 2026-11-19: substack-landscape edits (`editor`, `df79bc4`)

- **By hand, not by the prompt:** the Free / Paid slide now has a `#` headline ("Gating content") and is no longer a split; "Six topics" is a `cards` list with all six topics; the "opportunity" slides were reworded. The prompt itself is unchanged, so the Prompt QA items stay open. The "Six topics" note still starts with a stub ("Sixth topic: st").

## 2026-11-19: cards from a list (`editor`)

- **`cards` on a list:** a `cards` slide with no repeated headings had nothing to turn into cards, so a plain bulleted list stayed a list. Now a list that ends the slide becomes the clusters, one card per item, with anything above it as the title. A `.element` comment on an item (a fill, `card`, `fragment`) goes to its card. Two ways to write clusters is on purpose: a simple list should be enough.
- **Not extended:** `colors` still needs headings. Checked in the browser by V, not by Claude.
- **Long lone `#`:** a slide with only headings put its `#` at title size, however long. An 82-character sentence ran six lines at 200px, and the tight title leading made the lines collide. Now title size is only for a `#` of 30 characters or fewer; longer ones keep the headline size and leading. Chose length over measuring lines: predictable, and print matches the screen. The cutoff is a guess; `#` of 25–30 characters still get title size.

## 2026-11-19: slide strip, longform prompt, two example decks (`editor`, `8caeb6f`)

- **Slide strip:** the editor has a horizontal strip of slides (`src/editor/`).
- **Longform prompt:** `docs/longform-prompt.md`, first tested on `examples/substack-landscape/`; see Prompt QA.
- **New deck:** `examples/3c-motion/`, "The three sees of design": slides written as positioned HTML with its own `3c.css` theme and GIF backgrounds. Not checked by Claude.
- **TODO:** the grid-v1 QA list became Layout QA, and the long-form prompt idea became the Prompt QA section.

## 2026-11-17: content framework example (`main`, `8a3e5d6`, `a699bfb`)

- **New deck:** `examples/content-framework/content-framework.md`, the Inter core messaging framework (v2), copied unchanged from `inter.md`.
- **Images:** the original image names weren't available, so each image slide got a random photo from the ones added to `inter-content/assets` (copied over; the originals stay). There were 10 photos for 11 slides, so `pexels-ktccphotography` is used twice. The deck builds with no missing-file warnings. Not looked at in the editor.

## 2026-11-17: naming the concepts (`main`, `8a3e5d6`)

Went through every concept in the docs and the code looking for collisions and fuzzy names, then settled a vocabulary and built the parts that needed code.

- **Vocabulary:** slide, **cluster**, element are the three sizes a class can target. A cluster is a heading and what's under it, or images written together; the code keeps "cell" internally. An element is one paragraph, heading, image or list item ("block" is dropped). **Image** means anything not text. **Title** is only the deck's title. Slide types are **layouts**; "grid" is the logic that picks one and writers never see it. "Box", "column" and "picture" are gone.
- **`.cluster`:** the `.cell` comment is renamed, in the code and the example decks.
- **Fragments:** on a heading, `fragment` brings in only the heading. On a `.cluster` comment it brings in the whole cluster.
- **Label:** new `label` element class. `####` still makes a label too.
- **Eyebrow:** only a line you mark `eyebrow`. The front matter `eyebrow` and `hide-eyebrow` are removed.
- **Card and fill:** separate. A card is an outline with padding and rounded corners (`card`, or `cards` on a slide for every cluster). A fill is `data-background-color`, always with padding (`colors` on a slide fills every cluster). Both work on a cluster or one element. `cards` no longer fills, so those decks look lighter.
- **Docs:** `docs/slide-types.md` is now `docs/concepts.md`, a glossary for writers. `docs/reference.md` matches.
- **Headline quotes** (`ed7dbb3`): larger, and in the display weight, leading and tracking.
- **Decided, not built:** the four new items under Later (light/dark, prose that grows, the M panel matching the editor, layout name clashes). Modifiers and accent keep their names for now.

## 2026-11-17: renamed to vengeslides (`main`, `8d0fde1`)

- **Why:** the docs mixed `npx venge-fyi` and `npm run venge`. `venge` is taken on npm by someone else's package, so `npx venge` would run their code. `vengeslides` was free (checked, not reserved; `venge-fyi` was never published).
- **Package and command:** both are `vengeslides`, so `npx vengeslides`, `npx vengeslides edit talk.md`, `npx vengeslides build talk.md`. The CLI is `bin/vengeslides.js`. The `npm run venge`, `edit` and `build` scripts in this repo keep their names.
- **Repo:** GitHub is `vsrixyz/vengeslides` (the old address forwards), the folder is `~/dev/vengeslides`. The `grid-design` worktree was left with the old name. `~/dev/venge-fyi-editor` is an empty leftover holding only `.claude/`.
- **Docs:** `docs/reference.md`, `notes/editor-design.md`, tests and code comments use the new name.

## 2026-11-17: editor merged, extra folder removed (`main`, `8d76093`, `a8cee96`)

- **Merged:** the `editor` branch went into `main`, then `new-slide-model` was merged on top (`8d76093`). `~/dev/venge-fyi` went back to being on `main`.
- **Cleaned up:** `~/dev/venge-fyi-editor` was only ever meant to be temporary, so it and the `editor` branch were deleted. Its uncommitted `inter-content` deck moved into `examples/`. Its `package-lock.json` and its test edits to glou-glou were dropped.
- **Pushed:** `main` went to GitHub with the `inter-content` deck and the `CLAUDE.md` edits (`a8cee96`). The push was 35–40 MiB at about 100 KiB/s, so it took about 6 minutes. Most of the size is the `focus-mode` images (about 8 MB; `fork-in-the-road.gif` alone is 4.2 MB) and `dist/deck.js` (1.1 MB), which was committed five times.

## 2026-11-17: editor library (`main`, `a97ebce`)

Built in a second session started from the editor work, and merged into `main` the same morning.

- **Start it:** `npm run venge` in this repo, or `npx vengeslides` with no file in any folder. Opens a library at http://localhost:8090.
- **Library:** a card for every `.md` that starts with front matter under the folder it runs in (skipping `node_modules`, `build`, dot-folders). Same cards as the `npm run dev` gallery, now shared in `lib/library.js`.
- **Editor:** the deck is chosen by the address (`?deck=examples/glou-glou/glou-glou.md`). A left rail with `<` goes back to the library, saving first. `vengeslides edit <file>` still opens one deck straight away; the file must be under the folder you run it in.
- **Server:** serves the whole library folder, refuses anything outside it, and only reads or saves `.md` files.
- **Decided:** `npm run dev` stays separate (working on the package itself). The mock-up's `slide` and `theme` rail buttons are not built.

## 2026-11-16: editor, first version (`1063193` to `1785313`, merged into `main` 2026-11-17)

Built in a second folder, `~/dev/venge-fyi-editor` (a git worktree on the `editor` branch), so the work on `main` could go on alongside in another session. Started from the Figma mock-ups and `notes/editor-design.md`. The long-term goal is an editor that runs in the browser with no install, so the first steps were chosen to carry over to that.

- **Start it:** `npm run edit examples/glou-glou/glou-glou.md`, then open http://localhost:8090.
- **Text and preview:** markdown on the left, the deck on the right. The preview is drawn in the browser from the text, not by the server. That's the first step towards a version with no install. A redraw takes about 55 ms on a 22-slide deck.
- **Current slide in a box:** the slide you're on is framed at the top of the markdown with a "Slide n of N · type" header. The rest is dimmed. Clicking, scrolling or changing slide in the preview glides the right slide into the box.
- **Saving:** typing is saved to the file about 300 ms after you stop. If the file changed on disk, the editor won't overwrite it and says so.
- **Under the hood:** `renderDeck()` moved to `lib/page.js` so the browser can run it. Slide splitting is shared (`deckSlides()`), so the editor and the M panel agree. The current-slide box is drawn on a layer under a see-through text box, which is still the browser's own (no editor library). The server is `lib/edit.js`, and the content types are shared with `npm run dev` in `lib/types.js`.
- **Tests:** saving round-trips the file, a file changed on disk isn't overwritten, paths outside the folder are refused, and a missing deck gives a clear error.
- **Fixed along the way:** typing straight after a click stopped the glide halfway; the glide now finishes. The saving commit broke `npm run dev`: `contentType('.html')` reads `.html` as a hidden file with no extension, so pages were sent as unknown files. It was fixed with `contentType('page.html')`.
- **Open questions:** whether the preview changing as you scroll is distracting, since you might want to scroll without changing slide. The mock-up's slide strip, deck panel and slide-type buttons are not built.
