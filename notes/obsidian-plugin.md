# Obsidian plugin (strawman)

Status: proposal, nothing built. Estimate, plan, pitfalls and a spec a developer or an LLM can work from.

## What it is

Inside Obsidian, a note becomes a deck. You write in Obsidian's own editor; a Venge pane beside it shows the slides and updates as you type. A command presents the deck full screen.

The plugin is a **preview pane and a present command**, not a second editor. Obsidian already edits markdown, so `src/editor/` (slide boxes, toolbar, uploads) is not ported.

Not in this plan, because they weren't asked for: export (static site, single HTML, PDF), speaker view, a settings tab, the toolbar, the Pro plan. `vengeslides build` works on the same note from the CLI, Obsidian links included (see "Links").

## Estimate

One developer who knows this repo: **about 3 weeks of work (12–16 days)**, then Obsidian's community review, which is a queue of weeks and outside our control.

| Step | Days | Main risk |
|---|---|---|
| 0. Spike: deck in a sandboxed frame in an Obsidian pane | 1 | Decides the whole design (see "Spike") |
| 1. Core changes (front matter, events, shared splitter) | 1–2 | Front matter decision |
| 2. Core: Obsidian links in `build`, the editor and the dev server | 3–4 | Matching Obsidian's lookup; serving files outside the deck's folder |
| 3. Plugin build script and test vault | 1 | – |
| 4. Preview pane | 2–3 | Re-render speed, keeping the slide |
| 5. Plugin links: vault file list, CSV, theme paths | ½–1 | – |
| 6. Present command | 1 | Keyboard focus, Esc |
| 7. QA on the example decks, Windows, mobile | 2 | Paths on Windows, mobile fullscreen |
| 8. Release and submission | 1 | Review feedback |

An LLM can write most of steps 1–6. Steps 0 and 7 need someone clicking in Obsidian.

## How the other plugins do it

- **Advanced Slides** (also Reveal): runs a local web server inside Obsidian and points a frame at `localhost`. Gets isolation and "open in browser" for free; costs a port that can clash, and desktop only.
- **Marp Slides**: renders in a custom pane with Marp's own renderer; export goes through marp-cli.

Proposed here: **no server**. `renderDeck()` already makes the whole page as a string, and the browser editor already draws it into a frame without a server (`src/editor/editor.js`, `render()`). The plugin does the same.

## Architecture

```
Obsidian window
├── Markdown editor (Obsidian's)      ── editor-change ──┐
└── Venge pane (ItemView)                                 │ debounce 300 ms
    └── <iframe sandbox="allow-scripts" srcdoc=…>  ◄──────┘ renderDeck(deckConfig(text))
          Reveal + deck.js, loaded from the plugin folder
          ▲ postMessage {method:'slide', args:[h,v]}
          └─► postMessage {eventName:'ready' | 'slidechanged'}
```

1. Text comes from the open editor (`editor.getValue()`), not the file, so the preview shows unsaved typing. Obsidian saves on its own.
2. The plugin rewrites Obsidian links to relative paths with the core's `rewriteLinks()` (see "Links"), reads linked CSV files from the vault, then calls `deckConfig()` and `renderDeck(deck, {runtime, csv})`, and adds `<base href>` for the note's folder, as the editor does.
3. The page goes into a new hidden frame; when Reveal says `ready`, the frame jumps to the current slide and replaces the old one (no flash, same as the editor).
4. The plugin talks to Reveal only through Reveal's own postMessage API, which is built in (`postMessage: true` by default). No reaching into the frame.

### Why a sandboxed frame

A frame drawn with `document.write` (as the editor does) shares Obsidian's origin. Obsidian's window has Node, so a deck with a `<script>` in it — one someone shared with you — could read the vault or run programs. `sandbox="allow-scripts"` without `allow-same-origin` gives the frame its own origin and cuts that off. The cost: no `contentWindow.Reveal`, hence postMessage. Obsidian's own reading view strips scripts; we can't, because decks may use raw HTML.

### Runtime files

Obsidian installs a community plugin as exactly three files: `main.js`, `manifest.json`, `styles.css`. `deck.js` (1.1 MB), `deck.css`, themes, Chart.js (0.2 MB) and ECharts (1.1 MB) can't ship beside them.

