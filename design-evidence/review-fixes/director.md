# Design Director decision · cycles 71–73

**Design Director:** independent of the implementer and of the Visual Design, Responsive and Accessibility, and CSS and Quartz V5 reviewers. 10 December 2026.
**Stylesheet under decision:** `custom-c73.scss`. It is byte-identical to the working tree's `quartz/styles/custom.scss`, and its preview is D (http://127.0.0.1:8474). The baseline is A, accepted cycle 70 (http://127.0.0.1:8471).

## Decisions

| Cycle | Decision | Conditions |
| --- | --- | --- |
| **72** · callout palette | **APPROVE for local acceptance** | D72-1 must be recorded at acceptance: the corrected callout figures and the palette go into `DESIGN_SYSTEM.md`. |
| **73** · D71-1 correction and forced-colours folder toggle, **carrying cycle 71** | **APPROVE for local acceptance** | Record R1/D73-1 as an open minor regression and schedule the rail-level fix as the **next styling cycle (74)**. Complete the records listed below. |
| 71 on its own (builds B and C) | The reviewers' **REVISE stands** | Cycle 71 is accepted only as amended by cycle 73. Build B is not acceptable on its own because of D71-1. |

Acceptance gate (`AGENTS.md` §5):

- **Three completed reviews:** yes. Each reviewer gave an initial assessment and a separate cycle 73 reassessment.
- **At least two approvals:** cycle 72 has three of three, and they hold on D. Cycle 73 has three of three. The Responsive and Accessibility and the CSS approvals each weighed R1 explicitly.
- **Mandatory automated tests:** pass. I re-ran them myself: `npm test` passed 169 of 169, and `npx prettier --check quartz/styles/custom.scss` passed. `tsc --noEmit`, with its build info redirected to my scratch folder, reported only the two known baseline errors (`micromorph` and `remark-parse/lib`). The Git working tree was unchanged afterwards.
- **Critical or material regressions:** none remain open. D71-1 is resolved, and I verified that myself.

## What I verified on the live builds

**Tooling.** Headless Brave (Chromium 159) on CDP ports 9430–9439, using my own profiles. I compared A with D at 390×844 (touch), 900×900 and 1440×900, in light and pure-black dark. The extra cases were 1200×800, the short-rail windows 1440×500 and 1440×400, and 1440×900 with a 32px default font. Reduced motion was on, except for the graph check.

**Limitations.** I tested Chromium only, with emulated touch and forced colours. I had no native Safari, Firefox or WebKit and no screen reader. Mermaid loaded from the CDN.

