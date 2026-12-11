# Implementer checks · cycles 71–73

All browser results are from Brave (Chromium 159) via CDP. Firefox and WebKit are not installed.

## Builds and mandatory tests
| Build | Contents | Files emitted |
| --- | --- | --- |
| A · http://127.0.0.1:8471 | Accepted cycle 70 (HEAD 088a0d4) | 805 |
| B · http://127.0.0.1:8472 | Cycle 71 | 805 |
| C · http://127.0.0.1:8473 | Cycles 71 + 72 | 805 |
| D · http://127.0.0.1:8474 | Cycles 71 + 72 + 73 (proposed final) | 805 |

`npm test`: 169 of 169 pass on B, C and D. `npx prettier --check quartz/styles/custom.scss`: pass. `npx tsc --noEmit`: the two known baseline errors only (`micromorph` in spa.inline.ts, `remark-parse/lib` in parse.ts).

## Cycle 71 · diagram controls
With the first rendered diagram's Expand and Copy centred under the sticky phone toolbar, `document.elementFromPoint` at each control's centre returned the diagram control in A and the toolbar in B. Tested at 390 × 844 and 740 × 360, light and dark, on /blog/0008, /blog/0058 and /blog/0006. The viewer opened as a modal with focus on Close in A and B, and Escape returned focus to Expand at 390 and 1440.

## Cycle 71 · inline code (63 pages with prose inline code, light theme)
| Width | Mid-token splits A → B | Tokens longer than a line (still wrap) | Code past column edge A → B | Page horizontal scroll | Pages taller (max) |
| --- | --- | --- | --- | --- | --- |
| 320 | 178 → 0 | 38 → 38 | 0 → 0 | none | 29 (+130px) |
| 390 | 182 → 0 | 19 → 19 | 0 → 0 | none | 26 (+130px) |
| 900 | 70 → 0 | 2 → 2 | 22 → 0 | none | 5 (+56px) |
| 1440 | 80 → 0 | 0 → 0 | 22 → 0 | none | 2 (+58px) |
Median prose-height increase among changed pages: 1.2–2.1%. Largest relative increase: 6.0% (/blog/0025 at 320px).

## Cycle 71 · Explorer focus
Tabbed every Explorer control at 1440, 900 and in the 390 drawer, both themes. B and D: folder toggles, folder links and file links all draw solid 2px `--tertiary`, offset -2px, radius 4px. A: toggles and folder links used the dark global ring (the desktop toggle outset 3px and clipped by the list). Focus order and styling outside Explorer are identical in A and B.

## Cycle 71 → 73 · right rail
Contents heading: 18px → 16px (matches Explorer and Recent posts). Visible (post-clipping) fill edges, Contents vs Backlinks, D: identical left and right at 1200, 1280, 1440 and 1920 in both themes. Link text sits on the heading edge, and the divider is unchanged. B clipped the left 8px and ended 8px short. Tablet and phone Backlinks are unchanged. Windows 32rem tall or less: the rail scrolls and clips both lists' 8px hang (Contents was already clipped this way in A).

## Cycle 72 · callouts (all 13 types plus fold arrows, injected with Quartz markup)
| | Lowest title, light | Lowest title, dark | Lowest arrow, light | Lowest arrow, dark |
| --- | --- | --- | --- | --- |
| Before (Quartz hues) | 5.01 | 7.73 | 3.40 | 5.20 |
| After | 5.72 | 9.20 | 3.73 | 6.11 |
PowerShell Version callout (tip): title 5.24 → 6.94 light, 11.6 → 9.99 dark; arrow 3.60 → 4.28 light, 7.61 → 6.61 dark.

## Cycle 73 · forced colours
Under emulated forced colours (site light/dark × system light/dark), D's folder toggle ring equals the folder and file links' system ring (`rgb(55, 0, 110)` light, `rgb(26, 235, 255)` dark). A used the dark site ink, near-invisible with a light site in a dark system palette. B used the site accent.

## Regression snapshots (geometry + colour + type of every element, 9 pages × 3 widths)
Two snapshots of A: identical (noise floor zero with settled fonts and diagrams). A → B: only inline-code geometry and the desktop Contents heading/list. B → C: only colours of the four published callouts on /blog/0006 and the folded one on /blog/0047; no geometry. C → D: only the desktop Backlinks list widening 248 → 256px on the two sampled pages with backlinks.

## Final run · every regular page (closing evaluation)
The owner closed the review without a further cycle. The final run compared A (accepted cycle 70) with D (cycles 71–73) on all 162 regular pages: Home, 7 folder listings, 57 Blog, 7 certification and 20 project articles, 69 tag pages and the 404. It ran at 390 × 844, 900 × 900 and 1440 × 900, which gives 486 combinations.

| Check | Result |
| --- | --- |
| A → D geometry, color and type of every element (light) | 186 combinations on 84 pages changed. All changes fall within the intended work: 615 inline-code elements, 343 right-rail elements, 165 callout elements, and 162 container heights that reflowed with them. 27 further elements are links and emphasis in paragraphs that also contain inline code, shifted along their lines because the code now wraps whole. No other element changed, and every combination had the same element count. |
| WCAG AA text contrast on D, light | 115,898 text runs, 0 failures, 0 unparsed colors (callout titles included) |
| WCAG AA text contrast on D, pure-black dark | 115,898 text runs, 0 failures |
| Horizontal page overflow on D, both themes | 0 of 486 |
| Mid-token inline-code splits on D, both themes | 0 |
| Inline code past the column edge on D, both themes | 0 |
| Fresh production build from the working tree | 805 files; `index-52d151b2.css` and `components-02366fbe.css` byte-identical to the reviewed build D; only `index.xml` and `sitemap.xml` (build timestamps) differ |
| `npm test` / Prettier / `tsc --noEmit` | 169 of 169 / pass / only the two known declaration errors |