So the build puts them inside `main.js` as strings (about 2.5 MB; Excalidraw's is larger), and on load the plugin writes them to its own folder, `<vault>/.obsidian/plugins/vengeslides/runtime/`, if the stored version differs. The frame loads them by URL from `app.vault.adapter.getResourcePath()`, so Chromium caches and compiles them once instead of parsing 1 MB of inline script on every keystroke.

No network use, so nothing to disclose.

## Changes to the core (`src/`)

Small, general, and each useful outside Obsidian too:

1. **Front matter from Obsidian.** Obsidian's Properties panel writes lists as indented blocks:
   ```yaml
   tags:
     - talk
   charts:
     - chartjs
   ```
   `deckConfig()` throws "nested or multi-line values are not supported", so **every note with tags fails today**.

   Decided 2026-11-20: read block lists, and ignore whatever is under keys we don't use.

   - **Block lists** (`key:` alone, then indented `- value` lines) read as a list, the same as `key: [a, b]`, for every key. So `charts` set in Obsidian's Properties panel works.
   - **Keys we don't use** (`tags`, `aliases`, `cssclasses`, `date-created`, another plugin's settings): anything indented under them is skipped, whatever it is, and never an error.
   - **Our keys** (`title`, `description`, `accent`, `theme`, `charts`, `page-numbering`): any other indented value (a nested map, a `|` block) is still an error naming the key and line, as now. A list where text is expected keeps its error (`Front matter title: expected text`).

   How: `parseYaml()` reads block lists and marks any other indented value as unsupported without throwing; `deckConfig()` throws only when it reads a key marked that way. `docs/reference.md`'s front matter section says lists can be written either way, in the same commit.
2. **Reveal events to the parent.** Set `postMessageEvents: true` in `src/deck-start.js`. Reveal only posts when it's inside a frame, so built decks are unchanged.
3. **One slide splitter.** `splitSlides()` and `indices()` live in `src/editor/editor.js`. Move them to `lib/slides.js` (no Node imports, like `lib/page.js`) so the editor and the plugin map a cursor line to the same `{h, v}`. Tests: same results as Reveal's split on every example deck.
4. **Obsidian links everywhere.** `lib/links.js` (no Node imports) rewrites `![[…]]` and by-name links to plain paths. `build`, the editor, the dev server and the plugin all use it, so a note looks the same in each. Spec under "Links".

`lib/` is already in `package.json` `files`, so the plugin repo gets both new files with no change there.