| Area | Result in D compared with A |
| --- | --- |
| Phone toolbar over diagrams (71) | **Hit tests:** I aligned each diagram's Copy button with the toolbar on Kubernetes (1 diagram) and Azure documentation (6 diagrams), in both themes. In A, Search and the theme toggle hit **Expand**, and Reader hit **Copy**, on all 7 diagrams. In D, every control hit its own button on all 7.<br>**Real touch taps:** in A, tapping Search or the theme toggle **opened the Mermaid viewer**. In D, Search opened with focus in the field, and the theme switched.<br>**Viewer:** it is still a `:modal` dialog at 390 (touch) and 1440 (mouse). Escape returns focus to Expand at the same scroll offset and restores the SVG. This is identical in A and D. |
| Prose inline code (71) | **Sample:** 6 articles (SEH, RSYSLOG, Kubernetes, 0025, 0015, 0056) with 83 inline code runs.<br>**Mid-token breaks:** 27→1 at 390, 10→1 at 900, 13→0 at 1440. The only remaining case is a log path in 0015 that is longer than the line.<br>**Runs past the column edge:** 2→0 at 900 and 5→0 at 1440. No page scrolls horizontally.<br>**Height:** the six articles grow by 182px in total at 390 (+0.8%) and are unchanged at 900 and 1440.<br>**SEH paragraph at 390:** `_Exception_Registration_Record` now stays whole, at the cost of one extra line. I accept the rougher right edge. |
| Explorer focus (71) | **D:** the toggle, folder link and file link all draw 2px `--tertiary` at −2px with 4px corners, unclipped. This holds at 1440, at 900 and in the 390 drawer, in both themes.<br>**A:** the toggle used the dark ink at +3px and lost 5px on its left to the tree's scroll box. The folder link used the dark ink with square corners. |
| Contents heading (71) | 16px, matching "Explorer" and "Recent blog posts". |
| Rail at normal heights (73) | **Backlink row matches the Contents row:** 1094.4–1350.4 at 1440 and 902.2–1150.2 at 1200, in both themes. Backlink text starts at the heading's text edge (1102.4 / 910.2).<br>**No clipping** at rest, on hover or on keyboard focus.<br>**A:** the row was inset 8px, with its text 8px in from the heading. |
| Rail-scroll mode, ≤ 32rem tall (R1) | **D clips the left of each backlink** by 8px at 1440×500, and by 16px at 1440×900 with a 32px default font. The ring loses its left side, and the fill is cut flush against the text.<br>**A** did not clip Backlinks in this mode, but it already clipped Contents (D3) by the same amounts. |
| Proposed rail fix (injected at runtime, no file edited) | **The fix:** `padding-inline-start: 0.5rem; margin-inline-start: -0.5rem` on `.sidebar.right` inside the existing `max-height: 32rem` block.<br>**Clipping:** 0 for both Contents and Backlinks at 1440×500, 1440×400 and 1440×900 with a 32px default font, in both themes.<br>**No side effects:** text edges are unchanged (1100.4 / 1095.7), rail `scrollWidth` equals `clientWidth`, and nothing scrolls horizontally. The rail stays at least 24px clear of the article. At normal heights the rule does not apply. |
| Forced colours (73) | **D:** the folder toggle's ring is the system colour for every pairing of site theme and OS palette: `rgb(55,0,110)` on white and `rgb(26,235,255)` on black.<br>**A:** the ring kept the author's colour, for example `#dedede` on a white canvas (about 1.35:1). |
| Callouts (72) | **Tip ("Important" / "PowerShell Version"):** title 5.24→**6.94**:1 in light and 11.60→9.99:1 in dark. Fold arrow 3.60→**4.28**:1 in light and 7.61→6.61:1 in dark.<br>**Note:** title 6.56→6.03:1 in light and 10.16→10.97:1 in dark.<br>**Geometry:** callout heights are identical in all 18 combinations of page (0006, 0057, 0047), width (390, 900, 1440) and theme.<br>**Search preview:** a tip shown in the desktop preview takes the same palette, and the match highlight stays readable. |
| Surroundings | **First screens:** Home, `/blog/` and `/tags/azure` are pixel-identical to A at every width and in both themes, with the graph canvas hidden for the comparison.<br>**Search:** "powershell version" returns 5 results in both builds at 390 and 1440. The first screens are identical, and Enter opens 0057.<br>**Graph:** one canvas at 900 and 1440, none at 390, in both builds.<br>**Navigation:** an SPA click from Home to RSYSLOG behaves identically.<br>No page exceptions occurred. |
| Pre-Safari-16 fallback (simulated) | **Method:** I reverted the `overflow: visible clip` declaration in D, as an engine without `clip` would drop it.<br>**Result:** `.backlinks` computes `auto/hidden`. The row loses its left 8px, as in cycle 71, but its right edge stays flush with the container and nothing scrolls. |

## Disagreements and how I resolve them

