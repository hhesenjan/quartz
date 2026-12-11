# Independent assessments · cycles 71–73

Each reviewer worked separately against the running builds: A (accepted cycle 70), B (cycle 71), C (cycles 71 + 72) and D (cycles 71–73). Every report has an initial review of cycles 71 and 72 and a cycle 73 reassessment. Working captures cited inside the reports were kept in a temporary folder and are not retained. The retained paired evidence is linked from [DESIGN_PROGRESS.md](../../DESIGN_PROGRESS.md#cycles-7173--review-fixes-and-callout-palette).

# Visual Design Review · Cycles 71 and 72

**Reviewer:** Visual Design Reviewer, independent of the implementer · 10 December 2026
**Builds:** A = cycle 70 baseline (http://127.0.0.1:8471) · B = cycle 71 (http://127.0.0.1:8472) · C = cycle 72, which is cycle 71 plus the palette (http://127.0.0.1:8473). I checked the compiled `index-*.css` of each build. B loses the single `word-break:break-all` and gains one `isolation:isolate`. C adds the callout hues.

**Tooling and limitations.** I used headless Brave (Chromium) through the supplied CDP driver on ports 9400–9409 at DPR 1, with reduced motion set to `no-preference`. **Firefox and WebKit are not installed, so I could not check other engines.** Line breaking, focus rendering and `color-mix` results are therefore Chromium-only. For whole-page pixel diffs I hid the graph canvas, because its force layout is random, and inspected the graph separately.

**Method (both cycles)**
- Reviewed all 24 cycle 71 pairs (`review-fixes`) and all 20 cycle 72 pairs (`callout-palette`).
- Captured 198 full pages: Home, `/blog/`, `/tags/azure` and the articles 0006, 0008, 0011, 0015, 0047, 0057, 0058 and SEH overflow. Each was taken at 390×844, 900×900 and 1440×900, in light and pure-black dark, for A, B and C. I then pixel-diffed A↔B and B↔C.
- Measured line layout with the DOM for every `p`/`li` containing inline code in all 84 articles. This covered A and B at 320, 390, 900 and 1440.
- Tested live states:
  - Diagram toolbar hit tests and the Expand viewer.
  - Keyboard focus on the Explorer toggle, folder link, file link and current file, and on Contents and Backlinks links.
  - Hover on Backlinks.
  - Search: the query "powershell version", the preview of a result containing two callouts, and Enter to open it.
  - The phone Explorer drawer.
  - SPA transitions: Home to a recent post by click at 900 and 1440, and a drawer tap at 390.
  - The Home graph and the global graph dialog at 1440.
  - Code blocks on 0008 and 0058.
  - The rail additionally at 1280×800 and 1920×1080.

---

## Cycle 71 · Fixes and right-rail consistency

### Changes inspected
1. `isolation: isolate` on `.markdown-rendered pre:has(> code.mermaid)`.
2. Removal of `word-break: break-all` from inline code in article `p`/`li`, keeping `overflow-wrap: anywhere`.
3. Explorer focus ring on the real focus targets (`.folder-icon`, `.folder-button`, `.nav-file-title`) and Contents links, with 4px corners on folder controls. Two offset rules were removed.
4. "Table of Contents" heading reduced from 18 to 16px (`--control-text-size`). Backlinks list shifted `-0.5rem` at desktop.

### Improvements (demonstrated)
- **Diagram controls no longer capture toolbar taps.** I aligned the first diagram's Copy button with the toolbar at 390px, in both themes, on 0008 and 0058. In A, `elementFromPoint` at the centres of Search, theme and Reader mode returned Expand, Expand and Copy. In B, each point returned its own toolbar control. The toolbar now paints over the diagram, as it already did over code figures. The Search box outline in B is that button's normal resting style; the same 1px border appears in A at the page top.
  - At 900 and 1440 the diagram blocks are pixel-identical between A and B.
  - The Expand viewer remains modal (top layer). It opens with focus on Close and returns focus to Expand on Escape. Its captures are pixel-identical A↔B at 390 and 1440 in both themes.
- **Identifiers and paths stay whole.** Mid-token splits such as `/etc/n|etplan`, `k|master`, `T|EB`, `t|rue`, `ScanOnlyIfIdleEnabl|ed` and `10-r|eceiver.conf` are gone.
  - Inline code spread over several line fragments, across 84 articles: 257→58 at 390, 271→74 at 320, 100→25 at 900 and 104→17 at 1440. Most of the remainder breaks at spaces inside multi-word commands, or is a hash longer than a line.
  - In A, 17–18 code runs overran the column edge by up to 2.6px at 900/1440. B has none at any width, and no page scrolls horizontally.
- **One focus ring for both navigation lists.** In B, the Explorer toggle, folder link, file link, current file and Contents link share one ring: 2px `--tertiary` (#904832 / #d9c3ad), −2px offset, 4px corners. This holds at 1440, at 900 and in the phone drawer.
  - In A, the toggle and folder link used the dark `--secondary` ring with square corners.
  - In A at desktop, the toggle ring was outset 3px. It was cut off at the sidebar edge and overlapped "Blog".
- **Rail typography matches the left rail.** "Table of Contents" is now SN Pro 16px/600, −0.015em, line-height 1.25, the same as "Explorer" and "Recent blog posts". At rest, Contents and Backlinks text both start at the heading edge: x = 1102.4 at 1440, also aligned at 1280 and 1920. Contents at 900 and 390 is the compact disclosure and is unchanged.
- **Scope is tight.** Home, Blog and `/tags/azure` are pixel-identical A↔B in all six viewport and theme combinations. Article differences are confined to paragraphs with inline code and to the desktop rail.

### Defects

| ID | Severity | Kind | Finding |
| --- | --- | --- | --- |
| D71-1 | **Material** | **Demonstrated** | Backlinks hover fill and keyboard focus ring are clipped on the left and end short on the right, at desktop widths in both themes. |
| D71-2 | Minor | Demonstrated, pre-existing (in A) | Backlinks interaction colours differ from Contents and Explorer. |
| P71-1 | — | Preference / observation | Phone paragraphs are a little more ragged. |
| P71-2 | — | Observation, pre-existing | Commands still break after a hyphen. |
| P71-3 | — | Preference, pre-existing | Small alignment differences elsewhere in the sidebars. |

**D71-1, reproduction and cause.**
- **Reproduce:** open B at `/blog/0015-enrolling-devices-into-intune`, at 1440×900, 1280×800 or 1920×1080, in light or dark. Hover the Backlinks entry, or Tab and focus it.
- **What happens:**
  - The panel fill and 2px ring are cut at x = 1102.4px, which is the heading's text edge.
  - The ring has no left side, and the text touches the cut edge of the fill.
  - The row ends at 1342.4px, which is 8px short of the Contents rows and the divider at 1350.4px.
  - In A the ring and fill are complete, with 8px padding.
- **Cause:** Quartz's `div:has(> .overflow) { overflow-y: hidden }` gives `.backlinks` a computed `overflow: auto hidden`, so the box clips at its own padding edge. Only the `ul` is shifted −0.5rem, and it is not widened. Contents avoids this because the whole `.toc` is hung, with its header padded back.
- **Why the evidence missed it:** the submitted `rail-*` pairs show only the resting state.
- **Smallest correction:** use either option.
  1. Hang the Backlinks container the way Contents is hung: a negative inline-start margin on `.backlinks`, matching start padding on its `h3`, and the divider kept at the text edge.
  2. Stop `.backlinks` clipping horizontally (`overflow-x: visible` with `overflow-y: clip`) and let the list extend 0.5rem left at full rail width.
- **Retest:** hover and focus in both themes at 1280, 1440 and 1920, and at a height of 32rem or less.

**D71-2.** Contents and Explorer focus use `--tertiary`. Backlinks focus uses the `--secondary` ring (#302d29 / #dedede) over a panel fill. Hover ink is also `--tertiary` for Contents but `--secondary` for Backlinks. This is unchanged from A and does not block this cycle. Now that the two lists align at rest, matching their states would complete the consistency.

**P71-1.** Lines get more ragged on phones. Lines filled under 70% (excluding last lines) go from 42 to 108 at 390, and from 67 to 161 at 320. Total lines rise by 2.3% (2277→2330) at 390 and by 2.4% at 320. At 900 and 1440 the change is +6 and +3 lines. Examples: "2. Accessing the" now precedes `_Exception_Registration_Record` on its own line, and "SHA-256:" now sits above the hash. I accept this trade for whole, copyable tokens.

**P71-2.** In both builds the browser still breaks after a hyphen inside commands, for example `-Online -` / `GroupTag` and `Get-` / `WindowsAutopilotInfo`. This is not a regression.

**P71-3.** "Recent blog posts" items, in the desktop rail and the drawer, are inset about 6px from their heading. The right-rail lists now align with theirs. The folder-link ring also sits about 3px from the "B" of "Blog", compared with about 8px for file rows. Both are unchanged from A.

### Typography
SN Pro, Source Serif 4 and TX-02 roles are unchanged. Rail headings now follow two consistent styles:
- 16px sentence case for "Explorer", "Recent blog posts" and "Table of Contents".
- The 14px uppercase eyebrow for "Graph View" and "Backlinks".

Inline TX-02 keeps the 14.5px token, and whole identifiers read better in serif prose. Hyphenation of the surrounding prose (`hyphens: auto`) partly absorbs the extra rag.

### Themes
Light and pure-black dark behave identically:
- Rings use #904832 on ivory and #d9c3ad on black.
- The diagram fix and the inline wrapping are theme-independent.
- D71-1 reproduces in both themes.

### Responsive behaviour
- **Phone (390):** the toolbar fix and the drawer rings are correct. Inline reflow has no overflow down to 320px.
- **Tablet (900):** Contents is the compact disclosure and is unchanged. Backlinks in the footer are not hung and are intact.
- **Desktop (≥1200):** the rail is aligned at rest but shows D71-1 on interaction.

### Maintainability
The focus rule now names the real focus targets and removes two dead offset rules. The separate `border-radius: 4px` for `.folder-button, .folder-icon` could fold into the existing hover/current rule, which already sets 4px for `.nav-file-title` and `.folder-container`. The Backlinks comment says the list is hung "as Contents does", but the code shifts the list rather than its container. That difference is the cause of D71-1.

### Decision: **REVISE**
Changes 1–3 and the heading size are demonstrated improvements. D71-1 is a material, demonstrated regression of hover and focus on a primary navigation list at the default desktop layout. Apply the smallest correction above, rebuild and retest hover and focus.

---

## Cycle 72 · Callout palette (style trial)

### Changes inspected
- New `--color` per type: note #6a9bcc, abstract #5e9cb6, info/todo #55a0a8, tip #788c5d, success #5d956d, question #bb9951, warning #cd854b, failure/danger/bug #c25e55, example #876ca5, quote `--secondary`.
- `--border` and `--bg` are derived with `color-mix` at 26.7% and 6.3%. These equal Quartz's `44`/`10` alpha strengths.

### Pages, states and viewports
- All published callouts: 0006 (two Notes, two Importants), 0011, 0021, 0047 (folded), 0057 (two "PowerShell Version"), and "Attacking Active Directory" (an Important beside headings and code). I covered 390, 900 and 1440 in both themes.
- The 13-type fixture pairs.
- The Search preview containing callouts, and the landing page after Enter.
- Callouts next to code headings.
- Pixel diffs for every surveyed page.

### Assessment against the brief
- **Scope.** B↔C pixel differences are confined to callout boxes on the four callout pages. Every other surveyed page, the Search overlay, the drawer and the transitions are identical, apart from graph randomness.
- **Harmony with ivory and black: yes.** The Material-style teal and blue are replaced by hues in the reference family. The hues fall within OKLCH L 0.58–0.70 and C 0.071–0.130; the reference blue is 0.674/0.090, green 0.612/0.071 and clay 0.672/0.131. Tints read as warm, quiet panels that sit with the rust/tan accent. The claim that the hues share the references' lightness and chroma holds within that band.
- **Published types remain distinguishable: yes, with reduced margin.** Computed values are below, with B → C.

| Measure | Light | Dark |
| --- | --- | --- |
| Tip ("Important") title ink, contrast on fill | #097263 5.24:1 → #4b563c **6.94:1** | #6ed7c9 11.60:1 → #b0bba1 **9.99:1** |
| Note title ink, contrast on fill | #2e5595 6.56:1 → #435e79 6.03:1 | #94bafb 10.16:1 → #a9c4de 10.97:1 |
| Tip fold arrow (80%), contrast on fill | 3.60:1 → 4.28:1 | 7.61:1 → 6.61:1 |
| Note–tip title separation (ΔEok×100) | 13.8 → 9.3 | 12.8 → 8.1 |
| Note–tip border separation (ΔEok×100) | 6.2 → 3.8 | 7.7 → 5.2 |
| Tip title chroma (OKLCH C) | 0.088 → 0.044 | 0.100 → 0.038 |
| Tip title distance from `--gray` metadata ink (ΔEok×100) | 8.9 → 5.7 | 12.4 → 5.2 |

- **Lowest values in C, all types:**
  - Title on fill: 5.72:1 in light (question) and 9.20:1 in dark (failure/example).
  - Fold arrow: 3.73:1 in light (question; B's lowest was 3.40:1) and 6.11:1 in dark.
  - Body text on any fill: at least 15.6:1.
- **Search match highlight over a callout title:** readable in both builds, about 5.7:1 light and 5.5:1 dark in C.

### Improvements
- Callouts now belong to the editorial palette instead of standing out as app UI.
- Light-mode titles are darker and more legible: tip 5.24 → 6.94:1, question 5.01 → 5.72:1.
- Each type's tint and border now derive from one value.
- Quote no longer inherits the note's blue tint.

### Defects

| ID | Severity | Kind | Finding |
| --- | --- | --- | --- |
| D72-1 | Minor | Demonstrated (computation; my baseline calculation reproduces the documented 3.61/7.60) | `DESIGN_SYSTEM.md` gives the fold-arrow contrast on the "PowerShell Version" callout as 3.61:1 light and 7.60:1 dark. With C these become about 4.28:1 and 6.61:1. The design system also has no callout palette entry. Update both on acceptance. |
| D72-2 | Minor | Demonstrated (fixture and computation); type unused on the site | Quote becomes the heaviest box, because `--secondary` is a text ink rather than a mid-lightness hue. In light mode its fill is ΔEok 3.85 from the page (others 1.87–2.54) and its border is 1.68:1 (others 1.25–1.39). In dark mode its border is 1.88:1 (others 1.29–1.46). A neutral at the hues' lightness would restore parity. |
| D72-3 | Minor | Demonstrated (computation; visible in the fixture); types unused on the site | Neighbouring families converge to near-threshold title separation (ΔEok×100, light/dark). Abstract/info: 4.47/3.99 → 1.76/1.57. Note/abstract: 6.16/6.29 → 2.30/2.05. Tip/success: 4.12/3.54 → 2.31/2.17. These types are then told apart mainly by icon and label. |
| P72-1 | — | Preference | Eight of the nine tip callouts are authored as "Important", for example "You must use PowerShell 7.6.X". With halved chroma their title reads close to the grey metadata ink, especially in dark mode, so "Important" carries less urgency. Either accept this as the quieter editorial choice or raise chroma for `tip` only. |
| O72-1 | — | Observation | The light tip fill is close to the `--panel` code surface (ΔEok 0.91, previously 1.79). No published callout contains code, and the border separates the surfaces, so nothing is wrong today. |

### Typography
This cycle has no type changes. Title weight, the 55% title mix and the serif body remain. Legibility of light-mode titles improves.

### Themes
- **Light:** a warm, low-chroma set that suits the ivory page.
- **Pure black:** fills stay near-black and the borders carry the shape. Titles become pastels that read calmly but with less hue signal (P72-1).

### Responsive behaviour
Colour only. At 390, 900 and 1440 nothing reflows: the B↔C diffs leave every page height unchanged. The folded callout (0047) shows the same geometry at every width.

### Maintainability
- The palette block is compact and well commented. It removes three literals per type and keeps Quartz's icon mapping.
- It relies on `color-mix`, which the stylesheet already uses elsewhere.
- The values must be recorded in the design system (D72-1).

### Decision: **APPROVE** (the palette change, B↔C)
There are no critical or material defects. D72-1 to D72-3 are minor follow-ups; D72-1 is a documentation update required on acceptance. Build C also contains cycle 71, so it carries D71-1 until the cycle 71 correction is applied to both builds.

---

## Evidence (absolute paths)
Folder: `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\visual\`

- D71-1, A left and B right; rows are 1440, 1280 and 1920 × light and dark × focus and hover:
  `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\visual\cap\D71-1-backlinks-A-vs-B.png`
- Focus rings, A vs B:
  `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\visual\cap\pair-focus-1440.png`
  `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\visual\cap\pair-focus-390.png`
- Toolbar over diagram at 390:
  `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\visual\cap\pair-diag-rsyslog.png`
  Hit-test logs: `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\visual\cap\diagram-A.json`, `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\visual\cap\diagram-B.json`
- Inline code at 390:
  `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\visual\cap\pair-worst-1.png`
  `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\visual\cap\pair-worst-2.png`
  Per-article metrics: `cap\inline-{A,B}-{320,390,900,1440}.json` in the folder above.
- Rail at rest, 1440: `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\visual\cap\r-intune-1440-light.png`
- Published callouts, B vs C:
  `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\visual\cap\r-azdoc-900-light.png`
  `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\visual\cap\r-azdoc-900-dark.png`
  `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\visual\cap\v-adj-ad-390.png`
- Search preview, B vs C: `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\visual\cap\v-s2-1440.png`
- Pixel-diff table, 132 comparisons: `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\visual\sweep\diff.json`
- Colour computations: `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\visual\color.mjs` and `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\visual\color2.mjs`

---

## Cycle 73 reassessment · Backlinks clipping and the forced-colors folder toggle

**Build:** D = cycles 71 + 72 + 73 (http://127.0.0.1:8474). I compared it with A (baseline) and C (cycles 71 + 72, which carries D71-1). Tooling and the Chromium-only limitation are unchanged from above.

### Changes inspected
1. At desktop widths, `.sidebar.right > .backlinks` gets `overflow-x: visible; overflow-y: clip`, and the hung `ul.overflow` is widened to `calc(100% + 0.5rem)`.
2. Inside the existing forced-colors block, `.explorer .folder-icon { forced-color-adjust: auto; }`.

The callout palette is unchanged.

### Pages, states and viewports inspected
- **Rail on `/blog/0015-enrolling-devices-into-intune`:** 1200×800 (the desktop boundary), 1280×800, 1440×900 and 1920×1080, light and pure-black dark, in A, C and D. For each I captured resting, hover and keyboard focus, and measured the geometry. Hover was forced through CDP `CSS.forcePseudoState`, so no link preview opened. I also hit-tested 1.5px inside each row's left edge.
- **Long-list stress test:** I injected 14 extra Backlinks entries into the live page and tested 1440×900, 1440×600, 1440×480 (short-rail mode) and 1200×700, in both themes. In each case I scrolled the list and focused its last entry.
- **Forced colors (Chromium emulation), at 1440 and in the 390 phone drawer:** I focused the folder toggle, folder link and file link with matched site/system schemes. I then tested the two mismatched pairs separately, setting the site theme after load, because the site's theme script follows a change of system scheme.
- **Regression:** 66 new full-page captures of D (the same 11 pages × 390/900/1440 × both themes), pixel-diffed against C. I re-tested the one unexplained region with fresh profiles.
- **Submitted evidence:** `rail-{1200,1440,1920}-{light,dark}` and `forced-toggle`.

### Findings (demonstrated)
- **D71-1 is resolved.**
  - At all four widths and in both themes, D's Backlinks row spans exactly the Contents row: 902.2–1150.2 at 1200, 980.6–1228.6 at 1280, 1094.4–1350.4 at 1440 and 1334.5–1594.5 at 1920.
  - `.backlinks` computes `visible clip`. The hit test inside the row's left edge lands on the link in D; in C it misses.
  - The hover fill keeps 8px of padding on both sides, and the focus ring is complete on all four sides.
  - The heading, the divider and the resting text edge are unchanged.
- **Long lists behave as before.**
  - Vertical geometry is identical to A and C. The list viewport is 297px at 1440×900, 104px at 1440×600 and 147px at 1200×700.
  - The list scrolls inside its half of the rail, and at 1440×480 the whole rail scrolls as designed.
  - A focused last entry keeps a complete ring. The list now ends at the Contents edge, so the two scroll areas align; C ended 8px short.
- **The forced-colors toggle now matches the links.**
  - In C, the SVG toggle computes `forced-color-adjust: preserve-parent-color` (the UA default for SVG) and keeps the theme accent as its ring. With a dark site theme under a light system scheme, that ring is #d9c3ad on white, **1.70:1**. With a light site under a dark system scheme, it is #904832 on black, **3.16:1**.
  - In D, the toggle takes the links' system ring in all four combinations, at 1440 and in the drawer: rgb(55,0,110) on white, 15.1:1, and rgb(26,235,255) on black, 14.4:1.
  - Side effect: in forced colors the resting chevron becomes system text (black or white) instead of the theme grey (#5e5d59 / #ababab). Contrast is higher and the chevron is consistent with other system controls. I count this as an improvement.
- **Regression scope is tight.** 60 of 66 D↔C captures are pixel-identical, including every 390 and 900 view, Home, Blog, `/tags/azure` and all callouts. The six differences:
  - **Winget and SEH at 1440, both themes:** Backlinks titles rewrap in the 8px wider measure. The SEH entry goes from 3 lines to 2; another reads "Using Device Control to Block USB / Devices in MDE". This is expected.
  - **Azdoc at 1440, light only:** 387px of sub-glyph antialiasing at list bullets. It is visually identical, absent in dark and outside every callout region, so it is render noise.
  - **K8s at 1440, light only:** a different restored Explorer scroll position. In fresh profiles both builds restore 2743px and are pixel-identical, so this is run-to-run state, not cycle 73.

### Defects

| ID | Severity | Kind | Finding |
| --- | --- | --- | --- |
| — | — | — | No new defects. |
| D71-2 | Minor | Demonstrated, pre-existing, still open | Backlinks focus ring and hover ink are still `--secondary`, while Contents uses `--tertiary`. The difference is visible side by side in the rail. Non-blocking follow-up. |
| O73-1 | — | Observation, engine not testable here | `overflow: clip` needs Safari 16 or later. In an older engine the declaration is dropped, Quartz's `overflow-y: hidden` returns and the cycle 71 clipping would recur. Current Chromium, Firefox and WebKit support it. |
| O73-2 | — | Observation | The Backlinks text measure is now 240px at 1440, against 242px for Contents and 232px in A. Some titles therefore wrap less than in A, which is consistent with Contents. |

### Typography, themes, responsive behaviour and maintainability
- **Typography:** unchanged, except that the Backlinks measure is 8px wider and some titles wrap less (O73-2).
- **Themes:** light and pure-black dark give identical results. Under forced colors the toggle is now consistent for both system schemes and either site theme.
- **Responsive behaviour:** the rule is desktop-only. Tablet and phone are pixel-identical to C. I verified the rail from the 1200 boundary to 1920 and at short heights.
- **Maintainability:** the Backlinks comment now explains why the container's vertical clip is kept, and the geometry mirrors Contents. The 0.5rem hang appears in two declarations (`inline-size` and the margin); a shared local value would keep them in step, but this is minor. The forced-colors rule sits in its existing block with a clear comment.

### Decision for cycle 73: **APPROVE**
D71-1 is resolved at every tested width and height in both themes, and I found no regression. The forced-colors toggle fix is a demonstrated improvement. My cycle 71 REVISE rested on D71-1 alone. With cycle 73 applied, the cycle 71 changes have no remaining material defect; D71-2 is minor and pre-existing.

### Cycle 72 on build D
**My APPROVE still holds.** Callout boxes are pixel-identical between C and D at all three widths in both themes, because no D↔C difference falls inside a callout region. The palette assessment is therefore unchanged, and the minor follow-ups D72-1 to D72-3 still apply; the `DESIGN_SYSTEM.md` update is required on acceptance.

### Cycle 73 evidence (absolute paths)
- Rail, columns A | C | D, rows resting/hover/focus at 1200, 1440 and 1920:
  `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\visual\c73\grid-light.png`
  `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\visual\c73\grid-dark.png`
- Long list with the last entry focused, A | C | D: `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\visual\c73\grid-long.png`
- Forced colors, C | D (toggle, folder link and file link at 1440 and 390): `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\visual\c73\grid-forced.png`
- Mismatched schemes: `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\visual\c73\cross-hcdark-sitelight-C.png` (and the matching `-D` and `hclight-sitedark` files in the same folder)
- Measurements:
  `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\visual\c73\rail-D.json`
  `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\visual\c73\forced-D.json`
  `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\visual\c73\diff-CD.json`


---

# Responsive and Accessibility review: cycles 71 and 72

Reviewer: Responsive and Accessibility Reviewer, independent of the implementer. 10 December 2026.

| Cycle | Decision |
| --- | --- |
| 71 · Fixes and right-rail consistency | **REVISE.** Changes 1–3 and the Contents heading size are improvements. The Backlinks hang clips its own focus ring and fill (D1, material, demonstrated). |
| 72 · Callout palette | **APPROVE.** Every type passes 4.5:1 for titles and 3:1 for fold arrows in both themes. Forced colors are unchanged. Reduced hue separation is advisory only. |
| 73 · Backlinks clip and forced-colors toggle (added later) | **APPROVE.** D1 is fixed at every normal desktop height and D2 is resolved. A minor remainder (R1) persists only while the whole rail scrolls. See the reassessment at the end. The cycle 72 decision still holds on build D. |

## Method and limitations

- Builds: **A** is cycle 70 (http://127.0.0.1:8471), **B** is cycle 71 (8472) and **C** is cycle 72 (8473). I compared A with B for cycle 71 and B with C for cycle 72. I read both diffs, `AGENTS.md`, `DESIGN_SYSTEM.md`, `DESIGN_DECISIONS.md` and the top two `DESIGN_PROGRESS.md` entries. I also viewed the implementer's pairs in `design-evidence/review-fixes` and `design-evidence/callout-palette`. Those pairs show resting states only, so they do not show D1.
- Browser: headless Brave (Chromium 159) over CDP port 9410, using my own profile. **Firefox and WebKit are not installed**, so nothing here was verified in another engine. Touch used CDP touch emulation. Forced colors used Chromium's CDP emulation, where the system palette follows the emulated `prefers-color-scheme`. No screen reader was used, so semantics were read from the DOM and ARIA attributes.
- Contrast uses WCAG 2.x relative luminance. Foreground opacity and translucent fills are composited from computed styles through every ancestor down to the page, rather than sampled from pixels. My method gives 3.58:1 and 7.54:1 for B's "PowerShell Version" fold arrow, where `DESIGN_SYSTEM.md` records 3.61 and 7.60. Allow about ±0.1 when comparing with the implementer's figures.
- Evidence (scripts, `a11y/shots/`, JSON) is in `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\a11y\`. Two sets of files there are **not valid evidence**:
  - `a11y/shots/callouts-*-forced-900.png`: `captureBeyondViewport` dropped the forced-colors emulation. Use the computed values below and the viewport captures `forced-view-C-*.png`.
  - `rail-focus-*-1440x900.png` and `rail-hover-*-1440x900.png` without the `-f16` suffix: these were first attempts.

---

## Cycle 71 · Fixes and right-rail consistency

### Changes inspected

1. `isolation: isolate` on `.markdown-rendered pre:has(> code.mermaid)`.
2. Removed `word-break: break-all` from inline code in article paragraphs and list items. `overflow-wrap: anywhere` is retained, and B's computed style confirms `word-break: normal`.
3. Explorer focus ring is now applied to `.folder-icon`, `.folder-button` and `.nav-file-title` (plus Contents links), with 4px corners on the folder controls. Two offset rules were removed.
4. The Contents heading uses `--control-text-size` (16px, was 18px). On desktop, `> .backlinks > ul.overflow` gets `margin-inline-start: -0.5rem`.

### Pages, states and viewports

- **Articles:**
  - RSYSLOG and Kubernetes (diagrams)
  - Azure documentation (six diagrams, two Note and two Tip callouts)
  - Intune enrolment (Contents and Backlinks)
  - SEH overflow (dense inline code)
  - Azure Machine Configuration (foldable "PowerShell Version")
  - WinGet (foldable, closed)
- **Other pages:** Home, `/blog/`, `/tags/azure`. A site-wide sweep covered all 161 sitemap pages.
- **Viewports:** 390×844, 900×900 and 1440×900 in light and pure black. Also 320×640, 320×640 with a 32px default font (200% text), 320 with WCAG 1.4.12 text spacing, 740×360 landscape, 1200×800, and 1440×480 (rail at or below 32rem).
- **States:**
  - Tab order and focus rings on Home and listings
  - Explorer desktop tree and phone drawer, both by keyboard
  - Folder toggle, folder link, current file and current folder
  - Contents and Backlinks, focused and hovered
  - Diagram Copy and Expand, and the expanded viewer by keyboard and touch
  - Search open, ArrowDown selection and Escape
  - Home graph, reduced motion, forced colors (matched and mismatched site and OS themes) and SPA navigation from Explorer

### Improvements (demonstrated)

**1. Diagram controls no longer intercept toolbar taps.** I scrolled each diagram's Copy button to the vertical centre of the sticky phone toolbar and ran `elementFromPoint` at each toolbar control's centre.

| Case | A | B |
| --- | --- | --- |
| Azure, all six diagrams, 390×844, light and dark with reduced motion | Search and theme hit **Expand**; Reader mode hits **Copy** | All controls hit |
| Kubernetes, 320×640 | Search and theme hit Expand; Reader hits Copy | All controls hit |
| RSYSLOG, 390 with 32px text | Reader hits Expand | All controls hit |
| RSYSLOG, 740×360 | Theme hits Expand; Reader hits Copy | All controls hit |

The Explorer toggle was never blocked in either build. See `a11y/shots/mhit-A-390.png` (Expand and Copy drawn over the toolbar) and `mhit-B-390.png`.

I found no side effects from the isolation:

- Copy and Expand still receive taps outside the toolbar.
- The open drawer and the Search overlay cover them in both builds.
- The viewer is a modal `dialog` in the top layer. Close and the three zoom buttons hit-test correctly.
- Enter and tap open the viewer with focus on Close. Escape and Close return focus to Expand at the same scroll offset (390 touch, 1440 mouse).
- Tabbing forwards and backwards through RSYSLOG on the phone layout never places Copy or Expand under the 61.6px toolbar. They land at y=800 and y=435, the same in A and B. The lower stacking therefore does not hide focus (2.4.11).
- The ring on Copy and Expand is unchanged: 2px `#904832` inset, 6.31:1.

**2. Identifiers stay whole without breaking reflow.** The sweep covered 161 pages and 870 prose code runs, with reduced motion on.

| Condition | Horizontal page scroll (A / B) | Code runs past their block or the viewport (A / B) | Multi-line runs (A → B) | Breaks between two non-space characters (A → B) |
| --- | --- | --- | --- | --- |
| 390×844 | 0 / 0 | 0 / 0 | 257 → 58 | 248 → 34 |
| 320×640, 32px default font | 0 / 0 | 0 / 0 | 602 → 347 | 771 → 389 |
| 320×640, 1.4.12 text spacing | 0 / 0 | 0 / 0 | 349 → 121 | 351 → 85 |

- **What A split:** ordinary identifiers, such as `Wr`/`iteProcessMemory`, `l`/`oop`, `printf`/`()` and `Mes`/`sageBoxA()`.
- **What B still breaks:** only at hyphens (`Get-`/`WindowsAutopilotInfo`, `ACL-`/`MicrosoftDefender`) or inside tokens longer than the line (hashes, long paths).
- **Example:** at 390px the densest SEH paragraph keeps `_Exception_Registration_Record` intact, at the cost of one extra line (11 → 12). At 320px with 200% text, the same token still wraps inside the 256px column. See `a11y/shots/inline-seh390-A.png`, `inline-seh390-B.png` and `inline-seh320f32-B.png`.
- **Data:** `sweep-*.json`.

**3. Explorer focus is complete and consistent.**

- **A:** the toggle used the global ring (`#302d29` light, `#dedede` dark) outset by 3px. At 1440px its left side was clipped by the tree's scroll container and its right side touched the "B" of "Blog" (`a11y/shots/zLA-06.png`, `zDA-06.png`).
- **B:** draws a complete 2px `--tertiary` inset ring with 4px corners on the toggle, folder link and files (`zLB-06.png`, `zDB-06.png`, `zLB-07.png`).
- **Where verified:** 1440 and 900 in both themes, and the phone drawer at 390 (44px toggles). Also checked at 320 with 32px text (48px toggles, `d390LB-00.png`) and at 740×360 dark.

| B ring | Light | Pure black |
| --- | --- | --- |
| Against the page or drawer | 6.31:1 | 12.36:1 |
| Against the current-row fill (file, or folder on `/blog/`) | 5.26:1 | 8.51:1 |
| Forced colors, links and files (system color) | 15.13:1 | 14.37:1 |

Focus order is identical in A, B and C for the first 25 stops on Home, `/blog/` and `/tags/azure`.

**4. Contents heading.** At 16px it matches the other 16px control headings and remains clearly a heading against 15px weight-450 links. With a 32px default font it is 32px (was 36px).

### Defects

**D1 · Material · Demonstrated regression: the Backlinks hang is clipped, so a focused or hovered backlink loses the left side of its ring and fill.**

Reproduction:

1. Open B at 1440×900 on `/blog/0015-enrolling-devices-into-intune`, in either theme.
2. From page load, press Shift+Tab three times (LinkedIn, then Quartz, then the backlink), or hover the backlink.

What happens:

- `.backlinks` computes `overflow-x: auto; overflow-y: hidden` and its box starts at x=1102.4.
- The hung `ul.overflow` starts at x=1094.4, so its first 8px are clipped.
- The 2px ring (`#302d29` light, `#dedede` dark) has **no left edge**, and the fill starts flush at the first letter.
- The list stays 248px wide, so the row ends at x=1342.4. That is 8px short of the Contents rows and the divider, which end at x=1350.4.
- Contents rows span 1094.4–1350.4 with complete rings. In A the backlink ring is complete (1102.4–1350.4).

Also reproduced at:

- 1200×800 (row starts at 902.2, clip at 910.2)
- 1440×480, where the whole rail scrolls
- a 32px default font, where 16px is clipped

Impact:

- **Not critical:** 2.4.7 is still met. Three sides remain visible at 13:1 against the page and 11.89:1 against the fill.
- **Still a regression:** it is a new defect in a keyboard focus indicator, on every desktop article with backlinks, in both themes. Losing one side means the indicator area falls below a 2px perimeter (the AAA 2.4.13 area test), which A met.
- **Stated aim not achieved:** the fill is cut rather than hung, and the Backlinks rows now miss the Contents edges on both sides.

Evidence:

- `a11y/shots/rail-focus-A-light-1440x900-f16.png` against `rail-focus-B-light-1440x900-f16.png`
- `rail-focus-B-dark-1440x900-f16.png`
- `rail-hover-B-light-1440x900-f16.png` against `rail-hovertoc-B-light-1440x900-f16.png`
- `rail-focus-B-light-1200x800-f16.png`
- `shortA-02.png` against `shortB-02.png`

Smallest corrections, for the implementer to choose:

- Revert the `> .backlinks > ul.overflow` hang.
- Or hang the clip box itself, as `.toc` does: `margin-inline-start: -0.5rem` on `.backlinks` and `0.5rem` inline-start padding on its heading. The divider would then also start 8px further left.
- Or keep the hang, let `.backlinks` overflow on the inline axis (`overflow-x: visible` with `overflow-y: clip`), and widen the list by 0.5rem.

Retest focus and hover at 1200, 1440 and heights of 32rem or less.

**D2 · Minor · Demonstrated, pre-existing, improved but not fixed: the forced-colors ring on the SVG folder toggle.**

The toggle is an `svg` whose user-agent `forced-color-adjust` is `preserve-parent-color`. Its outline therefore keeps the authored color, while links receive system colors.

| Site theme and OS high-contrast palette | A | B |
| --- | --- | --- |
| Light site, light OS | 13.70:1 | 6.65:1 |
| Dark site, dark OS | 15.61:1 | 12.36:1 |
| Light site, dark OS | 1.53:1 | 3.16:1 |
| Dark site, light OS | 1.35:1 | **1.70:1** |

The mismatched rows occur only when a reader has toggled the site theme against their OS high-contrast theme. To reproduce, emulate `forced-colors: active` with `prefers-color-scheme` opposite to the stored theme, then Tab to the toggle (7th stop at 1440). Evidence: `a11y/shots/forced-B-dark-light.png`.

Suggested fix: `@media (forced-colors: active) { .explorer .folder-icon:focus-visible { outline-color: CanvasText; } }`. The chevron stroke also keeps `--gray` in this mode, which is pre-existing.

**D3 · Minor · Demonstrated, pre-existing: the Contents hang is clipped at short desktop heights.** At 32rem or less, `.sidebar.right` becomes the scroll container. It clips the existing −0.5rem Contents hang the same way, in both A and B (`a11y/shots/shortA-03.png`). This is worth fixing alongside D1.

**Observation · Minor · Pre-existing: desktop folder toggle target size.** The toggle is 20×20px from 900 to 1440px. A 24px circle centred on it reaches x=99.6 and overlaps the folder link that starts at x=97.6, so it does not meet the 2.5.8 spacing exception. This is unchanged by cycle 71; the phone drawer uses 44–48px toggles. The Contents header button is now 256×20px (was 22.5px tall), but its 24px circle still clears its neighbours, so its status is unchanged.

**Preference:** Backlinks still use the global ring, while Contents and Explorer now use `--tertiary`. All pass 3:1, but the right rail now has two ring styles.

### Typography

- Inline code reads as whole tokens, and the 14.5px TX-02 size and weight are unchanged.
- Flags such as `pacman -S` can still break after the hyphen in both builds. This is the browser's line breaking, not a regression.
- Contents heading: SN Pro 600 at 16px.

### Themes

- Light and pure black were checked for every ring (table above).
- Diagram buttons and toolbar behave the same in dark mode with reduced motion.
- Search's `aria-activedescendant` outline measures 7.06:1 in light and 11.91:1 in dark, identical in A, B and C. Escape returns focus to the Search button.

### Responsive behavior

- No page in the sweep scrolls horizontally at 390px, at 320px with doubled text, or at 320px with text spacing.
- The toolbar fix holds at 320, 390, 390 with 32px text and 740×360.
- The phone drawer rings are complete at every width.
- D1 appears at every desktop width and height tested. Phone and tablet Backlinks are unchanged.
- Home graph: present at 1440 and 900, suppressed by reduced motion, and absent on phones, identical in A, B and C. Reduced motion sets every touched transition to `none` and `scroll-behavior: auto` in all three builds.
- SPA navigation from an Explorer link behaves identically in A and B: focus returns to the body and the new current item is filled.

### Maintainability

- The combined focus selector replaces three declarations. Removing the phone `.folder-icon` offset rule did not change the result: the offset is still −2px.
- `isolation: isolate` matches the code-figure rule. The hidden Mermaid `#mermaid-container` (fixed, z-index 999) is now confined to the block's stacking context. That is harmless while the modal viewer replaces it (it stayed `display: none` throughout), but worth a comment.
- The Backlinks hang depends on how `.backlinks` clips (D1).

### Decision: **REVISE**

Changes 1–3 and the Contents heading size improve accessibility, and I would approve them unchanged. Revise only the Backlinks hang (D1). D2, D3 and the target-size observation are pre-existing and do not block acceptance.

---

## Cycle 72 · Callout palette

### Changes inspected

- New `--color` hues per type.
- `--border` and `--bg` derived through `color-mix` at 26.7% and 6.3%.
- `quote` now uses `--secondary` for its tint as well. Quartz's base gave it the default blue tint.
- Title and icon ink remain 55% hue mixed with `--dark`.

### Pages, states and viewports

- **Fixture:** all 13 types (note, abstract, info, todo, tip, success, question, warning, failure, danger, bug, example, quote), injected into the Azure documentation article in B and C at 900×900. Each type appeared twice:
  - static, with body text, a prose link and inline code
  - foldable and closed
- **Fixture conditions:** light and pure black, each with and without forced colors.
- **Published callouts:**
  - "PowerShell Version" (foldable and open), 390×844
  - Azure documentation (two Note and two Tip), 1440×900
  - WinGet "Legacy Applications" (foldable), keyboard at 390
  - Shared-mailbox "IMPORTANT", forced colors
  - a Tip callout inside the Search preview at 1440

### Measurements (B → C)

| Type | Title, light | Fold arrow, light | Title, dark | Fold arrow, dark |
| --- | --- | --- | --- | --- |
| note | 6.62 → 6.01 | 4.21 → 3.87 | 10.23 → 11.06 | 6.76 → 7.28 |
| abstract | 5.38 → 6.25 | 3.69 → 3.99 | 11.35 → 10.86 | 7.46 → 7.15 |
| info, todo | 5.26 → 6.22 | 3.62 → 3.98 | 11.44 → 10.86 | 7.52 → 7.15 |
| **tip** (published) | **5.18 → 6.86** | **3.58 → 4.25** | 11.48 → 9.87 | 7.54 → 6.54 |
| success | 6.03 → 6.71 | 3.98 → 4.20 | 10.53 → 10.20 | 6.95 → 6.73 |
| question | 5.05 → 5.74 | 3.42 → 3.74 | 12.53 → 11.30 | 8.19 → 7.43 |
| warning | 5.80 → 6.07 | 3.79 → 3.92 | 11.16 → 10.78 | 7.34 → 7.10 |
| failure, danger, bug | 7.92 → 7.52 | 4.98 → 4.63 | 8.60 → 9.16 | 5.74 → 6.09 |
| example | 9.45 → 7.86 | 5.53 → 4.71 | 7.70 → 9.23 | 5.18 → 6.13 |
| quote | 14.04 → 13.40 | 7.64 → 7.41 | 16.45 → 15.89 | 10.52 → 10.29 |

Titles are 17.45px at weight 600, which is normal-size text, so 4.5:1 applies. Every C value passes. The arrow is the disclosure's state indicator and passes 3:1 everywhere (minimum 3.74).

Other values in C, all effectively unchanged from B:

| Measurement | Light | Dark |
| --- | --- | --- |
| Body text and prose links | 15.66–16.66:1 | 17.71–18.45:1 |
| Link underline | 4.53–4.63:1 | 6.74–6.79:1 |
| Inline code | 14.73:1 | 13.88:1 |
| Summary focus ring | 11.63:1 or higher | 14.35:1 or higher |
| Border against page (decorative) | 1.25–1.68:1 | 1.29–1.87:1 |

Published callouts in C: Tip measures 6.86:1 light and 9.87:1 dark, with its arrow at 4.25:1 and 6.54:1. Note measures 6.01:1 and 11.06:1. The Search preview renders on the page surface, so it gives the same values.

Forced colors: B and C are identical.

- **Light:** Canvas `#fff`, titles 13.99:1 or higher, icons, body and border 21:1, arrows 12.63:1 or higher.
- **Dark:** titles 19.56:1 or higher, arrows 13.08:1 or higher.

See `a11y/shots/forced-view-C-dark.png` and `forced-view-C-light.png`.

Keyboard behavior is the same in B and C. The foldable summary receives focus and toggles with Enter and Space. Closed content is not rendered. The focus ring on the tint measures 12.22:1 light and 14.84:1 dark (`a11y/shots/fold-focus-C-light.png`). Geometry is identical to B.

### Improvements

- In light mode, the lowest title contrast rises from 5.05 to 5.74 and the lowest arrow from 3.42 to 3.74.
- The published Tip, the type used most on the site, improves from 5.18 to 6.86 for its title and from 3.58 to 4.25 for its arrow.
- Dark values change in both directions but stay at 9.16:1 or higher for titles and 6.09:1 or higher for arrows.

### Defects

None demonstrated.

**Advisory · Minor · Preference:**

- **Lower chroma:** the hues are lower in chroma (light title inks are about 15–28 chroma, against 26–42 in B), so types are harder to tell apart.
- **Normal vision:** Note against Abstract falls from ΔE76 21.7 to 7.4.
- **Simulated deuteranopia:** Question and Warning are nearly identical (ΔE76 1.2 light, 1.3 dark, against 5.5 and 6.4 in B).
- **Why this is advisory:** the meaning is carried by the title text and by distinct icon shapes, so 1.4.1 is satisfied. Neither type is published, and the published Tip and Note remain clearly separated (ΔE76 32.6 light and 28.3 dark).
- **Data:** `callouts-*-900.json`.

### Typography

No font, size, weight or spacing changes. Titles remain Source Serif at 17.45px, weight 600.

### Themes

Both palettes pass in both themes, and forced colors are unchanged.

### Responsive behavior

This is a color-only change. Callout boxes, summaries and wrapping are identical at 390, 900 and 1440.

### Maintainability

Deriving the tint and border from a single `--color` per type simplifies the palette. If the palette is accepted, update the figures in the Callouts row of `DESIGN_SYSTEM.md`. It records the "PowerShell Version" arrow at 3.61:1 and 7.60:1; with C I measure 4.25:1 and 6.54:1.

### Decision: **APPROVE**

C is built on B. If the cycle 71 Backlinks correction changes the base, confirm that the palette rules carry over unchanged. This assessment does not depend on the right rail.

---

## Cycle 73 reassessment

Build **D** (cycles 71, 72 and 73) runs at http://127.0.0.1:8474. I compared it with A, B and C on the live previews, using the same headless Chromium setup as above. I read `cycle-73.diff`, the matching parts of `custom-c73.scss` and the Quartz base rule `div:has(> .overflow) { overflow-y: hidden }`, which made `.backlinks` clip on both axes. I also viewed the implementer's `cycle-73/rail-1440-light.webp` and `forced-toggle.webp`; both agree with my measurements.

### Changes inspected

The compiled stylesheet differs from C by exactly three rules:

1. `.page>#quartz-body .sidebar.right>.backlinks { overflow: visible clip }`.
2. On the same `> ul.overflow`: `inline-size: calc(100% + .5rem); margin-inline-start: -.5rem`.
3. `.explorer .folder-icon { forced-color-adjust: auto }`, inside the forced-colors block.

### Pages, states and viewports inspected

- **`/blog/0015-enrolling-devices-into-intune` (one backlink):**
  - my original reproduction (Shift+Tab three times), forced `:hover` on the backlink, and hover on Contents
  - 1440×900 light and pure black, 1200×800, 1920×1080 light and dark
  - 1440×480, where the whole rail scrolls
  - 1440×900 with a 32px default font
- **`/blog/0047-…(winget)` (three backlinks, the site maximum):**
  - 1440×560, where the real list scrolls by 63px
  - 1440×900 with 20 injected rows, light and dark, where the list scrolls by 885px
  - Shift+Tab to the last backlink in both cases
- **Touch:** a desktop-layout touch screen (1366×1024), tapping and clicking 3px inside the hang.
- **Overflow and alignment:** 1200, 1440 and 1920 on both articles. Phone 390, tablet 900 and landscape 740×360 compared between B and D.
- **Forced colors:** all four combinations of site theme and high-contrast palette at 1440, plus the phone drawer.
- **Regression checks on D:** Explorer rings in normal mode, the phone toolbar and diagram hit test (Azure), and focus order on Home and `/blog/0015` against B.

### Results

**D1 is fixed at every normal desktop height (demonstrated).** With my original reproduction at 1440×900, the focused backlink has a complete four-sided ring in both themes. The fill hangs to x=1094.4, the text aligns with the heading at x=1102.4, and the row ends at x=1350.4, matching the Contents rows and the divider. Hover matches the Contents hover.

| Viewport | Backlink row (start–end) | Contents rows (start–end) |
| --- | --- | --- |
| 1200×800 | 902.2–1150.2 | 902.2–1150.2 |
| 1440×900 | 1094.4–1350.4 | 1094.4–1350.4 |
| 1920×1080 | 1334.5–1594.5 | 1334.5–1594.5 |

The ring is complete at all three widths. Ring contrast is unchanged: 13:1 against the page and 11.89:1 against the fill in light.

Evidence:

- `a11y/shots/rail-focus-D-light-1440x900-f16.png`
- `rail-focus-D-dark-1440x900-f16.png`
- `rail-hover-D-light-1440x900-f16.png` with `rail-hovertoc-D-light-1440x900-f16.png`
- `rail-focus-D-light-1200x800-f16.png`
- `rail-focus-D-dark-1920x1080-f16.png`

**Long lists still scroll independently.** `.backlinks` keeps `min-block-size: 0`, so `overflow-y: clip` does not change its sizing; the section and list heights are identical to B. The rail never overflows: its scroll height equals its height. Shift+Tab to the last backlink scrolls it fully into both the list and the viewport, with a complete ring (`a11y/shots/blscroll-D-1440x560.png`, `blscroll-D-1440x900-inj.png`).

**Touch and pointer.** At 1366×1024 with touch, a tap or click 3px inside the hang reaches the backlink in D, and in A. In B the click went to `div#quartz-body`, a dead strip. The backlink on that page links to its own URL, so no navigation was expected.

**No new overflow.**

- No horizontal page scroll at 1200, 1440 or 1920.
- The hang stays 18.9–24.5px clear of the article column.
- Phone, tablet and landscape Backlinks are identical in B and D; the rules are desktop-only.

**D2 is resolved (demonstrated).** With `forced-color-adjust: auto`, the toggle ring takes the system focus color in every combination.

| Combination | Ring |
| --- | --- |
| Light palette, either site theme | `#37006e`, 15.13:1 |
| Dark palette, either site theme | `#1aebff`, 14.37:1 |
| Phone drawer, dark palette | `#00e6ff`, 13.76:1 |

B had measured 1.70:1 for a dark site with a light palette. The chevron now uses the system text color instead of the theme gray. In normal mode the ring is unchanged: `#904832` in light and `#d9c3ad` in dark. See `a11y/shots/forced-D-dark-light.png`, `forced-D-light-dark.png`, `forced-D-light-light.png` and `forced-D-dark-dark.png`.

**Everything else from cycle 71 holds on D.** All toolbar controls are hit over the Azure diagrams, and focus order matches B.

### Defects

**R1 · Minor · Demonstrated: the unresolved remainder of D1.** It occurs only in the whole-rail scrolling mode, which applies at window heights of 32rem or less in the reader's units. That is 512px at a 16px default font and 1024px at a 32px default font, so it includes ordinary desktop windows at 200% text.

- **What happens:** `.sidebar.right` becomes the scroll container (`overflow-y: auto`). It clips the hung Backlinks row exactly as it clips the Contents row (pre-existing D3), so the left side of the ring is missing and the fill starts flush with the text.
- **Reproduction:** D at 1440×480, `/blog/0015-…`, Shift+Tab three times (`a11y/shots/short73D-02.png`, against A's complete ring in `short73A-02.png`). Also D at 1440×900 with a 32px default font, where 16px is clipped (`rail-focus-D-light-1440x900-f32.png`).
- **Baseline:** in A, Backlinks is complete in this mode, while A's Contents fill is already clipped (`rail-hovertoc-A-light-1440x900-f32.png`).

Why I rate it minor rather than material:

- The scope is now limited to this one mode.
- In that mode the rail is internally consistent, and Backlinks behave as Contents already did in the accepted baseline.
- The ring remains visible on three sides at 11.89:1 or better, so 2.4.7 is still met.

It is still a regression for Backlinks against A, and it mainly affects readers who enlarge their default text. A single rail-level fix in the `max-height: 32rem` block would close both R1 and D3. For example, the scroll container's inline-start padding could cover the hang, offset by an equal negative margin. I recommend scheduling that fix.

**D3** (Contents in the same mode) and the 20px desktop toggle under 2.5.8 remain as reported, pre-existing and unchanged.

### Typography and themes

No type changes. Light and pure black were both verified for focus, hover and forced colors.

### Responsive behavior

Desktop widths 1200–1920 are correct at normal heights; R1 applies only in short-rail mode. Phone, tablet and landscape are unchanged.

### Maintainability

- The fix is scoped to the desktop rail. It overrides only the Quartz base's horizontal clip and keeps the vertical clip that the split layout relies on.
- The forced-colors rule sits inside the existing block, and its comment states the reason.
- Widening the list with `calc(100% + 0.5rem)` mirrors the hang explicitly.

### Decision for cycle 73: **APPROVE**

R1 is minor and should be fixed together with D3 in a follow-up.

### Cycle 72 on build D: the decision still holds (**APPROVE**)

The compiled callout rules in D are byte-identical to C. Re-measuring the 13-type fixture on D gave values within ±0.07 of C, which is rounding in my color readback.

| Measurement | Light | Dark |
| --- | --- | --- |
| Lowest title | 5.72:1 | 9.20:1 |
| Lowest fold arrow | 3.73:1 | 6.12:1 |
| Tip title | 6.95:1 | 9.89:1 |
| Tip fold arrow | 4.29:1 | 6.55:1 |

Forced colors are identical to C.


---

# CSS and Quartz V5 review: cycles 71, 72 and 73

**Reviewer:** CSS and Quartz V5 Reviewer, independent of the implementer. 10 December 2026.

| Cycle | Decision | Reason |
| --- | --- | --- |
| 71 | **REVISE** | One material regression, D71-1: on desktop, the Backlinks hover fill and focus ring are clipped on their inline-start side. The other three items are sound improvements. **Cycle 73 resolves D71-1.** |
| 72 | **APPROVE** | Correct cascade and selector scope. Forced colors and print match the baseline. No demonstrated CSS defects. One minor documentation update is due. **Still holds on build D.** |
| 73 | **APPROVE** | Fixes D71-1 at every height above 32rem without changing scrolling, focus-into-view or scope. The forced-colors toggle now uses system colours. One minor issue remains, D73-1: in short desktop windows (32rem tall or less) the rail clips the hung backlinks, as it already clipped Contents. |

The cycle 72 stylesheet contains all of cycle 71, so it carried D71-1 until the cycle 73 revision. My cycle 72 approval covers only the callout palette change (`cycle-72.diff`). The cycle 73 reassessment is at the end of this file.

## Method, environment and limitations

- **Documents and code read:**
  - `AGENTS.md`, `DESIGN_SYSTEM.md`, `DESIGN_DECISIONS.md`, and cycles 70 and 69 in `DESIGN_PROGRESS.md`.
  - The working-tree `quartz/styles/custom.scss`, the three snapshots and both diffs.
  - `quartz/styles/base.scss` and `quartz/styles/callouts.scss` (the `quartz-base` layer).
  - The Explorer plugin template and stylesheet (`.quartz/plugins/explorer`).
  - `navigationHighlights.inline.ts`, `mermaidViewer.ts`, and the callout alias table of the Obsidian-flavored Markdown (OFM) plugin.
  - The compiled `index-*.css`, `components-*.css` and both unlayered plugin resource stylesheets from all three builds.
- **The builds differ only in their CSS bundle.** The working tree matches `custom-c72.scss` exactly and HEAD matches `custom-c70.scss`. Across head, c71 and c72:
  - all JavaScript bundles are byte-identical;
  - `components-02366fbe.css` is identical;
  - both resource stylesheets (Copy and Expand) are identical;
  - article HTML differs only in the CSS file name.

  Only `index-*.css` changes.
- **Browser:** Brave 159 (Chromium), headless, driven over the Chrome DevTools Protocol on ports 9420–9429 with my own profiles. **Firefox and WebKit are not installed, so neither engine was tested.** Forced colors and print used Chromium media emulation, not a real Windows high-contrast session. Mermaid loaded from the CDN in every run.
- **Test-harness artifact:** during one run, Quartz's `prefers-color-scheme` listener flipped `saved-theme` after a navigation. The JavaScript and HTML are identical across builds, so the candidates did not cause this. Every measurement I report states the theme that was actually in effect.
- **Scripts, JSON results and captures:** all in `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\css\`. The file `t9.txt` holds the sweep diffs, `t4-A.jsonl` and `t4-B.jsonl` the inline-code data, and `t7.json` the callout tokens. Captures are in `shots\`.

## Mandatory automated checks (run by me)

| Check | Result |
| --- | --- |
| `npm test` | **Pass.** 169 of 169 tests in 45 suites. |
| `npx prettier --check quartz/styles/custom.scss` | **Pass** for the working tree (cycle 72). The c70, c71 and c72 snapshots also pass with the repository `.prettierrc`. |
| `npx tsc --noEmit` (build info redirected to the scratchpad) | Exit 2 with **only the two known declaration errors**: TS7016 for `micromorph` in `spa.inline.ts` and TS2307 for `remark-parse/lib` in `parse.ts`. Neither cycle changes any TypeScript. |

---

## Cycle 71

### Changes inspected

The compiled rules were confirmed in `build-c71/index-3870d6a7.css`.

1. **Mermaid block isolation.** `.markdown-rendered pre:has(>code.mermaid)` gains `isolation: isolate`. It sits beside the existing isolation on `figure[data-rehype-pretty-code-figure]` and on the Home table.
2. **Inline code breaking.** The prose rule that applied `word-break: break-all` to inline code is removed. The surviving owner is `.markdown-rendered :not(pre) > code { overflow-wrap: anywhere }`, which already covers a superset of those elements. `hyphens: manual` on `code` (lines 1410–1413) is unchanged.
3. **Explorer focus.**
   - The shared focus block now targets `.toc .toc-content > li > a` and `.explorer :is(.nav-file-title, .folder-button, .folder-icon)`. Its specificity is 0,3,0, which beats the global `:focus-visible` at 0,1,0.
   - A new rule gives the folder button and folder icon `border-radius: 4px`.
   - Two `outline-offset` rules are removed: one for the desktop `.folder-button` and one for the phone `.folder-icon`.
4. **Right rail.**
   - `.toc .toc-header h3` now uses `var(--control-text-size)` (1rem everywhere).
   - A new desktop-only rule sets `margin-inline-start: -0.5rem` on `.sidebar.right > .backlinks > ul.overflow`.

### Pages, states and viewports inspected

All comparisons are A against B, and C where relevant, in light and pure-black dark mode unless stated.

- **RSYSLOG article (Mermaid).**
  - At 390 × 844, with the diagram scrolled under the sticky toolbar, I checked which element receives a tap at the centres of Copy and Expand.
  - Further states: the Explorer drawer open; the Search overlay at 390 and 1440; reader mode on the phone.
  - Expand viewer at 390, 900 and 1440:
    - entered through SPA navigation from `/blog/`, then opened by focus plus click;
    - checked for `:modal`, the backdrop's coverage of the toolbar and focus on Close;
    - closed with Escape, then checked focus return and that the upstream `#mermaid-container` never activates.
  - Copy re-initialization through a synthetic `render` event.
  - Pixel diffs of the diagram block.
- **Prose inline code.** 65 pages containing 870 inline code runs, at 320, 390, 900 and 1440 px. I recorded computed styles, mid-token line breaks, document overflow, overflowing paragraphs and list items, and article height.
- **Explorer.** Keyboard traversal on desktop and in the phone drawer: folder toggle, folder link, then file links. I recorded computed outline, offset and radius, took 3× zoomed captures, checked forced colors, and confirmed that no `.folder-container` has a `tabindex`.
- **Right rail.** Two pages:
  - `/blog/0049-using-device-control-to-block-usb-devices-in-mde` (Contents and three backlinks);
  - the RSYSLOG article (Contents only).

  Each at 1440 × 900, 1200 × 900, 1440 × 500, 900 × 900 and 390 × 844. I measured text edges, heading sizes and the clipping ancestors, and captured hover and keyboard focus at 2× and 3× zoom.
- **Regression sweep.** First-screen pixel diffs with reduced motion, at 390, 900 and 1440, in both themes, of:
  - Home, the Blog listing, `/tags/azure`;
  - a callout article, the rail article, the Kubernetes code article;
  - Search with results.

  I also checked that Home's graph canvas renders in both themes and that the root tokens are identical across A, B and C.

### Improvements (demonstrated)

1. **Mermaid controls no longer paint over the phone toolbar.**
   - In baseline A, light and dark, the element under the centres of Copy and Expand is the Copy or Expand button itself. They paint over the toolbar's Search, theme and reader buttons and take their taps.
   - In B and C, the toolbar, including its Search button, receives those points.
   - The viewer is unaffected by the new isolation, because `dialog.showModal()` renders in the top layer. In all 12 combinations of viewport, theme and build:
     - `:modal` is true;
     - the backdrop covers the toolbar;
     - Close takes focus;
     - Escape returns focus to Expand;
     - the upstream `#mermaid-container` never activates. The site's capture-phase `stopImmediatePropagation` still precedes it.
   - Copy re-initialization behaves the same in both builds: the prepended duplicate is hidden and the original stays visible.
   - The drawer, the Search overlay (z-index 999) and the reader-mode toolbar (z-index 2) already sat above the controls in A and still do.
   - The drawing is pixel-identical at 1440. At 900 it differs by at most two levels. On the phone, at most 312 anti-aliasing pixels change in the Expand label. Nothing in the diagram uses `mix-blend-mode`.
   - Captures: `shots\t1-A-light-toolbar.png` and `shots\t1-B-light-toolbar.png`.
2. **Inline code keeps whole tokens and no longer overflows.**
   - Computed values on all 870 runs: A is `break-all / anywhere / manual`; B is `normal / anywhere / manual` (word-break / overflow-wrap / hyphens).
   - Mid-token splits:

     | Width | A | B |
     | --- | --- | --- |
     | 320 | 236 | 16 |
     | 390 | 231 | 7 |
     | 900 | 93 | 1 |
     | 1440 | 96 | 0 |

     The splits that remain in B are tokens longer than the line: hashes, Windows paths and a 60-character character set.
   - Prose blocks wider than their box:

     | Width | A | B |
     | --- | --- | --- |
     | 900 | 9 | 0 |
     | 1440 | 14 | 0 |

     In A, break-all pushed a fragment past the paragraph, for example an `ssh` run 2 px past the RSYSLOG paragraph. B has none at any width, and neither build has document-level overflow.
   - `hyphens: manual` on `code` prevents automatic hyphens appearing inside commands now that break-all is gone.
3. **Consistent, unclipped Explorer focus.**
   - In B, the folder toggle (an SVG with `role="button"`), the folder link and the file links all draw `2px solid var(--tertiary)` at −2px with a 4px radius. This holds in both themes, on desktop and in the phone drawer.
   - In A on desktop, the toggle fell through to the global ring: `--secondary` at +3px offset. The `.explorer-ul` scroll container clipped that ring on its left and lower edges.
   - Captures: `shots\t5b-desktop-light-A-icon@3x.png` and `shots\t5b-desktop-light-B-icon@3x.png`.
   - The removed `.folder-container` focus selector was dead code: no container has a `tabindex`. The shared rule fully replaces both removed offset rules.
4. **The rail heading matches its siblings.**
   - The Contents heading is now 16px. It previously measured 18px, against 16px for the Explorer heading and Recent posts.
   - `.toc` computes to `display: none` below desktop, so the unscoped rule changes only the desktop rail.
   - At rest on desktop, backlink text now starts at its heading's text edge (1102.41 = 1102.41; A was 8px further in).

### Defects

| ID | Severity | Kind | Finding |
| --- | --- | --- | --- |
| D71-1 | **Material** | **Demonstrated regression** | On desktop, each backlink's hover and focus fill loses its left 8px, and the 2px focus ring loses its left side and rounded corners. |
| D71-2 | Minor | Demonstrated, already in the baseline | At desktop heights of 32rem or less, the rail clips the hung rows of Contents in the same way. Once D71-1 is fixed, Backlinks will share this. Out of scope. |
| D71-3 | Minor | Demonstrated in emulation, already in the baseline | In forced colors, the SVG folder toggle keeps its author outline colour. Cycle 71 is no worse than the baseline. |

#### D71-1 in detail

- **Cause.**
  - The base layer rule `div:has(>.overflow){max-height:100%;overflow-y:hidden}` makes `.backlinks` a clipping container (computed `overflow: auto / hidden`).
  - The new −0.5rem margin sits on the `ul` *inside* that clip, so the hung part is cut off at the `.backlinks` edge (x = 1102.41).
  - Contents avoids this because it hangs the `.toc` container itself and pads `.toc-header`.
  - The new comment, "Hang the row fill as Contents does", describes the intent, but the implementation differs.
- **Reproduction.**
  1. Open B or C at 1440 × 900 (also reproduces at 1200 × 900 and 1440 × 500).
  2. Load `/blog/0049-using-device-control-to-block-usb-devices-in-mde`.
  3. Hover the first backlink, or Tab to it.

  The fill starts exactly at the glyphs with square left corners, and the ring has no left side. A shows a complete rounded ring with 8px of inner padding.
- **Evidence:**
  - `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\css\shots\t6b-tall-A-backlink@3x.png`
  - `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\css\shots\t6b-tall-B-backlink@3x.png`
  - `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\css\shots\t6d-light-A-backlink-hover@2x.png`
  - `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\css\shots\t6d-light-B-backlink-hover@2x.png`
  - `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\css\shots\t6d-dark-C-backlink-hover@2x.png`
- **Scope:** all 18 pages that have backlinks, on desktop.
- **The implementer's evidence** (`design-evidence\review-fixes\rail-1440-*.webp`) shows only the resting state.
- **Smallest correction (the implementer's choice):**
  - *Option 1:* hang the container the way Contents does, with `> .backlinks { margin-inline-start: -0.5rem; > h3 { padding-inline-start: 0.5rem } }`. Keep the `border-block-start` divider at its current edge, for example by moving it to the `h3` or insetting it.
  - *Option 2:* lift the base clip for this one container with `.sidebar.right > .backlinks { overflow: visible }`. Then confirm the list still scrolls at heights of 513px and 600px.
  - With either option, retest hover and keyboard focus at 1200, 1440 and 1440 × 500.

#### D71-2 in detail

- Below 32rem of height, `.sidebar.right` becomes the scroll container. Its `padding-inline-start` is 0, so it clips the hung rows of Contents.
- The same clipping is visible in baseline A: `shots\t6b-short-A-toc@3x.png`.
- After D71-1 is fixed, Backlinks will share this short-height clipping. It belongs in a later cycle.

#### D71-3 in detail

- Chromium's user-agent style gives `svg` elements `forced-color-adjust: preserve-parent-color`, so the outline colour of the folder toggle is not forced:
  - A uses `rgb(48 45 41)`;
  - B uses `rgb(144 72 50)`;
  - the HTML links are forced to the system colour (`rgb(55 0 110)` under emulation).
- When the site theme and the operating-system palette are mismatched, the ring has very low contrast. For example, with the site in dark mode on a light high-contrast canvas, B's `#d9c3ad` measures about 1.6:1 (A's `#dedede` about 1.35:1).
- Since cycle 71 now owns this rule, adding `@media (forced-colors: active) { outline-color: Highlight }` (or `CanvasText`) for `.folder-icon:focus-visible` would close the gap.

#### Preferences (not defects)

- On tablet and phone, backlinks are still indented 8px from their heading. This is unchanged from A, but desktop and tablet now differ.
- `.toc .toc-content > li > a` is listed in both the hover/current block and the focus block. A single nested block would be easier to read.
- The inline-code change trades even right edges for whole tokens.
  - Total article height rises by 1,533px at 320 (+0.32%), 1,248px at 390, 168px at 900 and 87px at 1440, across 65 pages.
  - The largest single-page increase is 130px (5 lines) on a phone.
  - This is a typographic judgement for the Visual Design Reviewer, not a CSS fault.
- Compatibility note: Safari before 15.4 lacks `overflow-wrap: anywhere`. Without break-all, long tokens would overflow there. This is informational only.

### Typography

- The Contents heading now matches the other sidebar section headings: SN Pro at 1rem, weight 600, −0.015em tracking.
- TX-02 inline code is unchanged in size and weight. Only its line breaking differs, and automatic hyphenation stays off for code.

### Themes

- Every change uses the existing theme tokens, with no new colours. Root tokens are identical in A, B and C in both themes, and the dark palette for code blocks is not touched.
- The Explorer ring takes `--tertiary` in both themes: `#904832` in light and `#d9c3ad` in pure-black dark.
- Forced colors: the HTML rings are forced to system colours. The SVG toggle is not (D71-3, already in the baseline).
- Print: the controls are still hidden, and isolation has no visible effect on paper.

### Responsive behavior

- The isolation fix matters on phones: 390 × 844 and short landscape phones, which use the mobile toolbar.
- On tablet and desktop the diagram block is unchanged.
- No horizontal overflow appeared at 320, 390, 900 or 1440.
- The rail change applies only on desktop (1200px and wider).
- The sweep found no difference between A and B outside the desktop rail (x 1094–1349) on any surface, viewport or theme:

  | Kind of difference | Explanation |
  | --- | --- |
  | 14 px around the Search field, maximum delta 1 | The text caret blinking |
  | 63 px in the phone toolbar | Capture timing: repeat captures were identical |

### Maintainability

- Items 1–3 follow "change an existing owner rule before adding an override":
  - the isolation joins the existing Mermaid owner rule;
  - the Explorer ring is consolidated into the shared focus owner;
  - the dead and redundant rules are removed.
- Item 4's backlinks hang adds a new desktop rule, but it duplicates the Contents technique only in part. That partial copy is the root cause of D71-1.
- No new dependency is introduced.

### Test results

- `npm test` passes, 169 of 169.
- Prettier passes for both the c71 snapshot and the working tree.
- `tsc` reports only the two known errors.

### Decision: **REVISE**

Correct D71-1 with the smallest change, rebuild, and retest the Backlinks hover and focus states at 1200, 1440 and short heights. Items 1–3 can stand as they are. D71-2 and D71-3 are not blocking.

---

## Cycle 72

### Changes inspected

- A new top-level `.callout[data-callout]` block. It sets:
  - a default `--color`, plus per-type `--color` overrides for abstract, info/todo, tip, success, question, warning, failure/danger/bug, example and quote;
  - `--border` as `color-mix(in srgb, var(--color) 26.7%, transparent)`;
  - `--bg` as `color-mix(in srgb, var(--color) 6.3%, transparent)`.
- In the compiled CSS (`build-c72/index-c5801994.css`) and through the CSSOM, the rule is top-level, sitting after the `@layer quartz-base` rule in the same sheet. Unlayered styles win regardless of specificity, so every layered `--color`, `--border` and `--bg` declaration in `callouts.scss` is overridden.
- Per-type `--callout-icon` values still come from the base layer.
- The only stylesheets that use these properties are `.callout` and the callout title and icon rules (checked across every built stylesheet).

### Pages, states and viewports inspected

- **Fixture.** I injected 16 callouts into `/blog/0011-dynamic-group-for-shared-mailboxes` in A and C at 900 × 900:
  - all 13 canonical types;
  - an unknown type, `custom`;
  - a quote nested in a note;
  - foldable and open forms.

  Measured states: screen in light and dark, forced colors in light and dark, and print with each saved theme. I read the tokens and the computed border, background, title, icon and fold arrow, and computed contrast against the actual composited surfaces.
- **Real content.** There are 11 callouts on the site: 9 `tip`, of which 8 were authored as `[!important]` and canonicalized by the OFM plugin, and 2 `note`. Checked contexts:
  - a link preview popover from `/blog/`;
  - the article before and after an in-page theme toggle;
  - reader mode.
- **Captures:** quote and nested quote in both themes.
- **Regression sweep:** B against C on the surfaces listed under cycle 71. **41 of the 42 first-screen captures were identical.** The remaining one differs by 14 px with a maximum delta of 1, which is the caret in the Search field. None of the 42 first screens contains a callout.

### Improvements

- Selector coverage is complete:
  - every canonical type the OFM plugin emits is assigned a hue;
  - aliases are canonicalized before rendering;
  - unknown types fall back to the default hue, as in the base layer.
- Nesting is correct. Each callout computes `--border` and `--bg` from its own `--color`. A quote nested in a note gets the quote's own neutral border, not the note's.
- Context coverage matches the base, because the selector has no ancestor. I verified it in articles, a link preview and reader mode. Search previews were not verified: my query's preview did not include the callout. The same global selector applies there.
- Text and fold-arrow contrast meets WCAG in every case:

  | Theme | Title text | Fold arrow | Lowest case |
  | --- | --- | --- | --- |
  | Light | ≥ 5.72:1 | ≥ 3.73:1 | question |
  | Pure-black dark | ≥ 9.20:1 | ≥ 6.11:1 | |
  | Print, either saved theme | ≥ 6.01:1 | ≥ 3.86:1 | |

  The baseline's lowest light-mode arrow was 3.40:1 (question).
- Light-mode title / arrow contrast by type:

  | Type | A | C |
  | --- | --- | --- |
  | note | 6.56 / 4.18 | 6.03 / 3.88 |
  | abstract | 5.38 / 3.69 | 6.18 / 3.95 |
  | info, todo | 5.31 / 3.64 | 6.14 / 3.94 |
  | tip | 5.24 / 3.60 | 6.94 / 4.28 |
  | success | 6.02 / 3.98 | 6.75 / 4.21 |
  | question | 5.01 / 3.40 | 5.72 / 3.73 |
  | warning | 5.79 / 3.79 | 6.11 / 3.93 |
  | failure, danger, bug | 7.78 / 4.90 | 7.54 / 4.64 |
  | example | 9.52 / 5.56 | 7.76 / 4.67 |
  | quote | 14.17 / 7.71 | 13.49 / 7.47 |

- Pure-black dark title / arrow contrast by type:

  | Type | A | C |
  | --- | --- | --- |
  | note | 10.16 / 6.72 | 10.97 / 7.22 |
  | abstract | 11.35 / 7.46 | 10.77 / 7.10 |
  | info, todo | 11.49 / 7.54 | 10.80 / 7.11 |
  | tip | 11.60 / 7.61 | 9.99 / 6.61 |
  | success | 10.60 / 6.99 | 10.14 / 6.71 |
  | question | 12.40 / 8.11 | 11.38 / 7.48 |
  | warning | 11.15 / 7.34 | 10.80 / 7.11 |
  | failure, danger, bug | 8.62 / 5.76 | 9.20 / 6.11 |
  | example | 7.73 / 5.20 | 9.20 / 6.12 |
  | quote | 16.36 / 10.47 | 15.81 / 10.24 |

- The derived strengths really are the base alphas: 26.7% and 6.3% match hex `44` and `10` exactly.
- The quote re-declaration (`--color: var(--secondary)`) is required, not duplication. Without it, the unlayered default would turn quotes blue. The quote also no longer inherits the base layer's stray blue note tint.

### Defects

| ID | Severity | Kind | Finding |
| --- | --- | --- | --- |
| D72-1 | Minor | Demonstrated documentation drift | The `DESIGN_SYSTEM.md` Callouts row cites the fold arrow on the tinted Azure "PowerShell Version" callout (a `tip`) at **3.61:1 light and 7.60:1 dark**. Those figures match A as measured (3.60 / 7.61). In C the arrow measures **4.28:1 light and 6.61:1 dark**. The palette is now owned by the site but is not documented in the Color section. Update both with this cycle's record. |

There are no critical or material defects. I found no cascade, specificity, scope, theme, forced-colors or print defect.

#### Preferences and notes (not defects)

- The unlayered default `--color` overrides every layered per-type colour. Any callout type that Quartz or a plugin adds later will silently show the note blue. The base per-type `--border` and `--bg` declarations are now dead code, which cannot be avoided without editing core files. A one-line comment would help future upgrades.
- The header comment says the hues "share the lightness and chroma" of the reference accents. Measured OKLCH lightness runs from 0.58 to 0.70 and chroma from 0.071 to 0.130, so "similar" would be more accurate.
- The quote's derived border is heavier than any other type's:

  | Theme | Quote, A | Quote, C | Other types, C |
  | --- | --- | --- | --- |
  | Light | 1.45:1 | 1.68:1 | 1.25–1.39:1 |
  | Pure-black dark | 1.79:1 | 1.88:1 | 1.29–1.46:1 |

  It also no longer matches the `--rule` divider (A used `var(--lightgray)`). No quote callouts exist in the content, so this is unexercised.
- Dependency: the callout box now relies on `color-mix()`. The site already needs it for callout titles and link underlines. In a browser without `color-mix()`, the border and tint would disappear rather than fall back to the base hex values. This is informational only.

### Typography

Unchanged. Only the colour tokens change.

### Themes

- **Light and pure-black dark:**
  - The type hues are the same in both themes, as in the base layer.
  - Quote follows `--secondary` in each theme.
  - The title ink still mixes 55% of the hue with `--dark`.
  - The in-page theme toggle updated the values live.
- **Forced colors:** identical in A and C for every type, quote included.
  - The border is forced to CanvasText (`rgb(0 0 0)` or `rgb(255 255 255)`).
  - The background is Canvas at alpha 0.063.
  - The icons use CanvasText through the existing rule.
- **Print:** light tokens apply from either saved theme, and the quote resolves to the light `--secondary`.

### Responsive behavior

Breakpoints are not involved, and the existing phone padding rules are untouched. I measured the fixture at 900. At 390 and 1440 I relied on the implementer's note, tip and folded pairs, which show the same tokens.

### Maintainability

- The change follows `AGENTS.md`: it stays in `custom.scss`, with one owner block placed directly before the existing `.callout-title` owner.
- It uses the same selector shape as the base, and nested type selectors keep the palette in one place.
- No runtime dependency is added.
- The documentation update in D72-1 is due.

### Test results

The same as cycle 71 for the combined working tree: `npm test` passes 169 of 169, Prettier passes, and `tsc` reports only the two known errors.

### Decision: **APPROVE**

The approval covers the callout palette change. Record D72-1 in the cycle documentation. Acceptance of the combined stylesheet still depends on the cycle 71 revision (D71-1).

---

## Cycle 73 reassessment (responds to D71-1)

**Decision for cycle 73: APPROVE.** It resolves D71-1. The cycle 71 changes plus this revision now pass my review. **My cycle 72 decision (APPROVE) still holds on build D.**

### Change inspected

- `cycle-73.diff` has two hunks. The working tree matches `custom-c73.scss` exactly.
- In build D (`build-c73`), only `index-52d151b2.css` differs from head and c72. The JavaScript bundles, `components-02366fbe.css` and both resource stylesheets are byte-identical.
- The compiled rules sit in the expected places:
  - `@media (min-width:1200px) { .page>#quartz-body .sidebar.right>.backlinks{overflow:visible clip} .page>#quartz-body .sidebar.right>.backlinks>ul.overflow{inline-size:calc(100% + .5rem);margin-inline-start:-.5rem} }`
  - `@media (forced-colors:active) { … .explorer .folder-icon{forced-color-adjust:auto} }`
- **Cascade and specificity:**
  - The two unlayered rules (specificity 1,4,0 and 1,5,1) override the layered base rules `div:has(>.overflow){max-height:100%;overflow-y:hidden}` and `ul.overflow{width:100%}`.
  - The base `max-height` survives, as do the list's own `min-block-size: 0` and its scrolling rules.
  - `visible` paired with `clip` does not trigger the visible-to-auto coercion. `.backlinks` computes to `visible/clip` (verified), so it is no longer a scroll container.
  - No other author rule sets overflow on `.backlinks`.
  - `.explorer .folder-icon` (specificity 0,2,0) overrides only Chromium's user-agent default of `preserve-parent-color` for `svg`.

### Pages, states and viewports inspected

All in Brave (Chromium) only, as before.

- **Original repro page**, `/blog/0049-using-device-control-to-block-usb-devices-in-mde`, in A, B and D at:
  - 1200 × 900, 1440 × 900, 1920 × 1080;
  - 1440 × 600, 1440 × 513;
  - 1440 × 512, 1440 × 500, 1440 × 400 (the short-window layout, 32rem or less).

  In both themes I recorded, for each backlink at rest and after each keyboard Tab:
  - its geometry and how much of it is clipped, intersected with every clipping ancestor;
  - the scroll offsets of the list, `.backlinks`, the rail and the document.

  I also captured focus and hover at 2× zoom.
- **Wheel scrolling** over the list at 1440 × 513, 600 and 500, A against D.
- **One backlink beside a 17-entry Contents list:** `/projects/penetration-testing/0003-attacking-active-directory` at 1440 × 513, 600 and 700, A against D.
- **Scope:** widths 1199, 1200, 900 and 390.
- **Forced colors** (emulated), light and dark, in A, C and D:
  - the folder toggle on desktop and in the phone drawer;
  - the backlink focus ring.
- **Print** (emulated) at 1440.
- **Cycle 72 check:** a C → D sweep of 42 first screens, and 90 callout measurements.
- **The implementer's cycle 73 evidence:** it covers only tall windows. There is no capture at 32rem or less.

### Results

1. **D71-1 is resolved.** At every height above 32rem, in both themes:
   - all three backlinks show zero clipping on either side, at rest and on focus. B clipped 8px at every height.
   - link text starts on the heading's text edge: 1102.41 at 1440, 910.23 at 1200 and 1342.53 at 1920.
   - the list's right edge is back at its container's edge. In B it stopped 8px short.
   - the captures show the complete rounded ring and the padded hover fill.

   Evidence:
   - `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\css\shots\c73\focus-1440x900-light-D.png`
   - `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\css\shots\c73\hover-1200x900-light-D.png`
   - the matching `-B.png` files in the same folder.
2. **Scrolling and focus-into-view are unchanged.** A, B and D produced identical offsets after every Tab:

   | Height | What scrolled | Offset |
   | --- | --- | --- |
   | 600 | The list | 46 |
   | 513 | The list | 33, then 83 |
   | 512 / 500 | The rail | 220–232 |
   | 400 | The rail | 315–317 |

   - The 2px differences from A come from cycle 71's smaller Contents heading.
   - `.backlinks` keeps a scroll offset of 0 in every build; it never scrolled in A either. Losing its scroll-container status therefore changes nothing measurable.
   - Visible heights match, between 49.52 and 50 of 50px.
   - **Wheel scrolling** is identical in A and D: the list scrolls 60 → 83 at 513 and to 46 at 600, its overscroll stays contained, and neither the rail nor the document moves.
   - **On the one-backlink page**, the box sizes match (64–67px) and the backlink is fully visible in both A and D.
3. **Scope is correct.** At 1199, 900 and 390, D is identical to A:
   - computed overflow `auto/hidden`;
   - margin 0 and full width;
   - backlink text 8px in from the heading.

   The rule switches on exactly at 1200.
4. **Forced colors (emulated) improve.**
   - The toggle's ring is now forced to the system colour, like the links' rings:
     - desktop: `rgb(55 0 110)` in light and `rgb(26 235 255)` in dark;
     - phone drawer: `rgba(5 0 73 / 0.8)` and `rgba(0 230 255 / 0.8)`.
   - The chevron now renders in the system text colour, black or white. A and C drew it in the theme's gray.
   - The backlink ring is forced and now unclipped. C clipped 8px.
   - A side effect: the chevron's `--tertiary` hover tint no longer shows in forced colors. That is normal forced-colors behaviour.
   - Evidence: `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\css\shots\c73\forced-toggle-phone-dark-D.png`, with the matching `-A.png` in the same folder.
5. **Print is unaffected.** The sidebar computes `display: none` on paper, so the desktop rule has no effect.
6. **The sweep shows no unintended changes.** C → D: 40 of 42 first screens are identical. The other two are the desktop rail page, both themes, inside the Backlinks box (x 1102–1341). There, titles rewrap because the restored right edge leaves an 8px-wider text column (240px against 232px in A at 1440). This is expected.

### Defects

| ID | Severity | Kind | Finding |
| --- | --- | --- | --- |
| D73-1 (formerly D71-2) | Minor | Demonstrated. Extends behaviour Contents already had in A. | At desktop heights of 32rem or less, the rail clips the hung backlinks. |

#### D73-1 in detail

- **What happens.** At 1440 × 512, 500 and 400, the rail becomes the scroll container. Its inline-start padding is zero, so it clips the hang: every backlink loses its left 8px of fill and the left side of its ring, at rest and on focus, in both themes.
- **How it differs from A.** A did not hang its backlinks, so they were not clipped. A's Contents rows were clipped in exactly the same way.
- **Evidence:**
  - `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\css\shots\c73\focus-1440x500-light-A.png`
  - `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\css\shots\c73\focus-1440x500-light-D.png`
- **Why it does not block cycle 73.** It applies only to short desktop windows, and it matches how Contents is already treated.
- **Suggested follow-up, for a separate cycle:** in the existing `@media (max-height: 32rem)` rail block, give `.page > #quartz-body .sidebar.right` the declarations `padding-inline-start: 0.5rem; margin-inline-start: -0.5rem`.
  - I tried this by injecting it into the page on D at 1440 × 500 and 1440 × 400, without changing any repository file.
  - Clipping fell to 0 for both Contents and Backlinks.
  - Text edges (1100.41) and the centre column did not move, and nothing overflowed horizontally (scroll width = client width = 264).

#### Notes (not defects)

- `overflow: clip` needs Safari 16+, Chrome 90+ or Firefox 81+. An older engine drops the declaration, so the base `overflow-y: hidden` returns and the cycle 71 clipping reappears there. That degrades to the earlier behaviour rather than breaking anything.
- The new comment above the rule accurately explains the clip.

### Test results (working tree = c73)

| Check | Result |
| --- | --- |
| `npm test` | **Pass.** 169 of 169. |
| `npx prettier --check quartz/styles/custom.scss` | **Pass.** |
| `npx tsc --noEmit` | Exit 2 with only the two known errors, for `micromorph` and `remark-parse/lib`. |

### Does the cycle 72 decision hold on build D?

**Yes. Cycle 72 remains APPROVE.**

- The callout block is unchanged in c73.
- All 90 callout measurements are identical in C and D: 15 fixture callouts in screen, forced-colors and print modes, in both themes. They cover tokens, computed colours, contrast and the nested callout.
- In `index-52d151b2.css` the palette rule is still unlayered, after the base layer rule.
- D72-1 (the outdated contrast figures in `DESIGN_SYSTEM.md`) is still open.