Then `npm run dist`, and `UPDATE=1 npm test` only if built output changes (it shouldn't, apart from the `postMessageEvents` line).

## The plugin

### Files

Decided: the plugin is its own repo, e.g. `vengeslides-obsidian`. It depends on a pinned version of this package and takes `dist/`, `lib/page.js` and `src/deck-config.js` from it, which `package.json` already publishes (`files`). This repo changes only for the core changes above.

```
vengeslides-obsidian/
  manifest.json    id, name, version, minAppVersion, isDesktopOnly (root: Obsidian reads it here)
  versions.json    plugin version → lowest Obsidian version
  package.json     depends on vengeslides at an exact version
  src/main.js      plugin code, plain CommonJS, requires 'obsidian'
  src/styles.css   the pane's own styles, all under .venge-
  scripts/build.js writes build/: main.js with page.js, links.js, slides.js,
                   deck-config.js and dist/ inlined, plus manifest.json and styles.css
```

`npm run build` there runs `scripts/build.js`. No bundler: it concatenates, like `lib/dist.js` here. Two small wrinkles:

- `lib/page.js` is an ES module; strip its `export` keywords and wrap it in a function.
- `src/deck-config.js` sets `globalThis.deckConfig`; run it with a local object as `globalThis` so it doesn't land on Obsidian's window.

Development: link the plugin repo's `build/` into a test vault's `.obsidian/plugins/vengeslides/`, and reload the plugin after each `npm run build`. To try an unreleased core change, point the dependency at this checkout (`npm link`) and run `npm run dist` here first.

Upgrading the core is a version bump in the plugin's `package.json`, a build, and a release. The plugin writes its runtime files again whenever the bundled version changes.

### Commands and UI

| Command | What it does |
|---|---|
| Open slide preview | Opens the Venge pane to the right of the current note. The pane follows whichever markdown note is active. |
| Present | Opens the current note's deck full screen at the current slide. |

Plus one ribbon icon that opens the preview. No default hotkeys (Obsidian's guidelines ask for none); users bind their own.

### Preview pane

- Re-render 300 ms after typing stops, the same delay as the editor.
- Keep the slide across re-renders: remember `{h, v}` from the last `slidechanged`, and send `slide(h, v)` on `ready`. (`hash: true` doesn't help inside a `srcdoc` frame.)
- If `deckConfig()` throws, keep the last good slides and show the message in one line at the pane's foot, as the editor does. Clear it on the next good render.
- When the active note isn't markdown, keep showing the last deck.
- Arrow keys work when the pane has focus (they go to Reveal inside the frame). Obsidian hotkeys don't fire while the frame has focus; clicking the editor gives them back.

### Present

Proposed for v1: put the preview frame full screen (`iframe.requestFullscreen()`, frame has `allow="fullscreen"`). Esc leaves full screen; the browser takes that key first, so Reveal's Esc overview isn't reachable while presenting — `O` still is. Later, if wanted: a pop-out window (`workspace.openPopoutLeaf()`) to drag to a projector, and Reveal's speaker view once it's vendored (it's in `TODO.md`).

### Links

Decided 2026-11-19: Obsidian's links work in the CLI too, not only in the plugin. One rewriter in the core (`lib/links.js`) serves both.

```
vault/
  .obsidian/
  Attachments/photo.png
  Talks/my-talk.md        ![[photo.png]]
```

`vengeslides build Talks/my-talk.md` finds `Attachments/photo.png`, and so does the plugin.

**The rewriter.** `rewriteLinks(markdown, notePath, files)` returns the markdown with plain relative paths. `files` is every file path under the root. The CLI lists the folder; the plugin passes `app.vault.getFiles()`. Same function and same list, so the preview and the build can't disagree. (Obsidian's own `getFirstLinkpathDest` isn't used, for that reason.)

| In the note | Becomes |
|---|---|
| `![[photo.png]]` | `![](../Attachments/photo.png)` |
| `![[photo.png\|A sunset]]` | `![A sunset](…)` |
| `![[photo.png\|300]]` | `![](…)`: a number after `\|` is Obsidian's size; layouts size pictures, so it's dropped |
| `![[Folder/photo.png]]` | path from the root, else from the note |
| `![](photo.png)` with no `photo.png` beside the note | found by name, like `![[photo.png]]` (Obsidian's "shortest path" links) |
| `![](assets/photo.png)` that exists | unchanged |
| `![](data.csv "bar")`, `theme: my.css` | same rules as images |
| `![[Other note]]` (a note, not a file) | unchanged |

**Finding a file by name**, as Obsidian does: the note's own folder first; then the one file with that name anywhere under the root. Two or more with that name: an error naming each (`photo.png matches Attachments/photo.png and Old/photo.png. Write the folder: ![[Attachments/photo.png]]`). None: the same "not found" warning `build` gives today.

**The root** is the nearest folder above the note that holds `.obsidian/`. With none, it's the deck's own folder, so plain folders work as now.

**Files outside the deck's folder.** Today `build` refuses them. New rule: anything inside the root is allowed; outside the root is still an error. In the built folder, a file outside the deck's folder keeps its path from the root (`build/my-talk/Attachments/photo.png`). Two files that would land on the same path: an error naming both.

**Where it applies:** `build`, the editor (`npm run venge`, `npm run edit`), the dev server and the plugin. The editor and dev server servers must serve files from the root, not only the deck's folder, and the editor needs the file list (one more address on its server). Not in a page that fetches `deck.md` at runtime (`data-deck`), which has no file list; there, `![[…]]` stays as text.

**In the plugin** the frame's `<base href>` is the note's folder, so the rewritten relative paths load through `app://`. CSV text is read with `vault.cachedRead()` and passed to `renderDeck` as `csv`, so the frame never fetches.

`[[note]]` links, `%%comments%%`, callouts and `==highlights==` are left as they are; `docs/reference.md` says so.

## Pitfalls

1. **Front matter fails on any tagged note** (above). The first thing users would hit; fixed by core change 1.
2. **Attachments live outside the deck's folder.** Obsidian's default puts pasted images in the vault root or an attachments folder. Handled by the shared rewriter and the new root rule (see "Links"); the risk left is a name lookup that differs from Obsidian's in some case we haven't seen. Test against a real vault.
3. **Resource URLs are Obsidian internals.** `getResourcePath()` returns `app://<id>/<absolute path>?<mtime>` on desktop and a `capacitor://` URL on mobile. `renderDeck` joins `runtime + 'deck.css'`, so strip the query from the folder URL. Check Windows paths (drive letters, backslashes) and folders with spaces.
4. **Sandboxed frame loading `app://` files.** Expected to work (plain `<script src>` and `<link>` don't need CORS), but unverified. If it fails, fall back to inline scripts and measure the per-keystroke cost.
5. **Re-render cost.** Each re-render starts Reveal, marked and highlight.js again, plus charts. Fine for 13 slides in the browser editor; unmeasured for glou-glou's 81 slides and 14 charts inside Obsidian.
6. **`---` means two things.** In Obsidian it's a horizontal rule; here it splits slides. Same as Advanced Slides. Any note can be previewed (decided), so a plain note shows as slides split at its rules; that's expected, not a bug.
7. **`--` under a line of text** is a heading in Obsidian's reading view (setext `##`). Only cosmetic, since our separators need blank lines around them.
8. **Mobile.** iPhone has no element fullscreen; iPad and Android do. Ship `isDesktopOnly: true` until it's tried, or test on all three.
9. **Plugin review rules.** No `innerHTML` (the editor uses it for icons; use `createEl` and `setIcon`), use `this.app` not the global `app`, register every listener with `registerEvent` / `registerDomEvent`, don't detach panes on unload, command ids without the plugin name, no default hotkeys, CSS scoped to our classes.
10. **Releases.** Community plugins are found by a GitHub repo whose root has `manifest.json`, with `main.js`, `manifest.json` and `styles.css` attached to a release tagged with the exact version. `versions.json` maps plugin versions to the lowest Obsidian version. A separate repo keeps `manifest.json` off this repo's root.
11. **Pro plan.** Obsidian allows paid plugins if the README says so. Any license check needs network (must be disclosed), and the code can't be obfuscated, so a check is easy to remove. Not designed here.

## Spike (day 1)

Build the thinnest pane by hand in a test vault and answer, in this order:

1. Does a `sandbox="allow-scripts"` `srcdoc` frame in an `ItemView` load `deck.js` and a vault image through `app://` URLs and a `<base>`?
2. Do Reveal's postMessage `ready` and `slidechanged` reach the pane, and does `slide(h, v)` move it?
3. Does `iframe.requestFullscreen()` cover the screen, and does Esc come back cleanly?
4. How long does a re-render of `examples/glou-glou` take?

If 1 fails, decide between inline scripts and a same-origin frame (and say what that costs) before going on.

## Tests

- Here, with `node --test`: cursor line → `{h, v}`, the front matter cases (a block list and `[a, b]` give the same `charts`; a note as Obsidian writes it, with `tags`, `aliases` and dates, parses; a nested map under `theme` fails), and the link rewriter (every row of the table, the two errors, no root). `build` on a fixture vault: an attachment outside the deck's folder is copied to its root path, one outside the root is refused.
- In the plugin repo, with `node --test`, no Obsidian needed: that `build/main.js` holds every runtime file and the pinned version.
- The plugin repo's README is its user docs (Obsidian shows it on the plugin page). `docs/reference.md` here gets one line pointing to it.
- By hand, in Obsidian on macOS and Windows: open every example deck, type, present, switch notes, rename an image, reload the plugin.

## Open questions

Each is the user's call. One at a time.

Decided 2026-11-19: the plugin lives in a separate repo (see "Files"). Obsidian's links work in the CLI too (see "Links"). Decided 2026-11-20: front matter reads block lists and ignores keys we don't use (see "Changes to the core"). Any note can be previewed; no front matter flag marks a deck.

5. **Preview follows the cursor.** Moving the cursor in the note moves the preview to that slide, as the browser editor does. Or the preview only follows its own arrow keys.
6. **Desktop only for v1.**