1. **Short-rail ring completeness.** The Visual Design Reviewer wrote that a focused last backlink "keeps a complete ring", including at 1440×480. Their own capture `reviews\visual\c73\long-1440x480-light-D.png` contradicts this. A pixel probe of it finds no left ring edge in D, while A has a full-height edge at columns 12–13. The Responsive and Accessibility and CSS reviewers, and my own measurements, confirm R1. **I resolve this in their favour.** The visual approval of the D71-1 fix at normal heights is unaffected. Acceptance does not rest on that statement, because two other approvals explicitly weighed R1.
2. **R1 severity and timing.** Two reviewers rate R1 minor and recommend a follow-up, and the Visual Design Reviewer did not record it. **I agree that it is minor, and I raise its priority to the next cycle** (see below).
3. **The quieter "Important" callout (P72-1).** The Visual Design Reviewer saw reduced urgency, while the other two reviewers measured improved light-mode contrast. All three approve. **I accept the quieter palette as within the editorial scope.** The meaning is carried by the "Important" label, the icon and the box, and light-mode legibility improves. I record P72-1 as a preference.
4. **Defect IDs.** The reviewers used different IDs for the same findings. I use the following concordance:

   | Finding | Visual | Responsive and Accessibility | CSS | This record |
   | --- | --- | --- | --- | --- |
   | Backlinks hang clipped at normal heights | D71-1 | D1 | D71-1 | **D71-1**, resolved in 73 |
   | Backlinks hover/focus ink differs from Contents | D71-2 | preference | — | **D71-2**, open |
   | Forced-colours ring on the SVG toggle | — | D2 | D71-3 | resolved in 73 |
   | Contents clipped in rail-scroll mode (baseline) | — | D3 | D71-2 | **D3**, open, pre-existing |
   | Backlinks clipped in rail-scroll mode | not recorded | R1 | D73-1 | **R1/D73-1**, open |

## Open minor items: disposition

| # | Item | Disposition | Why |
| --- | --- | --- | --- |
| 1 | **R1 / D73-1**: left 8px (16px at a 32px font) of the backlink fill and ring clipped in rail-scroll mode | **Accept as a recorded follow-up**, scheduled as the **next styling cycle (74)** and not left in the general backlog. It is not required before this acceptance. | **Minor:** the ring stays visible on three sides at ≥ 11.89:1, so 2.4.7 is met, and the link works. It occurs only in rail-scroll mode. In that mode Backlinks now matches how the accepted baseline already treated Contents.<br>**Why the fix is a separate cycle:** the correct fix is rail-level, belongs to a different owner rule and also removes the pre-existing Contents clipping (D3). It therefore needs its own gate review. Reverting the hang instead would break alignment at every normal height.<br>**Why it is urgent:** at a 32px default font, most desktop windows are 32rem tall or less, so readers who enlarge text are the ones affected. That is why it is the next cycle.<br>**Fix for cycle 74:** the two injected declarations above.<br>**Retest:** hover and focus on both lists at 1440×512, 500 and 400, at 1200 × ≤ 512, and at 1440×900 with a 32px font, in both themes. Also check scroll-into-view, horizontal overflow and the clearance from the article. |
| 2 | **D71-2**: Backlinks hover/focus use the dark ink (`#302d29` / `#dedede`); Contents uses the accent | **Accept as a recorded follow-up**. It may go into cycle 74 if the Visual Design Reviewer assesses it there. | It is pre-existing and unchanged from A. The ring is high-contrast (13:1 in light), so this is consistency, not an accessibility defect. It is more visible now that the rows align. |
| 3 | **Safari before 16** lacks `overflow: clip` | **Accept as a recorded limitation.** Add it to the native-Safari validation row in the backlog. | The simulated fallback clips only the left 8px (the cycle 71 look) and causes no scrolling and no loss of function. It affects only desktop widths of 1200px or more on outdated engines. An optional `@supports not (overflow: clip)` rule that drops the hang would restore the cycle 70 inset there. |
| 4 | **Palette notes on unpublished types:** quote is the heaviest box; abstract and info are close; question and warning are close under deuteranopia | **Accept as recorded follow-ups**, triggered before the first published callout of any of those types, or if the author wants "Important" to read as a warning (P72-1). | The site publishes only `tip` (9) and `note` (2), and those two stay clearly distinct. Labels and icon shapes carry each type's meaning, so 1.4.1 is met.<br>**Suggested corrections:** give quote a neutral at the hues' lightness instead of `--secondary`, and separate abstract from info.<br>**Also record:** unknown future callout types fall back to the note hue, and the comment's word "share" would be more accurate as "similar". |

These pre-existing items stay recorded as they are: the 20×20px desktop folder toggle under 2.5.8 spacing, and Firefox, WebKit and screen-reader coverage.

## Records required at acceptance (`AGENTS.md` §7)

- **`DESIGN_PROGRESS.md`:** entries for cycles 71, 72 and 73. Each needs the files, the change, the screenshot links, the three initial assessments and the cycle 73 reassessments, the defects (with the concordance above), the D71-1 correction, the test results, this decision and the disposition of each open item.
  - Add one short-rail capture showing R1. The implementer's cycle 73 evidence covers tall windows only. Suitable sheets are listed under Evidence below, or the Responsive and Accessibility reviewer's `short73D-02.png` can be used.
- **`DESIGN_DECISIONS.md`:** the rejected cycle 71 Backlinks implementation and the reason for rejecting it. It hung only the list inside `.backlinks`, which Quartz's `div:has(> .overflow)` rule makes clip on both axes, so the fill and ring lost their left 8px and the row ended 8px short. Also record the alternatives the reviewers considered:
  - hanging the container, which moves the divider;
  - removing the hang, which loses alignment.
- **`DESIGN_SYSTEM.md`:**
  - **Callouts row (D72-1):** the arrow measures 4.28:1 in light and 6.61:1 in dark.
  - **Color section:** add the callout palette (hex values, and the tint and border derived at 6.3% and 26.7%).
  - **Rail:** the Contents heading is 16px, and the Backlinks rows hang 0.5rem like Contents.
  - **Explorer focus:** an accent ring on the toggle, folder link and file link, with system colours in forced colours.
  - **Inline code:** keep tokens whole. Lines break at spaces and hyphens, and only tokens longer than a line wrap anywhere.
- **`DESIGN_BACKLOG.md`:** cycle 74 (R1 and D3), D71-2, the Safari limitation, the palette notes and P72-1.

## Evidence (absolute paths)

Folder: `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\director\` (scripts `t1`–`t9`, JSON results, and `shots\`). Every sheet below is in its `shots` subfolder:

- **Toolbar over a diagram, A | D:**
  - `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\director\shots\t1-k8s-light-AD.png`
  - `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\director\shots\t1-k8s-dark-AD.png`
- **Inline code:**
  - `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\director\shots\t2-seh-390-light-AD.png`
  - `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\director\shots\t2-seh-390-dark-AD.png`
- **Explorer focus:**
  - `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\director\shots\t3-1440-light-AD.png`
  - `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\director\shots\t3-900-dark-AD.png`
  - `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\director\shots\t3b-390-dark-AD.png`
- **Rail at rest, hover and focus, A | D:**
  - `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\director\shots\t4-sheet-1440x900-light.png`
  - `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\director\shots\t4-sheet-1440x900-dark.png`
  - `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\director\shots\t4-sheet-1200x800-light.png`
- **R1:**
  - `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\director\shots\t4-sheet-1440x500-light.png`
  - `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\director\shots\t4-sheet-1440x900-f32-dark.png`
- **R1 with the proposed fix (A | D | D + fix):**
  - `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\director\shots\t4-fix-1440x500-light.png`
  - `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\director\shots\t4-fix-1440x900-f32-dark.png`
- **Callouts:**
  - `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\director\shots\t5-az-tip-1440-light-AD.png`
  - `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\director\shots\t5-az-tip-1440-dark-AD.png`
  - `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\director\shots\t5-amc-tip-390-dark-AD.png`
  - `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\director\shots\t5-az-note-390-light-AD.png`
- **Callout in the Search preview:**
  - `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\director\shots\t6b-preview-light-AD.png`
  - `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\director\shots\t6b-preview-dark-AD.png`
- **Forced colours:**
  - `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\director\shots\t7-forced-sitedark-oslight-AD.png`
  - and the other three `t7-forced-*-AD.png` sheets in the same folder.
- **Measurements:**
  - `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\director\t4-rail.json`
  - `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\director\t5-callouts.json`
  - `C:\Users\DEVELO~1\AppData\Local\Temp\claude\95287b2aa505362b\fdcffc11-e9c5-41da-8063-aff4e3207180\scratchpad\reviews\director\t6-surroundings.json`
  - and `t1-toolbar.json`, `t2-inline.json`, `t3-explorer.json`, `t3b-drawer.json` in the same folder.

---

**Signed:** Design Director, 10 December 2026.

- **Cycle 72:** APPROVE for local acceptance.
- **Cycle 73, carrying cycle 71:** APPROVE for local acceptance.
- **R1/D73-1:** accepted as a recorded minor regression, to be corrected in cycle 74.
