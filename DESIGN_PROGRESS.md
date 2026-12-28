# Quartz V5 design review

## Cycle 81 · Line number backgrounds

**28 December 2026.** [30 paired screenshots](design-evidence/cycle-81/README.md) · [Light](design-evidence/cycle-81/390-light-start.webp) · [Dark](design-evidence/cycle-81/390-dark-start.webp) · [Design decision](DESIGN_DECISIONS.md#cycle-81--line-number-backgrounds)

[custom.scss](quartz/styles/custom.scss) uses the code line’s background for the sticky number column and its leading border. Removing the separate tint also removes the special fill override for highlighted rows. The digits, divider, fades, copy controls and line markers retain their existing styles. The [design system](DESIGN_SYSTEM.md) records the new treatment.

### Independent assessments

Before editing, Chrome captured both the last formally accepted build and the working copy. The pairs compare the working copy with the candidate at 390 × 844, 900 × 900 and 1440 × 900 in light and pure-black dark modes. Both sides use the same articles, local fonts, scroll offsets and hover targets.

All three reviewers inspected the paired screenshots and running previews, including Home, Blog, Azure, Entra ID, Rust search, Explorer, navigation, code, graphs and transitions.

| Reviewer | Decision | Findings |
| --- | --- | --- |
| Visual Design | **APPROVE** | The continuous fill removes the strip behind the digits. The divider and marker retain hierarchy on hover and while scrolling. Surrounding prose and spacing stayed consistent. |
| Responsive and Accessibility | **APPROVE** | Digit contrast measured 5.72∶1 in light mode and 8.00∶1 in dark mode. At 200% text the digits scaled to 29px with 44px leading. Reflow, keyboard focus, forced colors and reduced motion passed. An initial tablet keypress miss did not recur in an isolated retest. |
| CSS and Quartz V5 | **APPROVE** | Sharing `--line-fill` simplifies the existing non-Mermaid screen rule. Specificity, the divider, fades, highlight marker, TX-02 Regular at 14.5px and graph colors remain intact. No new dependency or overflow. |

No implementation defect required a correction. The accessibility review flagged the previous description of the tint. The design guide now specifies a shared background.

### Validation

- Both builds emitted 818 files. All 169 generated HTML files matched after normalizing the stylesheet hash. A layout comparison with scripts and media blocked checked 464 preformatted blocks across 61 pages at each width, including 18 Mermaid sources. Block dimensions, scroll ranges, text positions and TX-02 metrics matched.
- In both themes, sampled pixels behind the numbers matched the code area on ordinary and highlighted rows at all three widths and during desktop hover. The [scrolled number column](design-evidence/cycle-81/390-dark-middle.webp) stayed fixed, with the [author’s marker](design-evidence/cycle-81/390-light-highlight-scroll.webp) visible.
- Interactive checks covered 33 code blocks and three diagrams per width and theme. Keyboard scrolling, fades, print, forced colors, resizing and the Home table passed. A clipboard stub received the same 455 characters at all three widths.
- Prettier passed on the stylesheet and evidence index. The suite passed 170 of 171 tests. The [Recent Posts assertion](quartz/components/RecentBlogPosts.test.ts) still expects Blog-only releases. The `npm run check` log matches cycle 80’s two TypeScript dependency errors in `micromorph` and `remark-parse/lib`.

### Design Director and disposition

**APPROVE the styling. Formal acceptance remains pending.** The director verified that the number column blends into each row and stays readable while scrolling. The divider, marker, hover and TX-02 metrics remain intact. All three approvals stand. No further stylesheet correction was requested. The unchanged Recent Posts and TypeScript failures keep the mandatory checks open.

## Cycle 80 · Reader Mode, search and Explorer

**28 December 2026.** [Screenshot comparisons](design-evidence/cycle-80/README.md) · [Reader Mode](design-evidence/cycle-80/1440-dark-reader-open.webp) · [Search](design-evidence/cycle-80/1440-light-search.webp) · [Explorer](design-evidence/cycle-80/390-light-explorer.webp) · [Design decisions](DESIGN_DECISIONS.md#cycle-80--reader-mode-search-and-explorer)

[custom.scss](quartz/styles/custom.scss) restores the article’s existing Table of Contents when Reader Mode hides the desktop rail. It marks the pressed book button, gives search results a distinct surface, highlights matched text and makes the current Explorer branch easier to follow. [navigationHighlights.inline.ts](quartz/components/scripts/navigationHighlights.inline.ts) adds destination labels, contextual keyboard hints, text-only excerpt decoding and a guard against accidental selection during keyboard scrolling. The [design system](DESIGN_SYSTEM.md) records the sizing and interaction rules.

### Independent assessments

Before editing, Chrome captured the last formally accepted build and the pre-edit working copy. Reviewers used paired screenshots and running previews at 390 × 844, 900 × 900 and 1440 × 900 in both light and pure-black dark modes. Coverage included Home, Blog, the nested Linux eBPF article, Azure, Reader Mode, search, Explorer, code, graph dialogs, navigation and transitions.

| Reviewer | Initial | Marker revision | Final | Findings |
| --- | --- | --- | --- | --- |
| Visual Design | **REVISE** | **APPROVE** | **APPROVE** | The folder marker touched the chevron on tablet and desktop. The correction separates them. The reviewer also spotted a pre-existing escaped quote in the new search data and verified the correction in both phone pairs. The three typefaces, spacing and theme colors retain their roles. |
| Responsive and Accessibility | **APPROVE** | **REVISE** | **APPROVE** | Extended testing at 200% text found a material keyboard regression. The final script passed eight selection and Enter checks across themes, both indexes and both motion settings. Focus, forced colors, reflow to 320px and touch targets passed. Destination labels measured 5.22∶1 light and 6.30∶1 dark against the selection fill. |
| CSS and Quartz V5 | **APPROVE** | **APPROVE** | **APPROVE** | The existing selector, theme tokens, container queries and navigation cleanup kept the changes local. The final script preserved all eight Rust highlights and reached all eight Windows results in a 480px-high window. TX-02 stayed at 14.5px. No new dependency was needed. |

### Defects and corrections

- The first shortcut strip ran 34px beyond the desktop results panel. With border-box sizing both measure 1056px at 1440px. Short and touch layouts omit the strip.
- The selected [folder marker touched the chevron](design-evidence/cycle-80/folder-detail.webp). Moving it to the row edge leaves 3px clearance in the sidebar and 13px in the phone drawer. Keyboard focus and expanded states passed for both themes at all three widths.
- At 1440 × 900 with a 32px default browser font, a stationary pointer caused the fourth Down selection to jump back to the first row. Scrolling now retains the keyboard selection until pointer movement. Both five- and six-result lists reached the last match and opened it with Enter. Hovering a different result and clicking it also worked.
- The refreshed index exposed literal character references in a [phone excerpt](design-evidence/cycle-80/390-dark-snippet.webp). The fix decodes one layer of escaping in text nodes using the existing Quartz utility. The original title, highlighted spans, slug and destination stay intact.

### Validation

- The production build emitted 818 files. After normalizing script and stylesheet hashes, 168 of 169 HTML pages matched the pre-edit build. The only content change was an independently updated eBPF draft. Its text also changed in the search index. The original index kept the five results identical in the main pairs. Separate [current results](design-evidence/cycle-80/1440-light-current-search.webp) and a second set of phone comparisons cover all six matches.
- Browser checks passed at 320, 390, 800, 801, 900, 932, 940, 1199, 1200 and 1440px, including a 932 × 425 landscape phone. Reader Mode stayed within 43rem and section jumps cleared the sticky toolbar. Tests covered tag suggestions, no results, folder and certification labels, arrow keys, Enter, Escape, search after navigation and the selected file marker. The final build uses `index-1edcbe21.css` and `postscript-622bd4a7.js`.
- Prettier passed for the stylesheet, script and evidence index. Git whitespace checks passed. The test suite passed 170 of 171 tests. The [Recent Posts assertion](quartz/components/RecentBlogPosts.test.ts) expects three Blog releases while the component also includes Projects. The two TypeScript errors in `npm run check` for `micromorph` and `remark-parse/lib` match the previous cycle’s diagnostics.

### Design Director and disposition

**APPROVE the styling. Formal acceptance remains pending.** The director confirmed the Reader Mode contents and Explorer marker clearance at all three widths in both themes, and reached all six current Rust results with a 32px browser font. All three final approvals stand. No material regression remains. The director compared the cycle 79 and 80 logs and kept acceptance pending until the mandatory Recent Posts and TypeScript checks pass.

## Cycle 79 · Code block readability

**28 December 2026.** [30 paired screenshots and two earlier trials](design-evidence/cycle-79/README.md) · [Line hover](design-evidence/cycle-79/1440-light-hover.webp) · [Scrolled phone](design-evidence/cycle-79/390-dark-highlight-scroll.webp) · [Design decisions](DESIGN_DECISIONS.md#cycle-79--code-block-readability)

[custom.scss](quartz/styles/custom.scss) adds a subtle line tint for fine pointers with hover, a tinted number column, a stronger divider and a sticky marker for author highlights. Scrolled text fades in the existing 0.5rem gap next to the line numbers. The [design system](DESIGN_SYSTEM.md) documents both edge fades. The change uses the existing Quartz markup and adds no scripts or dependencies.

### Independent assessments

Before editing, Chrome captured the last formally accepted build and the working copy including the existing right-edge code fade and archive changes. Each reviewer inspected the matching pairs and live previews at 390 × 844, 900 × 900 and 1440 × 900 in light and pure-black dark modes, and returned a fresh assessment after the corrections. Checks included Home, Blog, Azure, Entra ID troubleshooting, Explorer, search, navigation, code, graph and transitions.

| Reviewer | First review | Revised review | Findings |
| --- | --- | --- | --- |
| Visual Design | **APPROVE** | **APPROVE** | The [79-line example](design-evidence/cycle-79/1440-dark-hover.webp) is easier to follow. The 3px marker and colored numbers distinguish authored lines during hover. TX-02, syntax colors and surrounding typography held. All 27 tabbed lines sampled in Azure and MySQL retained their positions on the revised build. |
| Responsive and Accessibility | **REVISE** | **APPROVE** | The first hover tint reduced contrast on a highlighted keyword below 4.5∶1. The correction measured 4.61∶1. Doubled text at 320px reflowed without page overflow. Keyboard scrolling, Copy focus, dialog focus return, reduced motion, forced colors and print passed. |
| CSS and Quartz V5 | **REVISE** | **APPROVE** | The same contrast issue affected highlighted lines across three pages. The new mix passed on all five pages with author highlights. The scoped non-Mermaid rules preserve Quartz’s border, existing scroll behavior, selection and control positions. |

### Defects and corrections

- A transparent strip in the first local preview exposed code underneath the gutter. The solid border keeps that area opaque. The gutter stayed fixed at the start, middle and end of the scroll range.
- A scan of all pages with code detected 3px changes in scroll width on 20 blocks at 390px and 18 at each larger width. Restoring the original border and overlapping it with the sticky number preserved tab positions. The repeated scan found no differences.
- The first 7% gray hover mix reduced contrast for a pink keyword on Blog 0053, first block, line 75. The revised stylesheet mixes 5% gray in dark mode and lightens the row in light mode. Hover tests on all 76 author-highlighted lines measured minimum syntax contrast of 4.61∶1 dark and 6.00∶1 light. The measurements cover these lines only.

### Validation

- The production build emitted 818 files. All 169 HTML files matched the pre-edit output after normalizing the stylesheet hash. A layout comparison with external scripts and media blocked checked all 460 preformatted blocks across 61 pages at 390, 900 and 1440px. Block sizes, scroll widths, text positions and TX-02 metrics matched, including 18 Mermaid blocks in their source state.
- Interactive checks in both themes covered 29 ordinary code blocks and three diagrams at each width. Nine single commands and ten titled examples were included. One parallel ArrowRight check timed out. The foreground rerun passed at all six settings, scrolling 40px each time. The right fade, resize behavior and Home table checks passed. A clipboard stub received all 455 characters at each width.
- Prettier passed on the stylesheet and screenshot index. Git whitespace checks passed. As before, `npm test` passed 170 of 171 tests. The [Recent Posts test](quartz/components/RecentBlogPosts.test.ts) still expects Blog-only results. `npm run check` reported the same `micromorph` and `remark-parse/lib` type errors.

**Design Director — revised styling approved, formal acceptance pending.** The director checked all three builds at 390, 900 and 1440px in both themes. The review confirmed 4.61∶1 contrast for the corrected dark keyword, matching text positions and scroll ranges, and a visible marker throughout hover and scrolling. All three revised approvals stand. No material regression or additional CSS correction remains. The baseline Recent Posts assertion and two TypeScript errors keep the mandatory gate open.

## Cycle 78 · Reading and browsing

**28 December 2026.** [42 paired screenshots](design-evidence/cycle-78/README.md) · [Archive at 496px](design-evidence/cycle-78/496-light-blog.webp) · [Contents on a phone](design-evidence/cycle-78/390-dark-contents.webp) · [Design decisions](DESIGN_DECISIONS.md#cycle-78--reading-and-browsing)

[custom.scss](quartz/styles/custom.scss) now stacks archive metadata through a 34rem listing width. Wider rows use the first line of a wrapped tag for alignment. Hovering a link highlights the row, and the article title gains an underline on hover or keyboard focus. Article titles and H2s use the existing balanced heading style. The gap between consecutive paragraphs scales from 1.15rem to 1.375rem. The inline Table of Contents has more room, deeper indentation, a current-section marker, inset focus rings and a bottom fade that clears at the end. The [design system](DESIGN_SYSTEM.md) records these changes.

### Independent assessments

All three reviewers independently inspected the paired screenshots and live Chrome previews at 390, 900 and 1440px in light and pure-black dark modes. They checked Home, Blog, the Azure article, Search, Explorer, Contents, code, graph and transitions. Reviewers also inspected the archive at 496px and around the new breakpoint.

| Reviewer | Decision | Findings |
| --- | --- | --- |
| Visual Design | **APPROVE** | The balanced [Azure title](design-evidence/cycle-78/390-light-article.webp) keeps “Machine Configuration” together. Shorter phone gaps preserve paragraph separation. Source Serif 4, SN Pro and TX-02 keep their roles. The return to three columns at 593px adds line breaks without clipping. No visual correction requested. |
| Responsive and Accessibility | **APPROVE** | All 14 Contents links were keyboard reachable. The marker’s contrast measured 5.26∶1 in light mode and 8.51∶1 in dark. Forced colors removed the fade. Simulated zoom at 720 × 450 and 320 × 225, and a doubled default font at four widths, showed no clipped text or horizontal page overflow. Native zoom was not tested. |
| CSS and Quartz V5 | **APPROVE** | A shared Sass threshold keeps the listing queries aligned. Existing Quartz state drives the marker. Tag previews keep their grid. Graph colors, 14.5px TX-02 with 22px leading, focus restoration and reduced motion held. No new dependencies. |

The first light phone Blog screenshot caught the Explorer drawer in motion. The accessibility reviewer checked the [replacement capture](design-evidence/cycle-78/390-light-blog.webp) after the drawer settled. No stylesheet revision was needed.

### Validation

- Before editing, Chrome captured both the last accepted implementation and the working tree with the existing code fade. The compared pages had identical HTML after normalizing asset references. The same content, themes, sizes and fonts were used for the new captures. Graph checks used the cached D3 and Pixi scripts.
- The working-tree and candidate builds each emitted 818 files. All 169 HTML paths and contents matched after normalizing the stylesheet hash. A fresh production build after formatting emitted the same CSS as the candidate.
- At 496px the number of wrapped headlines fell from 53 to 9 of 59. At 592px the 544px listing still stacks metadata. At 593px the 545px listing resumes three columns, with 41 titles wrapping in both builds. [Desktop link hover](design-evidence/cycle-78/1440-dark-hover.webp) and keyboard focus both underline the title. Empty space keeps the page background.
- At 390px, the [Home paragraph gap](design-evidence/cycle-78/390-light-home.webp) went from 22px to 19.1px. It remained 22px at 900px and 1440px. Fully visible Azure Contents links increased from seven to nine at 390px and from nine to twelve at 900px.
- A separate layout scan with scripts, images and media blocked checked 168 non-redirect pages at 320, 496, 593 and 1440px. All 672 visits returned HTTP 200. No document overflow, overflowing title or H2 box, or overlapping listing links and dates appeared.
- The stylesheet and evidence index passed Prettier. Git whitespace checks passed. On both builds `npm test` passed 170 of 171 tests. [RecentBlogPosts.test.ts](quartz/components/RecentBlogPosts.test.ts) expects only Blog entries while [the component](quartz/components/RecentBlogPosts.ts) also includes Projects. Both `npm run check` runs reported the same declaration errors for `micromorph` and `remark-parse/lib`.

**Design Director — styling approved, formal acceptance pending.** The director compared the paired screenshots and live previews at 390, 496, 592, 593, 900 and 1440px. All three assessments stand. The extra wrapping above 34rem matches the previous layout there. No material styling regression or outstanding CSS correction was identified. The existing automated check failures keep the acceptance gate open.

## Cycle 77 · Right-edge code fade

**27 December 2026.** [Twelve paired screenshots](design-evidence/cycle-77/README.md) · [Dark phone](design-evidence/cycle-77/390-dark-scroll.webp) · [Light desktop](design-evidence/cycle-77/1440-light-scroll.webp) · [Decision record](DESIGN_DECISIONS.md#cycle-77--right-edge-code-fade)

The cycle 76 shadow left the glyphs cut off at the panel boundary. [custom.scss](quartz/styles/custom.scss) now fades the final 28px of visible code into its own panel. [The scroll script](quartz/components/scripts/scrollableTables.inline.ts) shares the table measurement and observes both the viewport and code width. The fade narrows with the remaining distance, then clears. Headers, borders, controls, scrollbars and Mermaid diagrams stay outside the mask. [The design system](DESIGN_SYSTEM.md) documents this exception to full-opacity code.

### Independent assessments

The reviewers inspected the paired images and both live Chrome previews independently at 390, 900 and 1440px in light and pure-black dark modes. They covered Home, Blog, the Azure article and surrounding content, Explorer, Search, code, graph and transitions.

| Reviewer | Decision | Findings |
| --- | --- | --- |
| Visual Design | **APPROVE** | The stripe across empty rows is gone and the final quote is fully legible. The panel colors, hierarchy, controls and TX-02 metrics hold. Chrome rasterized some phone glyphs differently in both themes, including at the end. No loss of readability. The design system wording was updated. |
| Responsive and Accessibility | **APPROVE** | Keyboard scrolling exposed all text at full contrast. Focus, zoom, 320px reflow, forced colors and reduced motion passed. Line numbers retained contrast of 5.72∶1 light and 8.00∶1 dark. The small phone antialiasing difference required no correction. |
| CSS and Quartz V5 | **APPROVE** | The scoped rule preserves specificity, the site fonts and the theme palette. Shared measurements, Quartz navigation cleanup, dynamic insertion, Reader Mode and table accessibility held. The cue needs JavaScript. Native scrolling remains available without it. The requested documentation correction is complete. |

### Validation and disposition

The two production builds emitted 818 files each. All 169 HTML paths and 460 preformatted blocks matched. The paired Azure captures retained the same code widths, fonts and scroll ranges. With 14px left to scroll, the fade measured 14px. At the end the mask was absent.

At each size in both themes, tests checked 29 code blocks including nine single commands, ten titled blocks and one with highlighted lines, plus three Mermaid diagrams. Fitting blocks stayed clear. Scroll tests included 34, 17, 4 and 0px remaining where the range allowed. ArrowRight moved 40px. Forced colors and print had no mask. Resizing switched the first Azure example between fitting and overflowing. A browser clipboard stub received the same 455 characters at all three widths. Home table widths, offsets and masks matched at four scroll positions in both builds.

Prettier passed on the changed SCSS and TypeScript. Git whitespace checks passed. The test suite passed 170 of 171 tests. The existing [Recent Posts test](quartz/components/RecentBlogPosts.test.ts) still expects Blog-only results. The two previously recorded dependency diagnostics for `micromorph` and `remark-parse/lib` remain in `npm run check`.

**Design Director — styling approved, formal acceptance pending.** The director inspected all twelve pairs and both previews at the three widths in both themes. No material regression or stylesheet revision was identified. The unrelated Recent Posts failure keeps the mandatory test gate open.

## Cycle 76 · Code block scroll shadow

**27 December 2026.** [Paired screenshots](design-evidence/cycle-76/README.md) · [Phone scroll positions](design-evidence/cycle-76/390-dark-scroll.webp) · [Desktop article](design-evidence/cycle-76/1440-dark.webp)

The right edge of overflowing code brightened to gray on the dark panel. [custom.scss](quartz/styles/custom.scss) now sets `--code-scroll-shadow` to black in dark mode and keeps the existing gray mix in light mode. The local layer still covers the shadow when all the code fits or the reader reaches the end. The change preserves the 1rem width, sticky numbers, copy controls and Mermaid exclusion.

### Independent assessments

Each reviewer examined both production previews and the twelve paired screenshots independently. They checked Home, Blog, the Azure article, search, Explorer, code, graph and navigation transitions at 390, 900 and 1440px in both themes.

| Reviewer | Decision | Findings |
| --- | --- | --- |
| Visual Design | **APPROVE** | The bright stripe is gone. The subtler shadow clears at the last column. TX-02, serif hierarchy, gutters, controls, graph colors and light mode retained their appearance. No visible regression. |
| Responsive and Accessibility | **APPROVE** | Sampled text contrast was at least 7.16∶1 over the fade. The decorative cue has less contrast with the panel, a discoverability tradeoff. Keyboard panning, focus, 200% text at 320px, forced colors and reduced motion passed. No blocked content. |
| CSS and Quartz V5 | **APPROVE** | The token follows the existing theme cascade without adding specificity or dependencies. Search previews, print, code weights, scroll ranges and motion preferences held. No material defect. |

### Validation and disposition

Both builds emitted 818 files. The 169 HTML paths matched. One of 459 preformatted blocks changed between builds in the in-progress eBPF article. The Azure comparison used identical content. All nine light-mode code captures matched pixel for pixel. In dark mode the edge sample changed from `#3f3f3f` to `#010101` at the start and middle, then returned to `#101010` at the end. At fractional widths the inner edge of the cover differed from the panel by one RGB level. Switching from dark to light mid-scroll could shift the horizontal position on tablet and desktop in both builds.

Headless Chrome checks covered 28 ordinary blocks and three Mermaid diagrams at each width. The code used TX-02. ArrowRight moved 40px. Print and forced colors omitted the gradient. The graph used cached copies of the site's D3 and Pixi scripts. No reviewer requested a correction or rejected a proposal.

Prettier passed on the stylesheet and Git found no whitespace errors in the changes. `npm test` passed 170 of 171 tests. The [Recent Posts test](quartz/components/RecentBlogPosts.test.ts) also failed on an unmodified copy of commit `4d9dd9a`. Its expected list contains only Blog entries, while [the component](quartz/components/RecentBlogPosts.ts) now includes Projects. The two previously documented dependency errors for `micromorph` and `remark-parse/lib` still stop `npm run check`.

**Design Director — styling approved, formal acceptance pending.** The director independently confirmed the fade, scroll ranges, light mode and TX-02 across all twelve pairs and both previews. No stylesheet revision is needed. The existing Recent Posts test failure keeps the mandatory test gate open.

## Cycle 75 · Article images and missing pages

**13 December 2026.** [Screenshot index](design-evidence/cycle-75/README.md) · [Decision record](DESIGN_DECISIONS.md#cycle-75--article-images-and-missing-pages)

The accepted baseline and both candidate builds include the same local RSYSLOG edits. The 54 baseline pairs cover nine pages at 390, 900 and 1440px in light and pure-black dark modes. Twelve additional captures show expanded images. Eight pairs compare the first candidate with the corrected focus and short-screen states.

- [quartz.ts](quartz.ts) registers the [image transformer](quartz/plugins/transformers/imageDimensions.ts). It reads metadata from known local assets using the existing Sharp dependency. The [tests](quartz/plugins/transformers/imageDimensions.test.ts) cover relative and absolute paths, automatic and authored sizes, percentage styles, missing files and external sources. [custom.scss](quartz/styles/custom.scss) preserves proportions.
- [navigationHighlights.inline.ts](quartz/components/scripts/navigationHighlights.inline.ts) registers article images with the [existing viewer](quartz/components/scripts/mermaidViewer.ts). The [mailbox article](content/Blog/0011%20Dynamic%20Group%20for%20Shared%20Mailboxes.md) gains a description, and its transparent illustration has a [dark backing in light mode](design-evidence/cycle-75/mailbox-390-light.webp).
- Corrected the links in Blog 0009 and Exploit Development 0003. Removed the unavailable article from the related lists in Blog 0018 and 0052. The two remaining reciprocal links work. The [404 component](quartz/components/pages/404.tsx) keeps Quartz’s case recovery script and adds the blog archive alongside Home. Its [layout](design-evidence/cycle-75/404-1440-light.webp) follows the reading measure.

### Independent assessments

Each reviewer examined the paired screenshots and isolated production previews independently, then retested the revision. Checks included Home, Blog, 404, mailbox, tutorial, RSYSLOG, search, navigation, graph, code, theme and page transitions.

| Reviewer | First candidate | Corrected candidate |
| --- | --- | --- |
| Visual Design | **APPROVE** at 390, 900 and 1440px in both themes. Improved diagram contrast and 404 hierarchy. An extra touch cue was optional. | **APPROVE**. Confirmed the focus ring, visible controls and preserved serif hierarchy and TX-02. The compact shared controls stay within the visual scope. |
| Responsive and Accessibility | **REVISE**. The ordinary image frame obscured keyboard focus, a material defect. At 320 × 320 with doubled text, wrapped controls left no image height. | **APPROVE**. At 320–1440px, both themes retained visible focus after Escape. Both viewers kept 117px of drawing height with doubled text. Reflow, reduced motion, activation, zoom, pan and return passed. |
| CSS and Quartz V5 | **REVISE**. Equal specificity let the later decorative frame override the focus ring. The transformer preserved authored dimensions and avoided new dependencies. | **APPROVE**. Moving the rule restored the 2px accent ring at a 3px offset without raising specificity. The scoped compact margins and minimum surface preserve both viewers, graph colors and typography. |

The first candidate was returned for revision. The correction moved the [focus rule](design-evidence/cycle-75/ring-390-light.webp) below the normal outline, reserved a 96px minimum viewing area and allowed scrolling if the [short-screen controls](design-evidence/cycle-75/short-dark.webp) need extra room.

### Validation and disposition

Each production build emitted 807 files. All 164 HTML paths and 450 preformatted blocks matched. Of 2,966 internal links in main content, four paths were broken initially. All 2,965 final links have local destinations. The test checked paths, excluding external links and fragment targets.

All 383 image occurrences on 57 pages have numeric dimensions. The 378 generated pairs matched source metadata, and five authored IACS tags were byte-identical. An isolated article-column comparison at all three widths found no rendered size difference above 1px. Holding then releasing the image requests for the mailbox, ten-image tutorial, IACS and SVG articles moved the footer by 0px at both 390 and 1440px. The tutorial previously shifted by 1,730 and 3,494px respectively.

All 171 tests passed on both candidates. Prettier passed for the changed TypeScript and SCSS. The source diff passed whitespace checks. TypeScript reported only the previously documented dependency issues in `micromorph` and `remark-parse/lib`. Browser checks used Brave with Chromium 159 and emulated viewports. Physical devices, screen readers and other browser engines were outside this cycle.

**Design Director — ACCEPT.** The revised build received three approvals. The director independently confirmed the unchanged mailbox dimensions, legible light-mode labels, focus after Escape, usable 117px viewer at doubled text size and consistent 404 recovery links. No material regression remained. A more visible touch cue and additional editorial descriptions are optional follow-ups.

## Cycle 74 · Navigation, code and search

**Accepted on 13 December 2026.** [All 56 paired screenshots](design-evidence/cycle-74/README.md) show the earlier build on the left and the reviewed build on the right. Both builds include the same local RSYSLOG edits.

- [custom.scss](quartz/styles/custom.scss) gives the [short rail](design-evidence/cycle-74/one1440-dark-backlinks.webp) room for both focus rings, unifies navigation accents, increases folder targets to at least 24px and shares the rail spacing and control radius. A [code scroll shadow](design-evidence/cycle-74/two390-light-code.webp) clears at the last column. The certification table now has one style owner. [Home](content/index.md) retains its markup and text.
- [navigationHighlights.inline.ts](quartz/components/scripts/navigationHighlights.inline.ts) and the stylesheet use the same phone boundaries for Explorer, Search and the graph. [Landscape phones](design-evidence/cycle-74/one844-light.webp) use the [drawer](design-evidence/cycle-74/one844-dark-drawer.webp). At 844 × 390 the article grew from 585 to 688px wide and the tree from 77 to 175px tall.
- [mermaidViewer.ts](quartz/components/scripts/mermaidViewer.ts) draws [static diagrams in Search](design-evidence/cycle-74/home900-dark-diagram.webp) and keeps the source readable if loading fails. Before review, browser checks caught a missing landscape menu stroke and clipped node labels. The corrected build sets the stroke, loads TX-02 before measurement and requests SVG flowchart labels. [Decision record](DESIGN_DECISIONS.md#cycle-74--navigation-code-and-search)

### Independent assessments

Each reviewer inspected live production previews and paired captures in both themes, including Home, Blog, both RSYSLOG articles, navigation, search, code, graphs and layout changes. Initial decisions were collected separately.

| Reviewer | Decision | Findings |
| --- | --- | --- |
| Visual Design | **APPROVE** | Across 64 checks at 390, 844, 900 and 1440px, plus 1440 × 500 focus checks, the new drawer, shared radius and accent preserved alignment, serif hierarchy, SN Pro navigation and TX-02. No page overflow or missing diagram labels. Extra wrapping in narrow Explorer rows was a minor tradeoff. Recheck the drawer when upgrading Explorer. |
| Responsive and Accessibility | **APPROVE** | Checked 320–1440px, 32px default text, forced colors, reduced motion, rotation, keyboard panning, Tab, Escape and focus return. Both 8px and 16px clips were resolved. Backlinks focus contrast measured 5.77:1 light and 10.65:1 dark. Shared sizing and layout rules kept controls legible. No material defect. |
| CSS and Quartz V5 | **APPROVE** | At 390, 844, 900, 1200 and 1440px, the graph, reader mode, sticky gutter, fonts and both palettes held. Home table width stayed 785px. The preview rendered RSYSLOG and six Azure diagrams. No additional dependency or important declaration. Low maintenance risk from the pinned renderer URL. The requested aligned search captures were repeated with the preview block at the same height. |

### Validation and disposition

Both isolated Quartz production builds emitted 807 files. All 164 HTML paths matched and 450 preformatted blocks were byte-identical. All 169 unit tests passed. Prettier passed on the changed SCSS and TypeScript, and the source diff passed whitespace checks. TypeScript still reports the baseline dependency diagnostics for `micromorph` and `remark-parse/lib`. No new diagnostics appeared.

Brave (Chromium 159) showed both focused lists inside the scrollport at 1200 × 512 and 1440 × 512, 500 and 400 in both themes. With reduced motion, touch tests crossed the 800/801, 1000/1001 and 500/501 boundaries, opened the drawer, verified background isolation and returned focus with Escape. An initial background-tab resize check was repeated in the foreground so the browser dispatched media changes before measurement. Physical devices, screen readers and other browser engines were outside this cycle.

**Design Director — ACCEPT.** Independent checks confirmed the wider landscape article, complete rail outlines, all four diagram labels, motion preference and keyboard behavior. No material regression remained. The larger folder targets justify occasional extra wrapping. Recheck the Explorer and Mermaid integrations when upgrading plugins.

## Cycles 71–73 · Review fixes and callout palette

A December stylesheet review found three defects and two inconsistencies. All changes are in [custom.scss](quartz/styles/custom.scss):

- **Diagram controls.** A Mermaid block isolates its stacking like a code figure, so Copy and Expand pass beneath the sticky phone toolbar. They no longer cover Search, the theme toggle and Reader mode or take their taps.
- **Inline code.** Inline code in prose no longer breaks between arbitrary characters. An identifier moves to the next line whole, and only a token longer than the line breaks.
- **Explorer focus.** Keyboard focus belongs to each folder toggle, folder link and file link. Each draws the same accent ring inside its box, and the system focus color in forced colors. The former rule targeted the row container, which never receives focus.
- **Right rail.** On desktop, the Contents heading uses the 16px size of the other rail headings, and Backlinks hangs its row fill like Contents, so both lists start at the heading's text edge.
- **Callouts.** They take a palette at the lightness and chroma of the warm reference accents.

[Design system](DESIGN_SYSTEM.md#type-and-measure) · [Decisions](DESIGN_DECISIONS.md#review-fixes-and-callout-palette) · [Independent assessments](design-evidence/review-fixes/reviews.md) · [Director's decision](design-evidence/review-fixes/director.md) · [Checks and final run](design-evidence/review-fixes/checks.md)

| Cycle | Files and changes | Independent findings |
| --- | --- | --- |
| 71 | [custom.scss](quartz/styles/custom.scss): `isolation: isolate` on Mermaid blocks; `word-break: break-all` removed from prose inline code; the Explorer focus ring moved onto the focusable controls; the desktop Contents heading set to `--control-text-size`; the Backlinks list hung 0.5rem on desktop. | Visual Design **REVISE**, Responsive and Accessibility **REVISE**, CSS and Quartz V5 **REVISE**. All three approved the first three changes and the heading. Each independently reproduced the same defect: Quartz's base rule `div:has(> .overflow)` made the Backlinks container clip horizontally, so a hovered or focused backlink lost the left 8px of its fill and ring and ended 8px short. The resting-state captures had missed it. |
| 72 | [custom.scss](quartz/styles/custom.scss): callout hues at the lightness and chroma of the warm reference accents. Tint and border derive from each hue at Quartz's former strengths. Quote takes the secondary ink instead of Note's blue. | All three **APPROVE**. Minor notes concern unpublished types only: Quote is the heaviest box and neighboring hues sit closer. The fold-arrow figures in the design system needed updating. |
| 73 | [custom.scss](quartz/styles/custom.scss): the desktop Backlinks container keeps only its vertical clip, and the hung list widens by its hang. The SVG folder toggle opts into forced colors. | All three **APPROVE**. Their cycle 72 approvals hold on the final build. |

Each cycle 71 pair shows the accepted cycle 70 build on the left and cycle 71 on the right. Explorer sheets stack the folder toggle, folder link and first file link.

| Viewport | Diagram controls | Inline code | Explorer focus | Right rail |
| --- | --- | --- | --- | --- |
| Phone, 390 × 844 | [Light](design-evidence/review-fixes/diagram-390-light.webp) · [Dark](design-evidence/review-fixes/diagram-390-dark.webp) | [Light](design-evidence/review-fixes/inline-390-light.webp) · [Dark](design-evidence/review-fixes/inline-390-dark.webp) | [Light](design-evidence/review-fixes/focus-390-light.webp) · [Dark](design-evidence/review-fixes/focus-390-dark.webp) | [Light](design-evidence/review-fixes/rail-390-light.webp) · [Dark](design-evidence/review-fixes/rail-390-dark.webp) |
| Tablet, 900 × 900 | [Light](design-evidence/review-fixes/diagram-900-light.webp) · [Dark](design-evidence/review-fixes/diagram-900-dark.webp) | [Light](design-evidence/review-fixes/inline-900-light.webp) · [Dark](design-evidence/review-fixes/inline-900-dark.webp) | [Light](design-evidence/review-fixes/focus-900-light.webp) · [Dark](design-evidence/review-fixes/focus-900-dark.webp) | [Light](design-evidence/review-fixes/rail-900-light.webp) · [Dark](design-evidence/review-fixes/rail-900-dark.webp) |
| Desktop, 1440 × 900 | [Light](design-evidence/review-fixes/diagram-1440-light.webp) · [Dark](design-evidence/review-fixes/diagram-1440-dark.webp) | [Light](design-evidence/review-fixes/inline-1440-light.webp) · [Dark](design-evidence/review-fixes/inline-1440-dark.webp) | [Light](design-evidence/review-fixes/focus-1440-light.webp) · [Dark](design-evidence/review-fixes/focus-1440-dark.webp) | [Light](design-evidence/review-fixes/rail-1440-light.webp) · [Dark](design-evidence/review-fixes/rail-1440-dark.webp) |

The cycle 73 sheets compare the accepted build, cycle 71 and the final build from left to right. Rows show the right rail at rest, with forced `:hover` and with keyboard focus. The forced-color sheet shows the focused folder toggle for each combination of site theme and system palette. The short-window sheets come from the Design Director. They show the accepted build, the final build and the proposed cycle 74 correction.

| Desktop window | Right rail, light | Right rail, pure black |
| --- | --- | --- |
| 1200 × 900 | [Sheet](design-evidence/review-fixes/cycle-73/rail-1200-light.webp) | [Sheet](design-evidence/review-fixes/cycle-73/rail-1200-dark.webp) |
| 1440 × 900 | [Sheet](design-evidence/review-fixes/cycle-73/rail-1440-light.webp) | [Sheet](design-evidence/review-fixes/cycle-73/rail-1440-dark.webp) |
| 1920 × 1080 | [Sheet](design-evidence/review-fixes/cycle-73/rail-1920-light.webp) | [Sheet](design-evidence/review-fixes/cycle-73/rail-1920-dark.webp) |
| Short windows (R1) | [1440 × 500](design-evidence/review-fixes/cycle-73/short-rail-1440x500-light.webp) | [1440 × 900, 32px default font](design-evidence/review-fixes/cycle-73/short-rail-1440x900-font32-dark.webp) |
| Forced colors | [Folder toggle](design-evidence/review-fixes/cycle-73/forced-toggle.webp) | |

Each cycle 72 pair shows cycle 71 on the left and cycle 72 on the right. The published site uses only Note and Important (tip). The fixture sheets inject Quartz's own markup for all 13 types and a folded callout.

| Viewport | Note | Important | Folded Important |
| --- | --- | --- | --- |
| Phone, 390 × 844 | [Light](design-evidence/callout-palette/note-390-light.webp) · [Dark](design-evidence/callout-palette/note-390-dark.webp) | [Light](design-evidence/callout-palette/tip-390-light.webp) · [Dark](design-evidence/callout-palette/tip-390-dark.webp) | [Light](design-evidence/callout-palette/folded-390-light.webp) · [Dark](design-evidence/callout-palette/folded-390-dark.webp) |
| Tablet, 900 × 900 | [Light](design-evidence/callout-palette/note-900-light.webp) · [Dark](design-evidence/callout-palette/note-900-dark.webp) | [Light](design-evidence/callout-palette/tip-900-light.webp) · [Dark](design-evidence/callout-palette/tip-900-dark.webp) | [Light](design-evidence/callout-palette/folded-900-light.webp) · [Dark](design-evidence/callout-palette/folded-900-dark.webp) |
| Desktop, 1440 × 900 | [Light](design-evidence/callout-palette/note-1440-light.webp) · [Dark](design-evidence/callout-palette/note-1440-dark.webp) | [Light](design-evidence/callout-palette/tip-1440-light.webp) · [Dark](design-evidence/callout-palette/tip-1440-dark.webp) | [Light](design-evidence/callout-palette/folded-1440-light.webp) · [Dark](design-evidence/callout-palette/folded-1440-dark.webp) |
| All types, 900 | [Light](design-evidence/callout-palette/fixture-900-light.webp) · [Dark](design-evidence/callout-palette/fixture-900-dark.webp) | | |

Every candidate build emitted 805 files. All 169 unit tests and changed-source formatting passed. The type check reports the same two declaration errors as the baseline, for `micromorph` and `remark-parse/lib`. Results by change:

- **Diagram controls.** With a diagram's controls under the phone toolbar at 390 × 844 and 740 × 360, a tap reached the diagram in the baseline and the toolbar afterwards. This held in both themes on all three diagram articles.
- **Inline code.** Across the 63 pages with inline code in prose, mid-token splits fell to zero: from 178 at 320px, 182 at 390px, 70 at 900px and 80 at 1440px. Code extending past the column edge fell from 22 to zero at 900 and 1440px. Changed pages grew by a median 1.2–2.1% of prose height, at most 130px at 320px.
- **Callouts.** Across all 13 types, the lowest title contrast rose from 5.01:1 to 5.72:1 in light mode and from 7.73:1 to 9.20:1 in dark mode. Fold arrows rose from 3.40:1 to 3.73:1 and from 5.20:1 to 6.11:1.
- **Forced colors.** The Explorer toggle takes the same system ring as the links under both system palettes. The baseline drew a near-black ring that disappeared on a dark system canvas.

At the owner's request, the review closed without a further cycle. A final run compared the accepted and final builds on all 162 regular pages at 390, 900 and 1440px. Every difference fell within the intended work: inline code and the reflow of the paragraphs that contain it, the desktop right rail, and callout colors. On the final build, all 115,898 text runs per theme met WCAG AA in both light and pure-black dark. No page scrolled horizontally, no inline token split mid-word, and no inline code crossed the column edge. A fresh production build from the working tree emitted 805 files with stylesheets byte-identical to the reviewed build.

| Independent review | Cycles 71 and 72 | Cycle 73 reassessment |
| --- | --- | --- |
| Visual Design | **REVISE** cycle 71, **APPROVE** cycle 72. Toolbar controls kept their own taps, inline code split far less often, and Explorer and Contents shared one ring. Home, Blog and tag pages were pixel-identical. Demonstrated D71-1 at 1280, 1440 and 1920 in both themes. The palette fits the ivory and black surfaces, with titles at least 5.7:1 and 9.2:1. | **APPROVE.** Backlinks rows match Contents on both edges at 1200–1920 in both themes. Fourteen injected backlinks scrolled as before. The forced-color ring measured 14–15:1 in all four combinations. Sixty of 66 full-page captures were pixel-identical to cycle 72; the other six were explained. |
| Responsive and Accessibility | **REVISE** cycle 71, **APPROVE** cycle 72. No horizontal scroll or overflowing code across 161 pages at 390px, at 320px with 200% text, or with increased text spacing. The Explorer ring measured 6.31:1 light and 12.36:1 dark. Reproduced D71-1 at 1200, at 1440 × 480 and at 200% text. Callout titles measured at least 5.74:1 and 9.16:1, and fold arrows at least 3.74:1 and 6.09:1. | **APPROVE.** The original Shift+Tab reproduction now shows a four-sided ring in both themes. Long lists still scroll, and a tap inside the hang reaches the link. The forced-color ring measured at least 14.37:1. R1 remains, minor: the rail still clips the hang where the whole rail scrolls. |
| CSS and Quartz V5 | **REVISE** cycle 71, **APPROVE** cycle 72. Copy and Expand no longer paint over the toolbar, and the viewer still returns focus. No prose overflowed. Reproduced D71-1 on the device-control article. The palette rule is unlayered and covers all 13 types. Unknown types fall back to Note. Print and forced colors match the baseline. | **APPROVE.** Zero clipping at every height above 32rem from 1200 to 1920px. Scroll offsets after each Tab were identical across builds, and the rule switches on exactly at 1200px. All 90 callout measurements matched cycle 72. Recorded D73-1, the short-window clipping, with a tested follow-up. |
| Design Director | **APPROVE for local acceptance** of cycle 72, and of cycle 73 carrying cycle 71. Cycle 71 alone keeps its **REVISE**. The Director compared the accepted and final builds at 390, 900 and 1440px in both themes. Touch taps on Search and the theme toggle opened the diagram viewer before and work now. On six articles, prose code broke mid-token 27 times at 390px before and once after; the remaining case is a log path longer than the line. Explorer rings are uniform and unclipped, and Backlinks rows match Contents at normal heights. Home, Blog, tags, Search and the graph are unchanged. The Director resolved a disagreement over short-window rings in favor of R1, and accepted the quieter Important callout as within editorial scope. | |

| Defect | Severity | Disposition |
| --- | --- | --- |
| D71-1 · Backlinks hang clipped at normal heights | Material | Resolved in cycle 73 |
| Forced-color ring on the SVG folder toggle | Minor, pre-existing | Resolved in cycle 73 |
| R1 / D73-1 · Backlinks clipped where the whole rail scrolls (32rem or less, including 1440 × 900 with a 32px default font) | Minor regression | Open. The Director scheduled the rail-level correction as the next styling cycle (74). [Backlog](DESIGN_BACKLOG.md) |
| D3 · Contents clipped in the same mode | Minor, pre-existing | Open, closed by the same correction |
| D71-2 · Backlinks hover and focus use the secondary ink, Contents the accent | Minor, pre-existing | Backlog |
| D72-1 · Design-system callout figures and palette | Minor, documentation | Resolved at acceptance |
| Unpublished callout types: heavy Quote; close abstract/info, note/abstract and tip/success; question and warning close under simulated deuteranopia | Minor | Backlog, before any of these types is published |
| Safari before 16 ignores `overflow: clip`, so the Backlinks hang loses its left 8px there | Limitation | Backlog validation row |
| P72-1 · Important reads quieter | Preference | Accepted |

Disposition: cycles 72 and 73 are accepted for local use. Testing used Chromium only; Firefox, WebKit, native Safari and screen readers were not available.

## Cycle 70 · Line numbers on every code block

Single commands now share the gutter and text alignment of multiline examples. Removing the two one-line exceptions in [custom.scss](quartz/styles/custom.scss) restores Quartz’s existing counter and row inset. In the [site configuration](quartz.ts), unlabelled Markdown code enters the same highlighter as plain text. This gives terminal output a numbered row for each line and the usual copy control. [Design system](DESIGN_SYSTEM.md#type-and-measure) · [Rejected fallback and correction](DESIGN_DECISIONS.md#default-numbering-for-code-blocks)

The following pairs show the same Kubernetes command and surrounding terminal output before the change on the left and after it on the right.

| Viewport | Light | Pure-black dark |
| --- | --- | --- |
| Phone, 390 × 844 | [Pair](design-evidence/line-numbers/390-light.webp) | [Pair](design-evidence/line-numbers/390-dark.webp) |
| Tablet, 900 × 900 | [Pair](design-evidence/line-numbers/900-light.webp) | [Pair](design-evidence/line-numbers/900-dark.webp) |
| Desktop, 1440 × 900 | [Pair](design-evidence/line-numbers/1440-light.webp) | [Pair](design-evidence/line-numbers/1440-dark.webp) |

Both production builds emitted 805 files. A comparison of 58 pages confirmed the code text and all 11 Mermaid sources. Chromium found numbered gutters on all 7,375 rows across 433 code blocks, including 69 single-line commands and six formerly unlabelled blocks. The copy button returned `kubectl get svc` verbatim. The six formerly plain blocks now omit the renderer-added terminal newline when copied, consistent with the highlighted fences. A separate Markdown fixture produced the labels 1, 20–22 (including a blank line), and 1 across an unlabelled command, a custom start and a titled command. All 169 unit tests and changed-source formatting passed. The repository type check reports the same two dependency declaration errors as the baseline, for `micromorph` and `remark-parse/lib`.

| Independent review | Decision and evidence |
| --- | --- |
| Visual Design | **APPROVE.** The one-line command, multiline YAML and terminal output share a text edge at x=60, 264 and 424px on phone, tablet and desktop. Copy clears the first line of the plain output on the phone. Reviewed all six pairs, both palettes, TX-02 typography, mobile Explorer, Home graph, Search, Blog, article navigation and Back. |
| Responsive and Accessibility | **APPROVE.** At 320px with 200% text, the long command scrolled internally to its last character and Copy remained reachable. Keyboard activation copied the command and multiline output. Number contrast measured 5.72:1 in light mode and 8.00:1 in dark mode. Tested focus return and motion preference changes across the same site surfaces in both builds. |
| CSS and Quartz V5 | **APPROVE.** Single commands, multiline code and plain text share the base counter, zero row-start padding and TX-02 at 14.5px. Verified authored numbering, inline code, Mermaid SVG, theme switching and navigation in both builds. The change reuses the existing highlighter and introduces no runtime dependency. |
| Design Director | **APPROVE for local acceptance.** Independently reviewed the source, all six screenshot pairs and both Kubernetes previews at 390, 900 and 1440px. Confirmed the shared gutter, plain-text numbering, copy placement, diagram markup and viewport fit. Accepted the corrected implementation with the two pre-existing type-check errors recorded separately. |

## Cycle 69 · Original Mermaid scale on opening and reset

Expand and Reset center the drawing at the size it has in the article, scaling down when a smaller viewport requires it. The viewer tracks the inline placeholder when the reader changes the window size. Manual zoom and pan remain available. The 11 title and description pairs from cycle 68 were removed from the six articles at the author’s request. Their Markdown matches the version before those additions. [Viewer](quartz/components/scripts/mermaidViewer.ts) · [Styles](quartz/styles/custom.scss) · [Design system](DESIGN_SYSTEM.md#diagram-controls) · [Decision](DESIGN_DECISIONS.md#opening-scale-for-mermaid-diagrams)

Each RSYSLOG pair shows cycle 68 on the left and cycle 69 on the right at the same reading position.

| Viewport | Inline, light | Expanded, light | Inline, pure black | Expanded, pure black |
| --- | --- | --- | --- | --- |
| Phone, 390 × 844 | [Pair](design-evidence/mermaid-scale/390-light-inline.webp) | [Pair](design-evidence/mermaid-scale/390-light-expanded.webp) | [Pair](design-evidence/mermaid-scale/390-dark-inline.webp) | [Pair](design-evidence/mermaid-scale/390-dark-expanded.webp) |
| Tablet, 900 × 900 | [Pair](design-evidence/mermaid-scale/900-light-inline.webp) | [Pair](design-evidence/mermaid-scale/900-light-expanded.webp) | [Pair](design-evidence/mermaid-scale/900-dark-inline.webp) | [Pair](design-evidence/mermaid-scale/900-dark-expanded.webp) |
| Desktop, 1440 × 900 | [Pair](design-evidence/mermaid-scale/1440-light-inline.webp) | [Pair](design-evidence/mermaid-scale/1440-light-expanded.webp) | [Pair](design-evidence/mermaid-scale/1440-dark-inline.webp) | [Pair](design-evidence/mermaid-scale/1440-dark-expanded.webp) |

Browser checks covered all 11 drawings at 390 × 844, 900 × 900, 1440 × 900 and 568 × 320. Across 132 open, zoom, pan, reset and dismiss cycles, each drawing opened at its article scale or the smaller available scale. Its midpoint was within 0.01 CSS pixels of the drawing area’s center. Close, Escape and backdrop dismissal each restored focus and the page position. Both builds emitted 805 files. All 169 tests, changed-source formatting and the whitespace check passed. The full type check still reports the two previously recorded declaration errors for `micromorph` and `remark-parse/lib`.

| Independent review | Decision and evidence |
| --- | --- |
| Visual Design | **APPROVE.** Reviewed all 12 pairs and both previews. At 1440px the drawing opened at 506px wide, zoomed to 633px and returned to 506px on Reset. Checked both palettes, SN Pro button labels, TX-02 code, mobile navigation, Home graph, Search and Blog navigation. |
| Responsive and Accessibility | **APPROVE.** Verified touch drag, keyboard pan, zoom, focus, dismissal and reduced motion. At 320px with doubled text, opening and Reset matched the 203 × 107px article drawing. Individual node text remained exposed in Chrome’s accessibility tree after removal of the authored summaries. |
| CSS and Quartz V5 | **APPROVE.** All 11 diagrams rendered in both builds. The observer tracked the article width across live resize. All 14 observed instances disconnected after dismissal, redraw, theme change or navigation. A synthetic repeat render can register the theme toggle twice in both builds. Ordinary theme switching passed. |
| Design Director | **APPROVE for local acceptance.** Inspected all 12 pairs and checked the live mobile and desktop RSYSLOG viewer. Manual zoom and Reset preserved the requested opening size and center. Accepted without further correction. |

## Cycle 68 · Mermaid expansion, zoom and accessible descriptions

The inline Expand control shows its text label as soon as the drawing is ready. The expanded viewer fits the drawing between Close and the zoom controls. Reset restores that fit after a pan, zoom or viewport resize. The viewer moves the original SVG into a native dialog and restores it on dismissal, preserving the diagram’s accessible name, description and internal links. [Viewer](quartz/components/scripts/mermaidViewer.ts) · [Quartz navigation integration](quartz/components/scripts/navigationHighlights.inline.ts) · [Stylesheet](quartz/styles/custom.scss) · [Authoring guidance](DESIGN_SYSTEM.md#diagram-controls)

Added an authored title and description to all 11 published Mermaid diagrams in six articles. [RSYSLOG](<content/Blog/0058 Configuring RSYSLOG.md>) · [Azure documentation](<content/Blog/0006 The Microsoft Azure Documentation.md>) · [Kubernetes](<content/Blog/0008 Building A Kubernetes Cluster.md>) · [AZ-500](<content/Certifications/0002 AZ-500 Certification Review.md>) · [AZ-305](<content/Certifications/0003 AZ-305 Certification Review.md>) · [MD-102](<content/Certifications/0004 MD-102 Certification Review.md>)

Each RSYSLOG comparison shows the previous accepted site on the left and the candidate on the right. The captures use the same reading position, fonts, theme, viewport and input method.

| Viewport | Inline, light | Expanded, light | Inline, pure black | Expanded, pure black |
| --- | --- | --- | --- | --- |
| Phone, 390 × 844 | [Pair](design-evidence/mermaid-viewer/390-light-inline.webp) | [Pair](design-evidence/mermaid-viewer/390-light-expanded.webp) | [Pair](design-evidence/mermaid-viewer/390-dark-inline.webp) | [Pair](design-evidence/mermaid-viewer/390-dark-expanded.webp) |
| Tablet, 900 × 900 | [Pair](design-evidence/mermaid-viewer/900-light-inline.webp) | [Pair](design-evidence/mermaid-viewer/900-light-expanded.webp) | [Pair](design-evidence/mermaid-viewer/900-dark-inline.webp) | [Pair](design-evidence/mermaid-viewer/900-dark-expanded.webp) |
| Desktop, 1440 × 900 | [Pair](design-evidence/mermaid-viewer/1440-light-inline.webp) | [Pair](design-evidence/mermaid-viewer/1440-light-expanded.webp) | [Pair](design-evidence/mermaid-viewer/1440-dark-inline.webp) | [Pair](design-evidence/mermaid-viewer/1440-dark-expanded.webp) |

| Initial independent review | Decision and evidence |
| --- | --- |
| Visual Design | **APPROVE.** The 14px SN Pro label distinguishes Expand beside Copy. RSYSLOG’s drawn width increased from 291 to 338px on the phone, 506 to 735px on the tablet and 506 to 1,065px on desktop. The graph colors and inline alignment held in both themes. |
| Responsive and Accessibility | **REVISE.** At 320px with doubled text, Close and Zoom in extended outside the dialog. At the standard widths, touch panning, keyboard zoom, Reset, focus return, motion preferences and descriptions passed. Expand text contrast measured 6.26:1 in light and 9.14:1 in dark. |
| CSS and Quartz V5 | **APPROVE.** Reopening every Azure diagram kept one toolbar and preserved its SVG. Scoped controls retained SN Pro and article code retained TX-02. Wheel scrolling behind the viewer and a syntax error after dispatching a second Quartz render reproduced in both builds. |

The correction gives the drawing a shrinkable grid column and lets the zoom buttons wrap within it. Every control fits at 320px with doubled text. Scrolling is locked while the modal is open. On a repeated Quartz render, the viewer now restores the authored Mermaid source before the plugin reads it. [Large-text correction, first candidate and revision](design-evidence/mermaid-viewer/320-large-text-correction.webp)

| Independent review of the revision | Decision and evidence |
| --- | --- |
| Visual Design | **APPROVE.** Reviewed all 13 pairs and both previews. At doubled text, Zoom in wraps with 8px of separation and all nodes remain visible at the opening scale. The standard widths retain their alignment and type. Home graph, Search, Explorer, article, code and listing transitions passed. |
| Responsive and Accessibility | **APPROVE.** All four controls worked by touch at 320px with 200% text in both themes. Eight repeated render checks preserved the RSYSLOG title and description. Keyboard, focus return, pan, zoom, Reset, reduced motion, contrast, landscape reflow and surrounding pages passed. |
| CSS and Quartz V5 | **APPROVE.** The scoped scroll lock held the background at the same offset with wheel input and Page Down. Three consecutive renders preserved six separate Azure drawings with exact accessible titles and descriptions. Site graph, Search, SPA navigation, default typography, themes and regular code passed. |
| Design Director | **APPROVE for local acceptance.** Inspected all 13 pairs and reopened the live desktop and 320px diagrams. Each opening had one toolbar, all four controls fit at doubled text, and Escape restored the original drawing and focus. Accepted the revision. |

The before and revised builds each emitted 805 files. All 169 automated tests, formatting of the changed TypeScript and SCSS, and the Git whitespace check passed. The full type check reported the same pre-existing declaration errors for `micromorph` and `remark-parse/lib` on both builds. Browser checks verified titles and descriptions in Chrome’s accessibility tree, one toolbar per opening, centered Reset, and Close, Escape and backdrop dismissal across 33 openings on all six pages. Touch drag, keyboard panning, zoom limits, orientation changes and theme redraws also passed. Touch testing used Chrome emulation.

## Cycle 67 · Close button for the expanded Mermaid viewer

The expanded drawing has a text button labelled **Close** in its upper-right corner. It stays fixed while the drawing pans or zooms. The [viewer behavior](quartz/components/scripts/navigationHighlights.inline.ts) uses Mermaid’s existing dismissal handler and restores focus to the Expand button for that particular drawing. The [stylesheet](quartz/styles/custom.scss) shares the button’s appearance with the site graph viewer. The [design system](DESIGN_SYSTEM.md) records its placement and keyboard behavior.

Each pair shows the expanded RSYSLOG diagram before on the left and after on the right, at the same reading position and zoom.

| Viewport and input | Light | Pure-black dark |
| --- | --- | --- |
| Phone · 390 × 844 · touch | [Comparison](design-evidence/mermaid-close/390-light.webp) | [Comparison](design-evidence/mermaid-close/390-dark.webp) |
| Tablet · 900 × 900 · keyboard | [Comparison](design-evidence/mermaid-close/900-light.webp) | [Comparison](design-evidence/mermaid-close/900-dark.webp) |
| Desktop · 1440 × 900 · mouse | [Comparison](design-evidence/mermaid-close/1440-light.webp) | [Comparison](design-evidence/mermaid-close/1440-dark.webp) |

| Independent reviewer | Decision and observations |
| --- | --- |
| Visual Design | **APPROVE.** The upper-right placement separates Close from the lower-right zoom controls. The 14px SN Pro label and 44px height match the Home graph’s Close control. Reviewed the six pairs, zoomed diagrams, both themes, mobile Explorer, Search, Home graph and Blog navigation. |
| Responsive and Accessibility | **APPROVE.** Touch, mouse, Enter and Space dismissed the viewer. The keyboard outline measured 2px and focused text contrast measured 14.73:1 in light mode and 13.88:1 in dark mode. Checked doubled text and forced colors. The baseline and candidate both allow Tab to reach the page behind the viewer and accumulate zoom controls on repeated openings. |
| CSS and Quartz V5 | **APPROVE.** Tested all six Azure diagrams and their focus targets. Reopening, SPA navigation, Back and repeat Quartz render events each left one Close button per viewer. The scoped listeners and observer share the existing page lifecycle. Graph Close, Search and TX-02 code also passed. |
| Design Director | **APPROVE for local acceptance.** Inspected all six pairs and opened the desktop RSYSLOG and mobile Azure viewers. The 65 × 44px Close control received focus, responded to Enter and restored the original reading position and focus target. Accepted without correction. |

Across all 11 diagrams on six pages, Close, Escape and backdrop dismissal each returned focus to the invoking Expand button at the original scroll position in 33 opening and closing cycles. The same interaction passed in the standard running local preview. Both builds emitted 805 files. All 169 tests and formatting of the changed TypeScript and SCSS passed. The type check reported its two existing dependency errors for `micromorph` and `remark-parse/lib`. Browser checks used Chrome with emulated touch.

## Cycle 66 · Centering embedded Mermaid diagrams

In “Diving Into RSYSLOG (Part 1)”, Mermaid renders the listener and three forwarders in a 522px-wide drawing. On desktop the original panel left 8px on one side and 158px on the other. The new [stylesheet rule](quartz/styles/custom.scss) gives the rendered SVG automatic inline margins. The desktop panel now has 83px on each side. The [design system](DESIGN_SYSTEM.md) records the alignment. [RSYSLOG before and after, with the update below](design-evidence/mermaid-center/rsyslog.webp)

Each screenshot pair shows the same section of the RSYSLOG article, before on the left and after on the right. Both views use reduced motion.

| Viewport | Space on each side after the change | Light | Pure-black dark |
| --- | --- | --- | --- |
| Phone · 390 × 844 | 8px | [Comparison](design-evidence/mermaid-center/390-light.webp) | [Comparison](design-evidence/mermaid-center/390-dark.webp) |
| Tablet · 900 × 900 | 67px | [Comparison](design-evidence/mermaid-center/900-light.webp) | [Comparison](design-evidence/mermaid-center/900-dark.webp) |
| Desktop · 1440 × 900 | 83px | [Comparison](design-evidence/mermaid-center/1440-light.webp) | [Comparison](design-evidence/mermaid-center/1440-dark.webp) |

Chrome measured all 11 diagrams across six articles at 320, 390, 900 and 1440px in both themes. All 88 cases centered within one pixel, retained their SVG dimensions and left at least 11px between the drawing and the controls. A 960px-wide test drawing in a 260px scroll area could scroll to both edges. With the Mermaid module blocked, the source text stayed left-aligned and Copy remained available.

A fresh Markdown note with an ordinary flowchart and a sequence diagram also passed through the Quartz build. Across the same four widths and two themes, the largest difference between the midpoint of either new SVG and the midpoint of the reading column was 0.008 CSS pixels. Neither fence needed alignment markup.

| Independent reviewer | Decision and observations |
| --- | --- |
| Visual Design | **APPROVE.** Verified the RSYSLOG panel at all three widths and in both themes. In the Azure documentation article three narrower drawings moved to the center and three full-width diagrams kept their alignment. Typography and surrounding paragraph spacing matched the baseline. Checked Copy, Expand, Escape, Bash code, Search, mobile Explorer, the Home graph and navigation. |
| Responsive and Accessibility | **APPROVE.** Verified the RSYSLOG and MD-102 diagrams. At 320px with doubled default text the flowchart fit the panel. Keyboard focus was visible on Copy and Expand, Copy delivered the expected source, and zoom, drag, reset and Escape worked in the expanded view. Label contrast measured 17.50:1 in light mode and 14.98:1 in dark mode. |
| CSS and Quartz V5 | **APPROVE.** The compiled change is one 59-byte rule scoped to the rendered SVG inside a Mermaid code block. All 163 HTML pages matched after accounting for the stylesheet filename. The full-screen clone, raw source, TX-02, Search, Explorer, graph and article navigation passed the Chrome checks. |
| Design Director | **APPROVE for local acceptance.** Inspected the six pairs and measured the RSYSLOG flowchart on both live builds. The margins balanced on tablet and desktop. The phone drawing and toolbar positions matched the baseline. Accepted without correction. |

Both production builds emitted 805 files. All 169 tests passed, as did SCSS formatting. The repository type check reported the same two baseline declaration errors for `micromorph` and `remark-parse/lib` on both builds.

## Cycle 65 · Code-block titles and language labels

In light mode, an authored title such as `main.rs` now uses TX-02 Bold (700). An automatic language label such as `powershell` uses Medium (500) in the existing secondary ink. Both are 14px at the default browser setting. The [stylesheet](quartz/styles/custom.scss) shares the language label’s weight with the body of the block and gives the title its own weight. The [type scale](DESIGN_SYSTEM.md) records both roles. [Light headers](design-evidence/code-titles/headers-light.webp) · [Dark headers](design-evidence/code-titles/headers-dark.webp)

Each full view shows the Rust article before the change on the left and after it on the right, using the same scroll position and reduced-motion preference. The header close-ups above show the previous treatment on top and the candidate below.

| Viewport | Light | Pure-black dark |
| --- | --- | --- |
| Phone · 390 × 844 | [Comparison](design-evidence/code-titles/390-light.webp) | [Comparison](design-evidence/code-titles/390-dark.webp) |
| Tablet · 900 × 900 | [Comparison](design-evidence/code-titles/900-light.webp) | [Comparison](design-evidence/code-titles/900-dark.webp) |
| Desktop · 1440 × 900 | [Comparison](design-evidence/code-titles/1440-light.webp) | [Comparison](design-evidence/code-titles/1440-dark.webp) |

| Independent reviewer | Decision and observations |
| --- | --- |
| Visual Design | **APPROVE.** The bold filename was easier to pick out while scanning. The muted Medium language label remained secondary to the commands. At 320px the two-line title “Workbook - Timechart for Computer” cleared Copy by 23.4px on both builds. Checked Home, Blog, article navigation, Search, Explorer and the global graph. |
| Responsive and Accessibility | **APPROVE.** In 64 live configurations across four articles, titles and labels measured 17.50:1 and 6.26:1 contrast in light mode. At 320px with doubled default text, a six-line configuration filename cleared Copy by 30px. Keyboard focus, horizontal scrolling, Copy, Search and reduced motion passed. |
| CSS and Quartz V5 | **APPROVE.** Confirmed the title weight in the Rust Search preview and the established weights in dark mode, print, syntax, inline code and Mermaid. The compiled CSS grew by 120 bytes and reused the existing font files. All 163 HTML pages matched after accounting for the stylesheet filename. |
| Design Director | **APPROVE for local acceptance.** Compared the three weight trials, all six pairs and both live articles. The 14px filename was easier to locate above the Rust listing, and the Medium PowerShell label preserved the distinction between the two header roles. Accepted the candidate without correction. |

The builds contained 228 authored titles on 40 pages. A browser check placed each of the 176 distinct title strings into the same live Rust figure with its Copy button. Across 320, 390, 900 and 1440px, plus 320px with doubled default text, every title kept its previous line count and height and cleared the control. Both production builds emitted 805 files, all 169 tests passed, and SCSS formatting passed. The repository type check reported the two baseline dependency errors for `micromorph` and `remark-parse/lib`. Browser checks used Chrome.

## Cycle 64 · Comparing four code weights in light mode

Compared four real TX-02 faces at reading size in the Azure PowerShell article, the Rust MCP server article and the Bash compiler command in MySQL Connector CPP. All four previews used the same production build. The trials changed only the ordinary light-mode block text. Chrome identified each font by its PostScript name. Each board shows Regular (400), Medium (500), SemiBold (600) and Bold (700) from top to bottom. [Phone](design-evidence/code-weight/weight-study-390.webp) · [Tablet](design-evidence/code-weight/weight-study-900.webp) · [Desktop](design-evidence/code-weight/weight-study-1440.webp)

The 48 full-viewport captures included light-mode comparisons on all three articles and a dark-mode Rust control at 390, 900 and 1440px. The block heights and scroll widths matched across the four faces. A separate palette check took the 27 token type and style combinations from the built HTML and rendered them on the ordinary and highlighted-line backgrounds. The lowest light-mode contrast measured 5.05:1 on ivory and 4.60:1 on a highlighted line.

| Independent reviewer | Decision and observations |
| --- | --- |
| Visual Design | **APPROVE Medium.** Checked punctuation in short commands and the relationship between field names and keywords in a full Rust listing. At 600 the fields drew nearly as much attention as `pub` and `struct`. At 700 the fields and keywords shared a weight. Reviewed the live articles, both themes, Home graph, Explorer, Search, Blog and Back. |
| Responsive and Accessibility | **APPROVE Medium.** Tested 96 live configurations across the three articles. At 320px with doubled default text, code scrolled inside each block. Keyboard focus was visible and the Copy control delivered the expected text. Checked Search, Explorer, site navigation and the graph with normal and reduced motion. |
| CSS and Quartz V5 | **APPROVE Medium.** Confirmed the actual faces in Chrome. The six unlabelled Kubernetes examples and the Azure Search preview inherited Medium. Comments, bold keywords, inline code, Mermaid, dark mode and print kept their established styles. Medium uses the font asset already served by the site. |
| Design Director | **APPROVE for local acceptance.** Compared the three examples at all widths, verified the four faces in the live Rust article and confirmed that the standard local preview renders ordinary code at 500 and keywords at 700. Accepted the existing implementation with no further correction. |

The current [stylesheet](quartz/styles/custom.scss) and the standard local preview both use Medium at 14.5px. The preview stylesheet matched the reviewed production CSS byte for byte. The production build emitted 805 files, all 169 tests passed and SCSS formatting passed. The repository type check continues to report its two baseline dependency declaration errors. Browser verification used Chrome.

## Cycle 63 · Medium-weight code in light mode

Light-mode code blocks now use the existing TX-02 Medium face (500). In the Azure Machine Configuration article, the thicker strokes make the hyphen and letters in `Install-Module` easier to distinguish against the ivory panel. The [stylesheet](quartz/styles/custom.scss) applies the weight to fenced code on light screens. The [type scale](DESIGN_SYSTEM.md) records the weights for code text, keywords and labels. [PowerShell detail, Regular above and Medium below](design-evidence/code-weight/detail-light.webp)

Each pair shows the same PowerShell section before the change on the left and after it on the right, with reduced motion enabled in both captures.

| Viewport | Light | Pure-black dark |
| --- | --- | --- |
| Phone · 390 × 844 | [Comparison](design-evidence/code-weight/390-light.webp) | [Comparison](design-evidence/code-weight/390-dark.webp) |
| Tablet · 900 × 900 | [Comparison](design-evidence/code-weight/900-light.webp) | [Comparison](design-evidence/code-weight/900-dark.webp) |
| Desktop · 1440 × 900 | [Comparison](design-evidence/code-weight/1440-light.webp) | [Comparison](design-evidence/code-weight/1440-dark.webp) |

Chrome identified Berkeley Mono Medium as the glyph provider on light screens and Regular on dark screens. All six PowerShell blocks kept their height, visible width and horizontal scroll extent at each viewport. The type size measured 14.5px and the line height 22px. The three dark screenshot pairs matched pixel for pixel. In the RSYSLOG article, switching themes changed the Bash text between 500 and 400. Print used 400.

| Independent reviewer | Decision and observations |
| --- | --- |
| Visual Design | **APPROVE.** Commands and parameters were clearer on ivory, with a visible distinction between regular annotations, medium code and bold keywords. `Install-Module` measured 121.8px wide in both faces. Inspected the six screenshot pairs and both live builds, including Home, Blog, the Azure article, Explorer, Search, the global graph and Back navigation. |
| Responsive and Accessibility | **APPROVE.** The lowest contrast among six sampled syntax colors measured 5.72:1 in light mode and 7.16:1 in dark mode. At 320px with doubled default text, 29px code scrolled inside its block. Keyboard focus reached the block and Copy button, and Enter delivered the expected 125 characters to the instrumented clipboard handler. Checked the six pairs, site navigation and graph behavior under both motion preferences in Chrome. |
| CSS and Quartz V5 | **APPROVE.** The compiled stylesheet adds one 111-byte screen rule. The theme condition adds zero specificity and uses the existing Medium asset. The live checks covered theme switching, print, inline code, Mermaid, the Home graph, mobile Explorer, Search, Blog and Back. |
| Design Director | **APPROVE for local acceptance.** Confirmed the readability improvement in both live builds and all six screenshot pairs. The code kept its 14.5px size, 22px line height and scroll extent. The director accepted the candidate as reviewed and requested no correction. |

Both production builds emitted 805 files. All 169 tests passed, and the SCSS passed formatting. The repository type check reported the same dependency declaration errors for `micromorph` and `remark-parse/lib` on both builds. The RSYSLOG article text changed separately between builds. The Azure article used for the visual comparison matched after accounting for the stylesheet URL.

## Cycle 62 · Home greeting in body text

“Hey, I’m Husenjan!” is a Markdown paragraph. Removing the Home-only `1.25em` rule lets it use the same Source Serif 4 weight of 425, line height and paragraph spacing as the biography. The gap below the greeting now measures 22px at all three widths. The [stylesheet](quartz/styles/custom.scss) and [type scale](DESIGN_SYSTEM.md) both use the ordinary paragraph treatment.

Each screenshot shows the previous Home on the left and the updated Home on the right. Both captures use the same viewport and reduced-motion setting.

| Viewport | Greeting size before → after | Light | Pure-black dark |
| --- | --- | --- | --- |
| Phone · 390 × 844 | 20.22 → 16.18px | [Comparison](design-evidence/home-greeting/390-light.webp) | [Comparison](design-evidence/home-greeting/390-dark.webp) |
| Tablet · 900 × 900 | 21.81 → 17.45px | [Comparison](design-evidence/home-greeting/900-light.webp) | [Comparison](design-evidence/home-greeting/900-dark.webp) |
| Desktop · 1440 × 900 | 22.5 → 18px | [Comparison](design-evidence/home-greeting/1440-light.webp) | [Comparison](design-evidence/home-greeting/1440-dark.webp) |

| Independent reviewer | Decision and observations |
| --- | --- |
| Visual Design | **APPROVE.** Across the six pairs and both live previews, the greeting shared the biography’s left edge and type while the Home title retained its hierarchy. Checked the mobile Explorer, Search, global graph, Blog listing, Azure Machine Configuration article, TX-02 code and Back navigation. |
| Responsive and Accessibility | **APPROVE.** Text contrast measured 17.50:1 in light mode and 19.26:1 on black. At 320 CSS pixels with a 32px browser default, the greeting wrapped to two lines without clipping or page overflow. Checked 2× visual zoom, keyboard focus, Explorer, Search, article navigation and graph behavior with normal and reduced motion. |
| CSS and Quartz V5 | **APPROVE.** The compiled CSS lost only the two selectors for the greeting and its adjacent paragraph, totaling 222 bytes. All 162 HTML pages matched after normalizing the stylesheet filename. Confirmed the shared paragraph cascade, TX-02 code and Search, graph and navigation behavior in Chrome. |
| Design Director | **APPROVE for local acceptance.** Independently inspected all six screenshot pairs and measured Home on both builds. The greeting matched the next paragraph across widths and themes. Accepted the change with the shared 22px paragraph gap. |

Both production builds emitted 803 files. All 169 tests passed, as did SCSS formatting. The repository-wide type check reported the same baseline errors for `micromorph` and `remark-parse/lib` on both builds. Browser checks used headless Chrome. The three reviewers found no defects requiring correction.

## Cycle 61 · Seven-pixel image corners

Article screenshots, certificates and embedded SVG diagrams now use a 7px radius. The previous 6px curve and the new curve are shown at the same scale, with corner close-ups for the 390, 900 and 1440px views. The difference is most visible where the Azure screenshot’s blue title bar meets the page background. The only change in the emitted stylesheet is the radius in the existing [image rule](quartz/styles/custom.scss). [Design system](DESIGN_SYSTEM.md) · [Light comparison](design-evidence/image-corners/seven-light.webp) · [Pure-black comparison](design-evidence/image-corners/seven-dark.webp)

| Independent reviewer | Decision and observations |
| --- | --- |
| Visual Design | **APPROVE.** At reading size the change is subtle. Across 24 Chrome figure pairs, the changed pixels stayed in the corners. The screenshot outlines and 6px caption gaps held at all three widths in both themes. |
| Responsive and Accessibility | **APPROVE.** Chrome and Linux WebKit preserved image and caption geometry. Firefox reflowed at 400% zoom and Brave preserved image and keyboard focus outlines in forced colors. The IACS article had the same five pre-existing missing image descriptions. |
| CSS and Quartz V5 | **APPROVE.** The single updated value accounts for a one-byte difference in the compiled stylesheet. All 252 HTML pages matched after accounting for the stylesheet URL. The Home table, graph, Blog archive, mobile Explorer, Search and TX-02 code passed the Brave checks. |
| Design Director | **APPROVE for local acceptance.** Verified 18 Brave comparisons of a terminal screenshot, IACS diagram and embedded SVG across the three widths and two themes. The 7px curve kept the terminal window edge legible. No correction was needed. |

The production build emitted 914 files, all 169 tests passed, and the SCSS passed formatting. Chrome checked all 385 article images and SVG objects on 58 pages at 390px in light mode and 1440px in dark mode. Positions, dimensions, outlines and backing colors matched the previous build. The separate repository type check still reports its two existing dependency declaration errors for `micromorph` and `remark-parse/lib`.

## Cycle 60 · Article image corners

The article image radius changed from 15px to 6px. The smaller curve keeps more of a screenshot’s title bar visible at its upper corners. Raster images and embedded SVG diagrams use the same declaration. The six matched light and pure-black phone, tablet and desktop views include an IACS diagram, an Azure screenshot, a certificate and the framework SVG. [Light before and after](design-evidence/image-corners/light.webp) · [Dark before and after](design-evidence/image-corners/dark.webp) · [Stylesheet](quartz/styles/custom.scss) · [Design system](DESIGN_SYSTEM.md)

| Independent reviewer | Decision and observations |
| --- | --- |
| Visual Design | **APPROVE.** The screen and certificate frames kept their shape with a subtler curve. In all 24 figure pairs, changes stayed within the corners. Captions kept their 6px gap and the thin raster outlines remained continuous. |
| Responsive and Accessibility | **APPROVE.** Chrome and Linux WebKit covered 390, 900 and 1440px in both themes. Native Firefox at up to 400% zoom preserved reflow, and Brave retained the visible outline and keyboard focus in forced colors. The IACS article’s five missing image descriptions were present on both builds. |
| CSS and Quartz V5 | **APPROVE.** A single value in the existing Markdown image selector accounts for the entire compiled CSS difference. Brave checks covered the affected articles, Home, Blog, Explorer, Search, graph and code. The 252 HTML pages matched after accounting for the new stylesheet filename. |
| Design Director | **APPROVE for local acceptance.** Reviewed 18 matched Brave views of the narrow terminal screenshot, the IACS diagram and the embedded framework SVG. The smaller curve preserves the terminal window edge in the phone view. No further correction was requested. |

The production build emitted 914 files and all 169 tests passed. In Chrome, all 383 images and both embedded SVG objects on 58 pages kept the same position, dimensions, outline and backing color at 390px in light mode and 1440px in dark mode. SCSS formatting passed. The repository-wide type check still reports the previously recorded dependency declaration errors for `micromorph` and `remark-parse/lib`. [Browser measurements](design-evidence/image-corners/checks.json)

## Cycles 58–59 · Recent Notes below Explorer

The requested placement is the left navigation. On desktop and tablet the built-in Recent Notes component follows Explorer in the Quartz V5 layout. On mobile the same list follows the tree inside the open drawer. Home’s reading column ends at the signature again. The list appears exactly once on each of the 160 pages with Explorer. All 480 post links resolve to the three expected articles. [Final light views](design-evidence/recent-posts/sidebar-light.webp) · [Final pure-black views](design-evidence/recent-posts/sidebar-dark.webp)

The [configuration](quartz.config.yaml) sets the native component’s position, title and three-post limit. The [release filter](quartz/components/RecentBlogPosts.ts) supplies Blog publication dates to Quartz. The [build integration](quartz.ts) refreshes all affected pages when that metadata changes. The existing [Explorer drawer controller](quartz/components/scripts/navigationHighlights.inline.ts) moves the list when the viewport changes and includes its links in the drawer’s focus order. [Stylesheet](quartz/styles/custom.scss) · [Release tests](quartz/components/RecentBlogPosts.test.ts)

| Reviewer | Cycle 58 | Cycle 59 |
| --- | --- | --- |
| Visual Design | **REVISE.** The heading, 15px SN Pro links and 14px dates matched Explorer. On Blog and article pages, an expanded phone tree compressed the posts into 36–55px, leaving every title partially or entirely hidden on opening. [Light views](design-evidence/recent-posts/sidebar-trial-light.webp) · [Dark views](design-evidence/recent-posts/sidebar-trial-dark.webp) | **APPROVE.** A one-declaration flex change gave the post list 228px on 320px and 390px portrait phones. The tree retained 251px and 527px, respectively. On short landscape screens the final folder and post date could both be reached. All 12 tablet and desktop rail comparisons matched the previous cycle. [Light drawer](design-evidence/recent-posts/drawer-light.webp) · [Dark drawer](design-evidence/recent-posts/drawer-dark.webp) |
| Responsive and Accessibility | **REVISE.** The focus trap worked, but the first title was clipped in Chrome, Brave and Linux WebKit. The original list shrank to 17px at 400% native Firefox zoom. | **APPROVE.** At 400% zoom each post and the last date could scroll into view. All 12 keyboard link visits and returns passed. Six scoped accessibility scans found no violations. The dates measured 6.26:1 in the light theme and 9.14:1 on black. |
| CSS and Quartz V5 | **REVISE.** The native component followed its configured left slot, but the mobile flex rule allowed the expanded tree to squeeze its sibling. | **APPROVE.** The revised drawer preserves both scroll areas and the single native list across breakpoint changes. Home, Blog and article visits, Back, Search and reader mode passed. The Home table and article code comparison crops matched the accepted baseline. |
| Design Director | **REVISE.** Reproduced the clipping at both portrait phone widths. | **APPROVE for local acceptance.** Reproduced the correction in Brave, including a 320×200 viewport and 200% text. Eighteen mobile keyboard visits and returns passed. All four delayed hover trials left the newly opened article clear. |

Both production builds emitted 914 files and all 169 tests passed. Watch-mode verification covered additions, title and release-date edits, drafting, republishing, deletion, and lists with two, one or zero posts. Five routes, including the Blog and tag archives, reflected each change. Editing an unrelated page or changing only article prose kept other articles’ output intact. The full repository type check reported the two dependency declarations previously reproduced on the baseline for `micromorph` and `remark-parse/lib`. Formatting passed for the changed TypeScript and SCSS. Touch and WebKit tests used Linux emulation. [Route, browser and build checks](design-evidence/recent-posts/sidebar-checks.json)

## Cycles 56–57 · Three recent blog posts on Home

Cycle 57 originally placed three released Blog articles below the Home signature. The subsequent Explorer placement superseded this layout. The native Quartz V5 Recent Notes component orders and displays each post by its explicit publication date, falling back to its creation date. Editing an older article keeps it in its original release position. Drafts, unlisted pages, future releases and folder indexes stay out of the list. Quartz preview builds update Home when a Blog post is added, edited, drafted, republished or removed. [Current component](quartz/components/RecentBlogPosts.ts) · [Configuration](quartz.config.yaml) · [Build integration](quartz.ts) · [Release-order tests](quartz/components/RecentBlogPosts.test.ts)

| Cycle | Implementation and review |
| --- | --- |
| 56 | The Home section reuses the archive row typography, colors, rules and narrow-column layout in [custom.scss](quartz/styles/custom.scss). Visual Design, Responsive and Accessibility, and CSS and Quartz V5 each returned **APPROVE**. The Design Director returned **REVISE** after a quick click left a 546 × 370px preview over the destination article. Delaying the preview response reproduced the defect in four of four trials. The production build emitted 914 files and all 169 tests passed. [Light-mode pairs](design-evidence/recent-posts/trial-light.webp) · [Dark-mode pairs](design-evidence/recent-posts/trial-dark.webp) |
| 57 | The [preview handler](quartz/components/scripts/popover.inline.ts) clears the active preview when Quartz begins navigation and discards responses for detached links. Chrome and Brave each showed zero stale previews after the delayed response arrived. Hovering an article link opened its own preview and Escape dismissed it. The stylesheet was identical in the two builds. [Navigation before and after](design-evidence/recent-posts/preview-navigation.webp) · [Final light-mode pairs](design-evidence/recent-posts/home-light.webp) · [Final dark-mode pairs](design-evidence/recent-posts/home-dark.webp) |

The three titles use the Blog archive’s Source Serif 4 at 16px on phones and roughly 18.5px on wider layouts. The 14px SN Pro dates sit beneath the titles on phones and align at the right on wider screens. Date contrast measured 6.26:1 on the warm light background and 9.14:1 on pure black. The Home table, graph, Blog listing, article code, Search and Explorer were also inspected. Checks included keyboard navigation, forced colors, reduced motion, repeated refresh and Firefox zoom to 400%. Phone touch and WebKit checks used Linux emulation. [Browser and build results](design-evidence/recent-posts/checks.json)

Both builds passed all 169 unit tests. Of 252 generated HTML routes, only Home contains the new list. The full repository check reported the same dependency declaration errors on the accepted baseline and the final build for `micromorph` and `remark-parse/lib`. Formatting passed for the changed TypeScript and SCSS.

| Independent reviewer | Cycle 56 | Cycle 57 reassessment |
| --- | --- | --- |
| Visual Design | **APPROVE.** The heading, titles and signature share a left edge. The longest title wraps cleanly on phones. | **APPROVE.** Compared the Home section and keyboard focus at 320, 390, 900 and 1440px in both themes. Quick clicks open the article cleanly. Back restores one section. The Home table, Blog and article code samples matched the baseline. |
| Responsive and Accessibility | **APPROVE.** The three links, named region, visible focus and full-row targets passed. Eight targeted accessibility scans found no violations. | **APPROVE.** All 24 Chrome, Brave and Linux WebKit width/theme combinations passed. Native Firefox kept the titles and dates in their rows at 400% zoom. An open or delayed Home preview cleared on navigation. All eight accessibility scans passed again. |
| CSS and Quartz V5 | **APPROVE.** The Home wrapper uses the installed component for sorting, limiting and rendering. Shared archive selectors retain their original specificity. No dependency was added. | **APPROVE.** The late-response test passed at all six standard sizes and themes. Normal and cached previews still open and dismiss under either motion preference. The emitted stylesheets matched cycle 56 byte for byte. |
| Design Director | **REVISE.** A delayed hover response covered the destination article in all four controlled trials. | **APPROVE for local acceptance.** The same four trials passed. Ordinary hover and Escape worked after Back in each trial. All 21 article visits and returns across seven additional width/theme states passed. The final production build emitted 914 files in both UTC and Europe/Oslo and produced the same three release dates. |

## Cycles 52–55 · Home table dividers

On the published Home page, Chrome and Brave left gaps in the horizontal rules under the pinned certification labels. The fault was visible on first load and after refresh. On untouched 390, 900 and 1440px Chrome renders, 76–80 interior pixels were missing from at least one rule. The horizontal scroll offset could be correct while the table still looked broken. [Light-mode before and after](design-evidence/home-table-dividers/first-load-light.webp) · [Pure-black before and after](design-evidence/home-table-dividers/first-load-dark.webp)

| Cycle | Files and changes | Independent findings |
| --- | --- | --- |
| 52 | [custom.scss](quartz/styles/custom.scss) separated cell borders with zero spacing. A trial in [scrollableTables.inline.ts](quartz/components/scripts/scrollableTables.inline.ts) also restored a visible table's vertical position after interrupted reloads. | Visual Design **REVISE**, Responsive and Accessibility **REVISE**, CSS and Quartz V5 **REVISE**. Phone dividers improved, but wider headers still lost or displaced segments. With delayed JavaScript, the viewport trial could reverse a reader's Home-key or wheel input. The trial build and 167 tests passed. Both proposals went back for correction. [Tablet](design-evidence/home-table-dividers/cycle-52-900-light.webp) · [Desktop](design-evidence/home-table-dividers/cycle-52-1440-dark.webp) |
| 53 | [custom.scss](quartz/styles/custom.scss) gave each row one lower divider above the pinned header and masked links. Transparent cell borders retained the original space. The table script returned to its accepted version. | Visual Design **APPROVE**, Responsive and Accessibility **APPROVE**, CSS and Quartz V5 **REVISE**. All four lines passed 36 Chrome and 36 Brave captures. The full Firefox viewport showed a new gap in the table's outer top edge at 100% zoom. The director reproduced it on the untouched page, after panning and after refresh in both themes. Director **REVISE**. [Phone](design-evidence/home-table-dividers/cycle-53-390-light.webp) · [Tablet](design-evidence/home-table-dividers/cycle-53-900-dark.webp) |
| 54 | [custom.scss](quartz/styles/custom.scss) gave the top edge to the first row as well, using the original 1px border space. | All three reviewers **APPROVE**. The top edge passed the exact Firefox reproduction and all four lines were continuous in the 72 Chrome and Brave captures. The director tested additional native Firefox widths. At 503px and 505px the scrollbar clipped the entire bottom rule on first load. Director **REVISE**. [Firefox top edge](design-evidence/home-table-dividers/firefox-top-edge.webp) · [Tablet](design-evidence/home-table-dividers/cycle-54-900-dark.webp) |
| 55 | [custom.scss](quartz/styles/custom.scss) sets the last row's divider 1px inside the scrolling area. The row heights, table margins and horizontal scroll range stay the same. | The complete bottom line reappeared at 503px and 505px in Firefox. In Chrome and Brave all four horizontal rules crossed the pinned labels and right-side fade, from the untouched first view through double refresh. [Phone](design-evidence/home-table-dividers/cycle-55-390-light.webp) · [Tablet](design-evidence/home-table-dividers/cycle-55-900-dark.webp) · [Desktop](design-evidence/home-table-dividers/cycle-55-1440-light.webp) |

Screenshots cover light and pure-black modes at every width. Each cycle includes matched captures of the table and the surrounding Home page. Reviewers also exercised search, Explorer, archives, an article table, code, the graph, forced colors, keyboard focus, reduced motion and print. The production build emitted 913 files, all 167 tests passed and the SCSS formatting check passed. The separate repository check still reports the previously recorded missing type declarations for `micromorph` and `remark-parse/lib`. [Screenshot index](design-evidence/home-table-dividers/screenshots.json) · [Pixel measurements and build results](design-evidence/home-table-dividers/checks.json)

The director rejected cycle 52 and requested revisions to cycles 53 and 54. Visual Design, Responsive and Accessibility, CSS and Quartz V5, and the independent Design Director each approved cycle 55 for local acceptance. The final site-code change is confined to the Home table's screen stylesheet. All 252 generated HTML routes retained their text, links and IDs, and the shipped scripts and fonts matched the accepted build. With the candidate CSS substituted in the browser on the public Home page, all four rules were continuous in all twelve Chrome and Brave first-load checks. In Chrome's system high-contrast palette the bottom rule measures 2px. The ordinary light and black themes use 1px. [Independent assessments](design-evidence/home-table-dividers/reviews.md) · [Director's signed decision](design-evidence/home-table-dividers/director.md)

## Cycles 49–51 · Final CSS and mobile Explorer audit

The accepted starting point was `f7e6c19`. Six published routes and their 34 linked stylesheets and fonts were checked against the local comparison site. The comparison builds retained the published Quartz component bundle so that the deployed Explorer and Search ran throughout the review. Each cycle has 50 matched screen captures across 390, 900 and 1440px in light and pure-black dark mode. [Screen and paper comparisons by cycle](design-evidence/final-css/screenshots.json)

| Cycle | Files and change | Independent findings and disposition |
| --- | --- | --- |
| 49 | [custom.scss](quartz/styles/custom.scss) and [syntax.scss](quartz/styles/syntax.scss). Print on a light surface, remove the sticky navigation and allow technical tables and code to wrap. | Visual **REVISE**, Accessibility **REVISE**, CSS/Quartz **REVISE**. Wide code and table text became readable. A keyword still measured 3.97:1 with background graphics enabled from dark mode. The compact Contents control and an extra Home sheet also printed. [Paper comparison](design-evidence/final-css/cycle-49-print-dark.webp) |
| 50 | The same stylesheets. Use the light syntax ink from either theme on paper, keep compact navigation on screen and release the viewport minimum height in print. Clip the transparent Search alignment border in forced colors. | Visual **REVISE**, Accessibility **REVISE**, CSS/Quartz **REVISE**. Home printed on one A4 sheet, the Contents control disappeared and the keyword reached 6.33:1. Selecting a tag still painted over the typed characters. After entering `#az`, the field showed only `ure`. [Paper comparison](design-evidence/final-css/cycle-50-print-dark.webp) · [Forced-color Search](design-evidence/final-css/forced-search-light.webp) |
| 51 | [custom.scss](quartz/styles/custom.scss). Preserve the existing transparent border and background on the decorative autocomplete layer. Draw the suggested suffix with the reader's system GrayText color. | The input shows the typed `#az` alongside the suggested `ure`, and Enter completes `#azure`. The emitted stylesheet differs from cycle 50 only inside that component's forced-colors rule. [Light palette](design-evidence/final-css/final-forced-search-light.webp) · [Dark palette](design-evidence/final-css/final-forced-search-dark.webp) |

### Mobile Explorer

The drawer covers the viewport in both themes. At 320px and 390px, its 56 Blog labels fit, including titles that wrap. Rows have a 4px gap and touch targets are at least 44px high. Direct taps opened folders and reached the last nested item. On a scrolled article, closing the drawer restored focus to the launcher and preserved the reading position. Independent checks included tablet sidebars, touch landscape, reduced motion, forced colors and Firefox zoom. [Explorer on mobile](design-evidence/final-css/mobile-explorer.webp) · [Mobile and surrounding elements](design-evidence/final-css/cycle-51-390-dark.webp)

All 160 pages with an Explorer passed in both themes in Chrome and Brave. On Chrome, hiding the entire underlying page changed zero pixels in each of the 320 settled drawers. Brave checked the viewport edges, background isolation and focus return on those same pages. On the public site, eight direct-touch checks on Blog and the Azure article held the page at 520px before, during and after the drawer was open. The 404 page uses a minimal frame without an Explorer. [Browser results](design-evidence/final-css/validation.json)

### Paper, typography and regression checks

On paper, the Azure article retains all seven distinct source lines of at least 90 characters, including two assignments that previously lost their final parameter. All 20 descriptions in the macOS policy table print in full. The first printed page now matches whether printing starts at the top or 600px down the article. Browser-generated A4 and Letter samples cover printing with backgrounds disabled and enabled. [Scrolled article before and after](design-evidence/final-css/printed-after-scroll.webp) · [Paper in dark preference](design-evidence/final-css/cycle-51-print-dark.webp)

Screen tests covered Home, Blog, tag and certification listings, images, code, callouts, search, graph and navigation. Inline and fenced code retained the shared 14.5px TX-02 size at the default browser setting. The build emitted 913 files, all 167 unit tests passed and all SCSS passed formatting. All 252 HTML paths retained their rendered text, element IDs and links. The scripts and WOFF2 files matched the baseline build. The full repository check reports the same dependency declarations for `micromorph` and `remark-parse/lib` on the baseline and candidate. Touch and system palette tests used Linux browser emulation. Print checks used PDFs. [Measurements and test results](design-evidence/final-css/validation.json)

Across the final 2,576 page, theme and width combinations, every main column fit the viewport and the sidebars cleared the reading column. All 44 axe scans completed without an A/AA violation among the rules evaluated. Chrome and Brave each repeated cold loads, ordinary refreshes and two rapid double refreshes on Home at three widths. Each restored the table position and retained one local graph canvas on wider layouts, with zero on mobile. [Independent assessments](design-evidence/final-css/reviews.md)

**Final disposition.** The independent Design Director returned **REVISE** for cycles 49 and 50 and **APPROVE** for cycle 51. Visual Design, Responsive and Accessibility, and CSS and Quartz V5 each approved cycle 51. The director reproduced the earlier defects, verified the fixes on the final build and accepted the stylesheet served as `index-71d56737.css`. The print and Search updates are ready in the working tree. [Signed director decision and evidence](design-evidence/final-css/director.md)

## Cycle 48 · Mobile Explorer over the Blog listing

The live Explorer left the underlying Blog row dividers visible along both edges of an open phone drawer. At 390px, the deployed Quartz Explorer component positioned its drawer relative to the inset toolbar, which left 17.55px exposed on each side. The locally installed component already used viewport positioning. I matched the deployed Explorer stylesheet and scripts in a second set of browser previews to reproduce the reported behavior before editing. [Phone comparison in light mode](design-evidence/explorer-mobile/explorer-390-light.webp) · [Dark comparison](design-evidence/explorer-mobile/explorer-390-dark.webp)

One declaration in [custom.scss](quartz/styles/custom.scss) anchors the mobile drawer to the viewport. The 390px tree grew from 323px to 358px of usable width. The first two Blog titles now fit on one line. Longer titles wrap on aligned lines, and the tree scrolls independently beneath its close button. Desktop and tablet retain their in-page navigation rail. [Mobile Explorer in both themes](design-evidence/explorer-mobile/mobile.webp) · [All matched captures](design-evidence/explorer-mobile/screenshots.json)

All 160 pages with an Explorer passed in both themes in Chrome and Brave. Headless Chrome compared every pixel of the settled open menu with and without the page underneath. All 320 pairs matched. Brave checked the menu bounds, both edges, background isolation and Escape focus return across the same routes. The 404 uses the minimal layout and the other 91 HTML files redirect. Chrome, Brave and WebKit also reproduced the original Blog defect at 390px and 800px. The corrected drawer exposed zero background pixels at the top and after a 520px page scroll. [Site-wide route measurements](design-evidence/explorer-mobile/route-checks.json) · [Before-and-after browser checks](design-evidence/explorer-mobile/checks.json)

| Independent reviewer | Decision and observations |
| --- | --- |
| Visual Design | **APPROVE.** Folder indentation, long titles and the active row stayed legible down to 320px. The final nested Projects link was reachable. Opening and closing the menu preserved a 1,500px article scroll position. |
| Responsive and Accessibility | **APPROVE.** The 44px targets, focus trap, Escape, reduced motion, forced colors and 400% Firefox zoom passed. Touch and safe-area checks used emulation. |
| CSS and Quartz V5 | **APPROVE.** The emitted site CSS differs by one declaration. The current local package and the deployed package now use the same mobile geometry. The wider rails retain their previous positions. |
| Design Director | **APPROVE** for local acceptance. Reproduced the original strips and verified opaque edges at 390px and 800px, independent tree scrolling, focus return and the surrounding layouts. |

The production build emitted 913 files and all 167 unit tests passed. All 252 generated routes retained their rendered text, element IDs and link destinations. Browser scripts and WOFF2 assets matched. The baseline and candidate returned the same two dependency declaration errors for `micromorph` and `remark-parse/lib` in the full type check. [Independent assessments and final disposition](design-evidence/explorer-mobile/reviews.json)

## Cycle 47 · Graph and Home table refresh repair

Overlapping startup events on the published Home page could draw the same 160 nodes twice. Chrome produced two canvases after a rapid double refresh. Brave produced two after an ordinary refresh. In both browsers the Home certification table returned to its first column on each refresh. Panning also hid CAISP and the Todo dash behind their row headers. [Live and repaired graphs after refresh](design-evidence/refresh-repair/graph-refresh.webp) · [Browser and build results](design-evidence/refresh-repair/validation.json)

The [graph controller](quartz/components/scripts/graph.inline.ts) owns one render per container. It cancels superseded work across navigation, theme changes and dialog dismissal. The [renderer](quartz/components/scripts/graphRenderer.ts) checks that its mount is still current after Pixi initializes, releases its own application and stops its simulation. It records the MIT-licensed upstream drawing code and revision. [Quartz integration](quartz.ts) · [Dialog cleanup](quartz/components/scripts/graphDialog.inline.ts) · [Regression test](quartz/components/scripts/graphRenderer.test.ts)

The [table script](quartz/components/scripts/scrollableTables.inline.ts) remembers the position of the Home certification table on a same-tab refresh. It accounts for fractional scroll positions and late font loads. Each [short status](content/index.md) remains beside its row label. The [stylesheet](quartz/styles/custom.scss) applies the right-edge fade to the scrolling certificate links in either direction. Each link’s text and external icon stay together during keyboard navigation. Article tables retain their existing fade. [Phone, light](design-evidence/refresh-repair/cycle-47/table-390-light.webp) · [Tablet, dark](design-evidence/refresh-repair/cycle-47/table-900-dark.webp) · [Desktop, light](design-evidence/refresh-repair/cycle-47/table-1440-light.webp) · [RTL phone comparison](design-evidence/refresh-repair/cycle-47/rtl-phone.webp) · [Six width and theme pairs, with surroundings](design-evidence/refresh-repair/cycle-47/screenshots.json)

Browser checks covered cold loads, ordinary refreshes and rapid double refreshes in Chrome and Brave. Graph stress tests held initialization open across competing events, then released it in reverse order. Each browser kept one local canvas, ticker and simulation with 160 unique nodes. Opening and closing the global graph preserved the local one. Mobile and reduced motion stopped both pending and active graphs. Firefox and WebKit also exercised table reloads. Zoom, delayed fonts, RTL, keyboard focus and script-disabled states were checked separately. The production build emitted 913 files, all 167 unit tests passed, and all 252 HTML routes retained their heading IDs and link destinations. The search index and shipped fonts matched the baseline. The repository type check reports the same two missing declarations for `micromorph` and `remark-parse/lib` on both builds. [Validation](design-evidence/refresh-repair/validation.json)

| Independent reviewer | Cycle 47 decision |
| --- | --- |
| Visual Design | **APPROVE.** Across 36 matched paint comparisons, all 24 active fades affected the scrolling links alone. All 120 focus checks passed. |
| Responsive and Accessibility | **APPROVE.** All 520 keyboard focus checks kept the link text, icon and ring visible. Native 400% zoom, forced colors and reduced motion passed. |
| CSS and Quartz V5 | **APPROVE.** All 24 direction-source mask checks passed. The scoped cell selector survived compilation, preserved article tables and added no dependency. |
| Design Director | **APPROVE** for local acceptance. Verified the mask, reverse keyboard focus, refresh behavior and graph dialog. One early phone refresh stopped 4px short with the final certificate visible. All eight dedicated repeat runs returned to the exact endpoint. |

[Independent reports and final decision](design-evidence/refresh-repair/cycle-47/reviews.json)

## Cycle 46 · Isolating certificate links and testing the compiled fade

In [custom.scss](quartz/styles/custom.scss), isolating each credential link’s bidirectional text kept AZ-900 and its external icon together during Tab and Shift+Tab. The proposed `:dir(rtl)` selector targeted the link cell for the fade. Quartz’s CSS build rewrote it into a list of language selectors. English Home content with RTL direction still received the original whole-table mask, which dimmed pinned letters. All three reviewers requested revision. Cycle 47 applies the mask to the links cell in both directions and removes the dependency on language detection. The graph and scroll-restoration implementation remained the same across these two styling cycles. The build emitted 913 files, 167 tests passed, and the type-check output matched baseline. [Six screenshot pairs and surrounding pages](design-evidence/refresh-repair/cycle-46/screenshots.json) · [Four RTL builds](design-evidence/refresh-repair/cycle-46/rtl-phone.webp) · [Reviewer and director decisions](design-evidence/refresh-repair/cycle-46/reviews.json)

## Cycle 45 · Renderer ownership, RTL statuses and fractional zoom

[Graph renderer disposal](quartz/components/scripts/graphRenderer.ts) was narrowed to resources owned by each application. [The scroll script](quartz/components/scripts/scrollableTables.inline.ts) now handles fractional endpoint offsets, and [custom.scss](quartz/styles/custom.scss) uses logical alignment and a font-relative fallback inset for the status text. These changes resolved the failures from cycle 44. The reviewers found the physical-right mask dimmed the pinned row headers in RTL, where the label text now sits closer to that edge. They also traced an inherited AZ-900 focus problem to its text and external icon occupying separate bidirectional fragments. All three requested revision. The build emitted 913 files, all 167 tests passed, and the two inherited dependency diagnostics remained. [Six paired widths and themes](design-evidence/refresh-repair/cycle-45/screenshots.json) · [Independent decisions](design-evidence/refresh-repair/cycle-45/reviews.json)

## Cycle 44 · First graph lifecycle and table repair

The first implementation added the [graph controller](quartz/components/scripts/graph.inline.ts), [renderer](quartz/components/scripts/graphRenderer.ts) and [regression test](quartz/components/scripts/graphRenderer.test.ts), registered the controller in [quartz.ts](quartz.ts) and removed the page-wide graph rerender from the [dialog integration](quartz/components/scripts/graphDialog.inline.ts). The [Home markup](content/index.md), [table script](quartz/components/scripts/scrollableTables.inline.ts) and [stylesheet](quartz/styles/custom.scss) kept the two short status values beside their labels in English and restored table position on ordinary and rapid refreshes. Chrome and Brave kept one local graph under repeated initialization.

All three reviewers requested revision. A pending global renderer could clear resources still used by the local graph. The short statuses also scrolled away with JavaScript disabled or RTL enabled. A fractional endpoint bigger than the rounded range could produce an invalid stored ratio. The production build emitted 913 files and 167 unit tests passed. The first graph test fixture produced one additional TypeScript diagnostic. Cycle 45 corrected these cases and repeated the browser checks. [Phone comparison](design-evidence/refresh-repair/cycle-44/table-390-dark.webp) · [All paired screenshots](design-evidence/refresh-repair/cycle-44/screenshots.json) · [Independent decisions](design-evidence/refresh-repair/cycle-44/reviews.json)

## Cycle 43 · Callout keyboard and Search behavior

Foldable callouts keep their original blockquote and put native `details` and `summary` inside it. Quartz Search can find the title through its existing blockquote selector. Selecting “Legacy Applications” now scrolls to the highlighted title and leaves it closed. Selecting “employee requires older version” opens the folded WinGet note and scrolls the highlighted phrase into view. At a 900px viewport, both matches landed at approximately y=436 in light and dark mode. Ordinary navigation preserves each note’s authored state. [Light Search comparison](design-evidence/callout-review/corrected/search-light.webp) · [Dark comparison](design-evidence/callout-review/corrected/search-dark.webp) · [Measurements](design-evidence/callout-review/corrected/search-states.json)

The [transformer](quartz/plugins/transformers/calloutDisclosures.ts) retains the original classes used for theme colors. It removes the old JavaScript disclosure classes to avoid handling activation twice. [Navigation highlights](quartz/components/scripts/navigationHighlights.inline.ts) watches for Quartz inserting an actual Search match in a foldable callout body. It reveals only closed disclosures containing the match. In [custom.scss](quartz/styles/custom.scss) the native disclosure contains its body’s paragraph margins and allows room for the full focus outline on wrapped links. [Transform tests](quartz/plugins/transformers/calloutDisclosures.test.ts) · [Wrapped link focus](design-evidence/callout-review/corrected/link-focus.webp)

All 54 matched screenshots retained the original panel dimensions. The six static callouts retained their original presentation. The five native disclosures work with keyboard, pointer and touch, including with JavaScript disabled. Chrome, Brave and Firefox each passed both real WinGet Search result selections at desktop and phone sizes. The production build emitted 913 files, 166 tests passed, and the 252 routes retained their heading IDs and link destinations. The separate repository type check still reports the two original dependency declaration errors. [Phone](design-evidence/callout-review/corrected/disclosures-390.webp) · [Tablet](design-evidence/callout-review/corrected/disclosures-900.webp) · [Desktop](design-evidence/callout-review/corrected/disclosures-1440.webp) · [All captures](design-evidence/callout-review/corrected/captures.json) · [Cross-browser checks](design-evidence/callout-review/corrected/browser-results.json) · [Build results](design-evidence/callout-review/corrected/build.json)

| Independent reviewer | Decision and observations |
| --- | --- |
| Visual Design | **APPROVE.** All 12 real WinGet Search selections identified the matched text in the viewport. The trailing arrow, focus ring and all 11 panel heights passed the six width and theme combinations. |
| Responsive and Accessibility | **APPROVE.** Real Chromium and WebKit result selections kept focus on Search. Closing a disclosure removed its link from the accessibility tree. Touch, JavaScript-disabled activation, forced colors and 400% native zoom passed. |
| CSS and Quartz V5 | **APPROVE.** A nested title match opened only its enclosing disclosure. A nested body match opened both. Three repeated render events left one observer and leaving the article removed it. |
| Design Director | **APPROVE** for local acceptance. Reproduced the previous regressions and verified the fixes. The original left edge of the Outlook link focus ring is now fully painted. |

One Quartz Search limitation remains. On both the original and corrected site, a phrase such as “WinGet with --all” spanning part of an inline code element scrolls to the callout without generating a highlight. The panel stays folded until opened by the reader. A generated match in a folded body opens the panel automatically. [Inline search trials](design-evidence/callout-review/corrected/inline-search.json) · [Independent decisions](design-evidence/callout-review/corrected/reviews.json)

## Cycle 42 · First callout disclosure implementation

The baseline had 11 callouts across six published pages. Six were static, four were authored open and one was authored closed. The existing tinted surfaces, Source Serif 4 text and spacing fit the article design. Two interactions failed in Chromium and WebKit. Tab skipped the closed “Legacy Applications” title in the WinGet article. In Shared Mailboxes, the link inside the closed callout remained focusable and appeared in the accessibility tree.

The first [build-time transformer](quartz/plugins/transformers/calloutDisclosures.ts) replaced the foldable blockquote with HTML `details` and its title with `summary`. The browser owns the open state, keyboard actions and hiding of descendants. [quartz.ts](quartz.ts) registers the transformer after Obsidian markup is parsed. [custom.scss](quartz/styles/custom.scss) places the chevron at the trailing edge and keeps the focus outline inside the summary. The six static callouts retain their existing markup and appearance. The [regression tests](quartz/plugins/transformers/calloutDisclosures.test.ts) cover rich titles, nested disclosures, idempotence and a title with no content to disclose. [HTML disclosure semantics](https://html.spec.whatwg.org/multipage/interactive-elements.html#the-details-element)

Browser captures at 390, 900 and 1440 CSS pixels in light and pure-black themes produced 54 matched views. Panel width and height matched in every pair. Native Tab reached the WinGet summary at each width in each theme. Chrome, Brave and Firefox exercised the closed link, keyboard and pointer operation, JavaScript-disabled disclosure, repeated Quartz renders, history navigation and surrounding controls. All 11 callouts retained their titles, body text, links and authored initial state. [Phone](design-evidence/callout-review/disclosures-390.webp) · [Tablet](design-evidence/callout-review/disclosures-900.webp) · [Desktop](design-evidence/callout-review/disclosures-1440.webp) · [Full capture inventory](design-evidence/callout-review/captures.json) · [Browser results](design-evidence/callout-review/browser-results.json)

The production build emitted 913 files, all 166 tests passed, and changed source files passed Prettier. All 252 HTML routes, heading IDs, link destinations, fonts and both main browser scripts matched the accepted heading-cue build. The full-repository type check reported its two pre-existing dependency declarations. [Build and integrity results](design-evidence/callout-review/build.json)

| Independent reviewer | Decision and observations |
| --- | --- |
| Visual Design | **APPROVE.** The trailing chevron and full-row focus made the control recognizable. The 58–61px rows matched the original at all three widths. |
| Responsive and Accessibility | **APPROVE.** The folded body left the accessibility tree and Tab order. A wrapped link retained its visible focus ring with minor clipping on its left edge, also present in the baseline. |
| CSS and Quartz V5 | **REVISE.** In a real Search result, selecting “Legacy Applications” opened the WinGet article at the top. The plugin could no longer find the title. A match inside the folded body also stayed offscreen. |
| Design Director | **REVISE.** Reproduced both cases at 900px. The original Search placed the title around the middle of the screen. The proposed replacement left it 1,767px down the page. The design was rejected pending correction. |

[First candidate reports](design-evidence/callout-review/reviews.json) · [Search comparison](design-evidence/callout-review/corrected/search-light.webp)

## Cycle 41 · Following a section link

The reading column now marks the heading reached through Contents, a heading permalink, a cross-article section link or a direct fragment load. A two-pixel rule sits in the outer margin beside the first line. The heading keeps its full ink and its original position. With normal motion the rule holds for 1.5 seconds and fades over 400ms. Reduced motion leaves it static until the reader follows another destination or leaves the article. [Phone](design-evidence/section-cue/heading-390.webp) · [Tablet](design-evidence/section-cue/heading-900.webp) · [Desktop](design-evidence/section-cue/heading-1440.webp)

The research and independent preflight both found that Quartz scrolls and uses `history.pushState()` for Contents links. In Chromium and WebKit, `:target` could still select a previous heading. The existing [fragment router](quartz/components/scripts/spa.inline.ts) marks the heading it actually navigates to. [custom.scss](quartz/styles/custom.scss) owns the placement, color and motion. Activating the same link again replays the cue. Passive scroll and browser history retain their existing behavior. [MDN on fragment targets](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:target)

The matched browser captures cover 390, 900 and 1440 CSS pixels, both themes and both motion settings. Real Contents activations kept identical heading bounds across all 12 comparisons. The neighboring controls, Home, archive, Search, Explorer, code and graph appear in the context sheets. The production build emitted 913 files and all 164 unit tests passed. Changed sources passed Prettier. The two pre-existing type-declaration errors for `micromorph` and `remark-parse/lib` were identical in the original and candidate. [Screenshot inventory](design-evidence/section-cue/screenshots.json) · [Build and route checks](design-evidence/section-cue/build.json)

| Independent reviewer | Decision and observations |
| --- | --- |
| Visual Design | **APPROVE.** The mark distinguished the final heading even when the browser could scroll no farther. It aligned with the first line of a wrapped Azure heading at double the normal text size. |
| Responsive and Accessibility | **APPROVE.** The mark measured 6.31:1 contrast in light and 12.36:1 in dark. It remained visible after a 9,000px keyboard jump and fit the gutter at 400% browser zoom. |
| CSS and Quartz V5 | **APPROVE.** Repeat activation kept one marker. Back and Forward restored the prior location without a stale marker. The CSS reuses the theme accent and forced colors resolve to system text ink. |
| Design Director | **APPROVE** for local acceptance. Independent keyboard checks matched position and focus at 320, 900 and 1440px. No material defect or requested correction. |

Google Chrome, Brave and Firefox passed 84 paired state checks in the disk-space and Adobe articles, and on Home. The Home table kept all three rows and ten links. Each tested desktop cold visit had one graph canvas. [Browser results](design-evidence/section-cue/browser-results.json) · [Independent reports](design-evidence/section-cue/reviews.json)

## Extended optimization · twenty new evaluations

The historical audit found **49 prior numbered evaluations**. The original redesign and follow-up used numbers 1–10, the continuous optimization series used 1–16, the cross-browser typography series used 1–3, and the publication/navigation series used 1–20. Each entry identifies an observed behavior or a test. All 118 linked screenshots and JSON files opened successfully. Some early revisions share the final gallery and written test record. Their rejected intermediate images are not individually archived in the repository. The two stylesheet reviews in the previous navigation batch are already included in its 20 evaluations. [Per-cycle historical audit](design-evidence/extended-review/historical-audit.json)

The next 20 evaluations continue the publication/navigation numbering at **21–40**. The baseline was the last locally accepted build, `index-0731cabb.css`. The live site still served `index-530afd62.css` during the reload investigation. Browser trials used temporary styles over the baseline. The only implementation file in this batch is [custom.scss](quartz/styles/custom.scss). Research references included the heading, metadata and in-page contents in Anthropic’s research article and the W3C guidance on reflow, visible keyboard focus and non-text contrast. [Anthropic research article](https://www.anthropic.com/research/claude-black-hole-physics) · [Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) · [Keyboard focus](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) · [Non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

| Evaluation | Comparison and observed result | Decision and captures |
| --- | --- | --- |
| 21 · Article titles | Measured all 56 article headings. Loosening tracking or balancing lines changed where the long Defender product name broke on phone. Neither trial saved height at the three default sizes. | Retain the existing responsive scale and tracking. [Title comparison](design-evidence/extended-review/A1.webp) |
| 22 · Long-form type | Compared licensed Source Serif 4 with SN Pro on 11 tutorial paragraphs, then increased the existing serif leading to 1.7. The larger leading added 100px on desktop. | Retain Source Serif 4 for prose and SN Pro for navigation. [Body type](design-evidence/extended-review/A2.webp) |
| 23 · Blog listing size | Enlarged the headline on every Blog entry by 6%, holding dates and tags constant. On phone, multiline headlines increased from 21 to 27. | Retain the listing scale. [Archive](design-evidence/extended-review/A3.webp) |
| 24 · List indentation | Tested the deepest authored lists with smaller indentation. It recovered one line in the 390px enlarged-text trial and none at 320px with doubled type. | Keep the distinction between numbered steps and nested options. [Nested list](design-evidence/extended-review/A4.webp) |
| 25 · Code in table cells | Tested nonwrapping commands and unstyled chips. With doubled type at 320px the no-wrap table needed 962px of local travel, up from 923px. | Retain the 14.5px default TX-02 and wrapping. [Commands](design-evidence/extended-review/A5.webp) |
| 26 · Secondary ink | Made date, reading time, breadcrumb ancestor and current breadcrumb the same gray. On black this flattened roles whose current contrasts range from 9.14:1 to 19.26:1. | Keep the solid role-specific inks. [Metadata](design-evidence/extended-review/B1-header.webp) |
| 27 · Link hover | Applied a thicker uniform underline in a callout, the certification table and a backlink. The existing inks stayed distinguishable on all six sampled surfaces. | Retain the existing link treatments. [Callout](design-evidence/extended-review/B2-callout.webp) |
| 28 · Graph palette | Compared actual visited/current/ordinary nodes across a theme switch. The alternate dark accent improved current-to-visited contrast but reduced visited-to-surface contrast from 12.36:1 to 7.03:1. | Keep the palette. [Rendered graphs](design-evidence/extended-review/B3-graph.webp) |
| 29 · Background motion | Ran a one-shot 180ms page-color transition with actual text and reduced motion. Title contrast briefly reached 1.03:1 in one direction and 1.14:1 in the other. | Keep immediate theme changes and static reading surfaces. [Transition frames](design-evidence/extended-review/B4-background.webp) |
| 30 · Selecting syntax | Selected actual TX-02 on an authored highlighted line. The selection fill previously differed from the marked-line fill by only 1.09:1 on ivory and 1.22:1 on black. The inverse selection yielded 5.22:1 and 5.64:1. | Use the code palette for text selection. System selection colors retain control in forced colors. [Selection](design-evidence/extended-review/B5-selection.webp) |
| 31 · Short-window Search | Compared a tighter Search header in short landscape and enlarged-font windows. It freed 25px in the most constrained case. It still could not fit a complete large result. The existing list revealed the selected title and continued to scroll. | Retain the layout. [Search](design-evidence/extended-review/C1.webp) |
| 32 · Backlinks and footer | Compared 44px targets with current spacing. On tablet this added 45px to the backlink list and 26px to the footer. A separate first-Tab test exposed focus at y=2404px in a 900px window on a long article. | Retain spacing. See the correction and gate below for keyboard focus and rail sizing. [Targets](design-evidence/extended-review/C2.webp) · [Focus](design-evidence/extended-review/focus.webp) |
| 33 · Nested Contents | Deepened indentation by 9.61px. The sample 14-line phone list grew to 15 lines. The existing indent distinguished sections and the fragment target remained visible. | Retain the existing indent. [Contents](design-evidence/extended-review/C3.webp) |
| 34 · Reader toolbar | A static short-window toolbar reclaimed up to 135px while scrolling. Escape from Search then returned focus to a toolbar control outside the window. | Keep the sticky toolbar. [Reader mode](design-evidence/extended-review/C4.webp) |
| 35 · Embedded SVG | Checked all 12 SVG article assets. One transparent external object had five authored black connectors on the black page. They measured 1:1 in Linux WebKit. Chromium drew its own white backing. | Apply ivory only behind the affected object in dark mode. [Framework connectors](design-evidence/extended-review/C5.webp) |
| 36 · Certification table keyboard focus | Tested native Tab and reverse Tab through all ten links with the accepted unpin-on-focus behavior and a pinned-header/scroll-padding alternative. The existing behavior exposed all tested target centers. | Keep the existing keyboard treatment. [Table focus](design-evidence/extended-review/D1.webp) |
| 37 · Search transparency | Compared 75% page ink and 2px blur with 88% ink and no blur over article imagery. Both retained eight Azure options and the selected result. Small asynchronous preview differences were excluded from the comparison. | Keep the existing overlay. [Search curtain](design-evidence/extended-review/D2.webp) |
| 38 · Skip-link placement | Moved the first focused link from the leading corner to the center. Its 44px height and successful activation stayed the same. Centering covered three mobile toolbar items versus two. | Keep the leading corner. [First keyboard stop](design-evidence/extended-review/D3.webp) |
| 39 · Explorer scrollbar | Compared the current fine-pointer scrollbar with a wider and brighter thumb. At 900px the list lost 5px of usable width and its expanded tree grew by 168px. | Retain the thin desktop and native touch behavior. [Scrollbars](design-evidence/extended-review/D4.webp) |
| 40 · Diagram source fallback | Blocked the Mermaid request on the Azure documentation article. Four phone sources required horizontal scrolling, including a 229px hidden tail. Soft wrapping exposed every character and preserved the original clipboard text. | Wrap raw source until an SVG exists. [Fallback](design-evidence/extended-review/D5.webp) |

The detailed measurements cover Chromium, Firefox and Linux WebKit as indicated in each series. Standard cases used 390, 900 and 1440 CSS pixels in light and pure-black themes. Separate tests exercised short windows, emulated system colors, real native font preferences and browser zoom. [Type measurements](design-evidence/extended-review/type.json) · [Theme and graph measurements](design-evidence/extended-review/states.json) · [Responsive measurements](design-evidence/extended-review/responsive.json) · [Interaction measurements](design-evidence/extended-review/interactions.json)

### Independent implementation gate

| Built stylesheet | Visual Design | Responsive and Accessibility | CSS and Quartz V5 | Disposition |
| --- | --- | --- | --- | --- |
| `67e9fa8e` · code selection, SVG backing, fallback source | **APPROVE** all three | **APPROVE** all three | **APPROVE** all three, **REVISE** batch | Retained the changes. First keyboard focus on the footer could still land below the viewport. |
| `4fad1124` · expose image geometry during footer focus | **REVISE** | **REVISE** | **REVISE** | Rejected. Changing image layout upon focus transfer pushed reverse Tab and the next forward Tab outside the tablet viewport. |
| `4755a9aa` · keep unsized images in layout | **APPROVE** four, hold batch | **APPROVE** four, hold batch | **APPROVE** four, hold batch | Accepted the static image treatment after forward and reverse traversal. Reopened the desktop rail. In WebKit both scrollable lists could collapse to 0px when Contents and Backlinks appeared together. |
| `0d183d32` · give the rail an automatic flex basis | **APPROVE** five in the sampled articles | **REVISE** rail | **REVISE** rail | Rejected the rail treatment. Tests on a different article with 16 headings and a single backlink found the link still had zero visible height in short desktop windows immediately above the 32rem breakpoint. |
| `28d2150b` · give both lists a 50% basis and retain the content-height cap | **APPROVE** five | **APPROVE** five | **APPROVE** five | On the asymmetric page at 513px height, Contents had a 98px scroll area and the single backlink retained its 29px row. At 512px the existing whole-rail scroller remained usable. |

Independent reviewers examined the actual comparison builds, both themes, the six standard layout states and the additional boundary conditions above. For each research question they assessed whether the trial was worth adopting. For each implementation they returned a separate verdict. The final code, SVG and diagram pairs use Linux WebKit at the same dimensions and theme. [Phone](design-evidence/extended-review/components-390.webp) · [Tablet](design-evidence/extended-review/components-900.webp) · [Desktop](design-evidence/extended-review/components-1440.webp) · [Long Contents and single backlink](design-evidence/extended-review/rail-asymmetric.webp) · [Assessment records](design-evidence/extended-review/reviews.json)

### Whole-system checks

- Inspected the CSS parsed by the browser. Only the shared rail’s flex declaration changed in an existing rule. Five added rules cover unsized article images, one exported SVG, raw Mermaid source and two native selection selectors. The build retains 25 page stylesheets and the existing Quartz layer, container queries, font assets and script resources. [CSS and build integrity](design-evidence/extended-review/integrity.json)
- Measured all 161 nonredirect pages in both builds at 320, 801 and 1200px with images and external requests blocked for the text-layout sweep. No page acquired horizontal overflow or changed its horizontal title or main-column bounds. Dedicated loaded-image, real-graph and delayed-asset checks covered the affected elements separately. [Validation results](design-evidence/extended-review/validation.json)
- Tested all ten Mermaid diagrams on their five actual pages at 390, 900 and 1440px in both themes. All 60 loaded cases produced the SVG and had one visible Copy. All 60 blocked-network cases kept the full authored source within its container. Native Firefox at 400% kept the source readable. Forced-colors selection retained the system inks. [Diagram census](design-evidence/extended-review/validation.json)
- WebKit exercised all 18 pages that combine Contents and Backlinks at desktop heights of 513, 600 and 900px in both themes and both motion settings. All 216 open-list cases retained positive height in both lists and a hittable backlink. The independent reviewers also traversed both ends of each list on the 16-heading, one-backlink example. [Rail measurements](design-evidence/extended-review/validation.json)
- In seven alternated cold browser contexts per build and route, Home and the image-heavy Device Control article had the same median layout shifts (0.0580 and 0.0275) and font transfer. Local CSS transfer grew by 573 bytes. Median largest contentful paint changed from 144 to 124ms on Home and 132 to 140ms on the article. These are local observations. [Performance measurements](design-evidence/extended-review/validation.json)
- Actual Chrome and Brave each opened five representative pages and a populated Search dialog at ten combinations of width, theme and browser font preference. The final runs used the visible Search launcher. An intermediate hotkey-only automation run timed out before the dialog opened. Separate settled keyboard flows validated the shortcut and focus return. The 252 HTML paths, titles, metadata, canonical links, 160 search entries, all 22 JavaScript resources and font files matched the baseline. Quartz emitted 913 files, the 164 unit tests passed and the SCSS passed formatting. The full repository checker still reports its two existing dependency declaration errors. [Integrity](design-evidence/extended-review/integrity.json)
- Delaying two images without intrinsic dimensions could still move a focused footer link by 649px after download. A CSS scroll-anchor trial stabilized the footer, but when readers scrolled back into prose while the footer still held keyboard focus, the trial moved their reading position by 359px in both engines. The baseline stayed within 1px. A separate browser trial supplying the two actual PNG dimensions reserved their space. The remaining fix belongs to the image markup. [Keyboard and reading-position trials](design-evidence/extended-review/validation.json)

### Final independent decision

The Design Director **APPROVED** all five local changes in `index-28d2150b.css` after reviewing the three independent assessments, the intervening rejection decisions and the final build. The Director independently reproduced the footer and WebKit rail failures on prior builds and verified the corrections. This closes **20 new evaluations, 69 across the recorded series**. No further CSS trial demonstrated a material improvement in the tested scope. The production graph race, cold image dimensions and the reported table state are tracked separately. [Signed assessments](design-evidence/extended-review/reviews.json) · [Director’s browser comparison](design-evidence/extended-review/director.webp)

### Published Home refresh investigation

On the live site, ordinary Chrome and Brave reloads can produce two canvases for the same 160 unique notes. The renderer starts on readiness and Quartz’s initial navigation event can start it again while Pixi initialization is in flight. The installed plugin checks whether a render is obsolete before awaiting initialization. It appends the old canvas after the wait. A local prototype checked again immediately before mounting and disposed the stale renderer. It preserved one local graph, the global graph dialog and reduced-motion teardown in both browsers. This is a runtime prototype outside the accepted stylesheet. [Live graph comparison](design-evidence/extended-review/live-graph-reload.webp) · [Replay measurements](design-evidence/extended-review/live-reload.json)

The Home table retained one wrapper, three rows and ten reachable links across 36 public Chrome and Brave samples. Four 900px samples still showed the right-edge fade 90ms after reaching the end; measured scroll-event delivery took up to 172ms and the fade cleared. Twelve rapid double-refresh trials on the live site and twelve on the frozen preview reset the table’s nested scroll position to the first column. The table could still reach the right edge afterward in every trial. A persistent disappearance, clipping or loss of scrolling has not been reproduced. A capture of the reader’s affected state would distinguish that case. [Home table after two refreshes](design-evidence/extended-review/live-home-table.webp) · [Timings and rapid reloads](design-evidence/extended-review/live-reload.json)


## Explorer, right column and pure-black typography · cycles 14–20

Seven further evaluations followed the thirteen recorded below. Two stylesheet candidates went through the full independent review gate. The published stylesheet, `index-530afd62.css`, served as the baseline. Three independent reviewers inspected each implementation against that baseline. The Design Director requested a correction to the first candidate and approved both changes on the second. The only implementation file changed was [custom.scss](quartz/styles/custom.scss). This was a local review of the production build.

| Evaluation | Scope |
| --- | --- |
| 14 | Explorer wrapping, spacing and alignment with the article and Graph/Contents column |
| 15 | Independent comparisons of secondary and primary ink on pure black |
| 16 | Current Explorer file and folder in forced colors |
| 17 | Keyboard and pointer access to Copy across responsive initialization |
| 18 | Site-wide page reflow and mobile clipping |
| 19 | Quartz navigation, Search, focus and browser history |
| 20 | Live font preferences, adjacent hit targets and the corrected stylesheet |

### Explorer, reading column and dark text

- **Explorer spacing.** On the published site, all 56 Blog labels used a 4px sibling gap. File links measured 15px/21px at weight 450 and folder links 15px/21px at 550. The visible Explorer heading measured 16px/20px at 600. Continuation lines aligned with the first glyph. The long Defender title occupied two lines at 390px, six at 900px and three at 1440px. Additional wrapped lines explain the apparent differences in spacing. Fresh sessions reproduced those measurements. [Published measurements](design-evidence/navigation-review/measurements.json)
- **Right column.** At 1440×900 the top of the Graph panel and the article header both sat at y=63px. On the article the breadcrumb occupies the first line and the title starts at y=96.6px. The Graph and Contents labels share a text edge. Article headings and prose share their own text edge. At 900px and 390px, article Contents moves below the metadata. The mobile index omits Graph. The reviewers retained this alignment. [Desktop light and black views](design-evidence/navigation-review/desktop.webp)
- **Black theme.** Separate Explorer, Contents and dark-navigation reviewers compared rendered alternatives. The existing solid secondary ink, `#ababab`, measured 9.14:1 on black. The current Explorer item measured 11.91:1 on its selected fill. At 80% and 65% opacity, secondary ink dropped to 6.00:1 and 4.18:1. In Contents, the brighter solid alternative drew attention away from the article. A separate side-by-side article trial compared published prose `#f5f5f5` (19.26:1 on black) with `#e4e4e4`. The existing palette and full text opacity were retained. [Explorer](design-evidence/navigation-review/dark-explorer.webp) · [Contents](design-evidence/navigation-review/dark-contents.webp) · [Article text](design-evidence/navigation-review/dark-prose.webp)

### Implementation and independent review

| CSS review pass | Implementation and defects | Visual Design | Responsive and Accessibility | CSS and Quartz V5 | Design Director |
| --- | --- | --- | --- | --- | --- |
| 1 · Initial stylesheet `index-a3308b2a.css` | Added a forced-colors underline for the current Explorer file or folder. Kept the original Copy button as the single exposed action after responsive reinitialization. Restricted Copy’s transition to paint colors. | **APPROVE** both. Current and focused items were distinguishable. Clipboard and keyboard traversal worked. | **APPROVE** both. Touch, keyboard, system-color cues and native Firefox zoom passed. | **APPROVE** Explorer, **REVISE** Copy. At 40ms after text enlargement the Copy and Expand hit targets overlapped by 20.58px. | **REVISE.** Reproduced up to 33.20px of overlap. Rejected the combined stylesheet and requested a scoped correction to Expand. |
| 2 · Corrected stylesheet `index-0731cabb.css` | Limited Expand transitions to opacity and paint colors. Both controls now adopt the new font-relative geometry together. Reduced motion still disables the transitions. | **APPROVE** both. Text grew and shrank with separate controls in every sampled frame. Surrounding type and row heights matched the baseline. | **APPROVE** both. Immediate hit tests succeeded after enlargement and shrink. Keyboard focus stayed on the original Copy across breakpoints. | **APPROVE** both. Checked all 48 pointer/touch activations, the cascade, startup and repeated page renders. The implementation changes one stylesheet. | **APPROVE** both within the visual scope. Confirmed the correction and retained the separate plugin findings. |

The reviewers used the actual Home, Blog and article pages, mobile Explorer, Search, diagrams and graph, in light and pure-black dark themes at 390, 900 and 1440px. Forced-color file and folder examples use both system palettes. The extra Copy buttons remained measurable for Quartz and stayed outside the accessibility tree. The second review confirmed that the control overlap was resolved. Native browser font-size changes now leave 4.80px clearance at 16px and 9.59px at 32px. Copy returned the exact 125-character PowerShell example and 154-character Mermaid source. [Three-build enlargement comparison](design-evidence/navigation-review/control-resize.webp) · [Independent assessments and director decisions](design-evidence/navigation-review/reviews.json)

| Matched before and after in both themes | Mobile | Tablet | Desktop |
| --- | --- | --- | --- |
| Current Explorer item in forced colors | [390px](design-evidence/navigation-review/current-390.webp) | [900px](design-evidence/navigation-review/current-900.webp) | [1440px](design-evidence/navigation-review/current-1440.webp) |
| Keyboard focus on Copy after a breakpoint round trip | [390px](design-evidence/navigation-review/copy-390.webp) | [900px](design-evidence/navigation-review/copy-900.webp) | [1440px](design-evidence/navigation-review/copy-1440.webp) |

### Regression checks and open findings

- Measured all 161 non-redirect documents at 320, 801 and 1200px in the baseline and corrected build. None gained horizontal page overflow or changed its title or main-column bounds. This text-layout sweep blocked image and video requests. Separate loaded-image tests at 320px and 390px moved a 15px-radius illustration underneath the mobile toolbar. Across Chrome-engine and WebKit captures in both themes, the toolbar region stayed pixel-identical. [Regression measurements](design-evidence/navigation-review/regression-checks.json)
- Rechecked all 23 tables in Chrome and WebKit at all three widths in both themes. Fitting tables had no fade. Every overflowing table cleared its right fade at the end and restored it on returning to the start. In Chromium and WebKit, navigating article → Blog folder → Back kept a single underlined current item on the matching route in all six viewport/theme settings. [Table edge results](design-evidence/navigation-review/regression-checks.json) · [History and resize results](design-evidence/navigation-review/measurements.json)
- Google Chrome, Brave and Edge each rendered ten combinations of width, theme and native font preference across five pages and Search. All 150 page layouts and 30 Search states fit. In these browsers regular inline and fenced TX-02 measured 14.5px at the 16px browser setting, 21.75px at 24px and 29px at 32px. Firefox 159 at native 200% and 400% zoom preserved local code scrolling. Forced colors and touch were emulated. Native Safari, physical mobile hardware and screen-reader speech remain outside this matrix. [Browser measurements](design-evidence/navigation-review/regression-checks.json)
- Quartz emitted 913 files. All 164 unit tests and the stylesheet-format check passed. The 252 HTML routes and both main JavaScript bundles matched the baseline. The content index retained all 160 entries. Seven generated folders picked up new `created` timestamps from the repository snapshot. The full repository type check still reports the baseline declaration failures for `micromorph` and `remark-parse/lib`. [Build and integrity results](design-evidence/navigation-review/regression-checks.json)
- **Existing diagram failure.** Crossing the phone/tablet breakpoint can replace all six diagrams on *The Microsoft Azure Documentation* with syntax-error graphics until reload. The graph integration requests a page-wide render, and the Mermaid plugin then reads text from its rendered drawing. This also happens on the baseline. CSS now exposes one correct Copy action, while repeated renders still create hidden duplicate elements and listeners. The graph and clipboard integration fixes are tracked separately. [Breakpoint screenshots](design-evidence/navigation-review/diagram-resize.webp) · [Backlog](DESIGN_BACKLOG.md)

## Publication audit and cross-browser font sizing

Two changes passed this series. TX-02 inline code, fenced code and sticky line numbers now share a 14.5px default. Mermaid’s Copy and Expand controls sit above the drawing. Copy works while the diagram module loads or if its request fails. An available Expand button supports keyboard focus and touch. The implementation changed only [custom.scss](quartz/styles/custom.scss). The accompanying records are [the component inventory](COMPONENT_AUDIT.md), [design system](DESIGN_SYSTEM.md), [decisions](DESIGN_DECISIONS.md), [backlog](DESIGN_BACKLOG.md) and the evidence linked below.

### Evaluation history

The scores use the brief’s category order and weights. The Director scored the artifact examined, so repeated measurements of the same build can have the same score. The research trials ran in real browsers and did not modify the source.

| Cycle | Evaluation and decision | Score / 10 |
| --- | --- | ---: |
| 1 · Inventory | Inspected the enabled Quartz plugins and frames and parsed all 252 HTML files. Browser checks covered rare components including both SVG embeds, the one video, numbered and marked code, collapsible callouts and Mermaid. Identified invisible touch Expand and overlapping diagram content. [Component audit](COMPONENT_AUDIT.md) | 8.375 |
| 2 · References and layout | Anthropic’s rendered research pages and Quartz shared ivory and primary ink. The Quartz reading column measured 343/657/688px in the reference study. Keep its measure, black theme and restrained surfaces. OpenAI’s research index and article supported the separation of headlines, metadata and navigation. Direct OpenAI browser requests met a challenge, so no pixel comparisons were inferred. [Anthropic research](https://www.anthropic.com/research) · [Comparison](design-evidence/publication/anthropic-board-1440-light.jpg) · [OpenAI research](https://openai.com/research/index/) | 8.375 |
| 3 · Article typography | Compared 14, 14.5 and 15px TX-02, serif versus SN Pro prose and several title treatments. Choose the 14.5px browser trial with inherited line numbers. Keep the existing 22px block line height, serif title scale and 16–18px prose. The 15px alternative increased wraps. [Type trials](design-evidence/publication/type-code-900-light.webp) · [Headings](design-evidence/publication/type-heading-390-light.webp) | 8.450 |
| 4 · Archive | Compared the baseline rows with increased vertical padding. It cost one complete entry at each width. The baseline maintained date, tag and title separation. Search presented eight results for Azure and revealed the keyboard-selected result in narrow and short windows. [Archive and Search](design-evidence/publication/archive-search.webp) | 8.375 |
| 5 · Light surfaces | Checked the warm code panel, inline chip, selected row and eight Shiki palette pairs. Body ink measured 17.50:1 on the canvas, metadata 6.26:1 and inline code 14.73:1. The weakest sampled highlighted syntax pairing measured 4.60:1. Keep the light palette. [Color measurements](design-evidence/publication/palette.json) | 8.375 |
| 6 · Dark surfaces | Verified the #000000 canvas with body ink at 19.26:1, metadata at 9.14:1 and inline code at 13.88:1. Checked the comment override across the corpus and the dark syntax on the actual selection fill. The lowest sampled dark highlighted pairing measured 5.44:1. [Color measurements](design-evidence/publication/palette.json) | 8.375 |
| 7 · Graph and tables | Exercised 23 actual tables at three widths in both themes, in Chrome and WebKit. Compared initial, middle, end, return, a trial left fade and fitting tables. Input tests covered keyboard, touch, horizontal wheel, pointer links and selection. Keep the right-only fade. Verified graph selection, hover, labels, zoom, theme switching, focus return and mobile suppression. [Graph](design-evidence/publication/motion-graph-states.jpg) · [Table edges](design-evidence/publication/table-fades.webp) | 8.375 |
| 8 · Responsive changes | Implemented the two approved trials. All three reviewers approved code sizing. All three requested corrections to Mermaid. A 38px overlap blocked Copy on a phone while the module loaded. The initialized button also faded in under reduced motion and its offset became stale during live text resizing. Rejected this first candidate, index-bc98d20d.css. [Load-state comparison](design-evidence/publication/startup-correction.webp) | 8.050 |
| 9 · Motion and stylesheet | In the corrected candidate, the dormant action is hidden, the control gap follows the font preference and reduced-motion focus is immediate. Rejected grid, stipple and drifting particles behind text. Audited the base layer, theme overrides, specificity, properties and runtime component styles. CSS display suppression failed to stop a hidden graph ticker, which needs a lifecycle change. [Motion trials](design-evidence/publication/motion-compare-390.jpg) · [Runtime counts](design-evidence/publication/graph-runtime.json) | 8.525 |
| 10 · Integrated review | New visual, accessibility and Quartz reviews approved both corrected changes. The Director independently opened both builds, repeated keyboard and failure tests, verified table behavior and accepted index-530afd62.css. [Matched phone code](design-evidence/publication/code-390.webp) · [Matched phone diagrams](design-evidence/publication/mermaid-390.webp) | 8.525 |
| 11 · Fragment and Search return | Opened the IACS Network Segmentation fragment, opened Search, typed and dismissed it. Direct touch on phone and keyboard on tablet/desktop preserved the hash, heading position, focus return and unobstructed text in all six states. A separate agent reproduced an apparent 425px jump before pointerdown with the automation library’s auto-scrolling click on both builds. Coordinate tap preserved the position. | 8.525 |
| 12 · Table lifecycle | Scrolled Home’s table to the end, crossed a viewport breakpoint, enabled forced colors, and scrolled by keyboard. Navigated away and back through Quartz SPA. All six states kept the correct local scroll region, cleared the forced-colors mask and retained the ability to scroll after history navigation. | 8.525 |
| 13 · Font failure, recovery and larger defaults | Blocked webfont downloads on the Azure article, restored the real assets, then doubled the browser default. Both text settings fit the document in all six cases. Fallback code preserved inline/block parity. Restored TX-02 grew to 29px in both contexts. [Final follow-up data](design-evidence/publication/followups.json) | 8.525 |

The weights were 15% each for editorial design, typography, CSS and themes, 10% each for responsive behavior and Quartz, 5% for tables, 10% for accessibility and 5% for motion. In that order the baseline scored 9/8.5/8.5/9/8.5/8/8/7/7.5. The type-only trial increased typography to 9. The rejected first candidate scored 9/9/8/9/7.5/7/8/6/7. The accepted build scored 9/9/8.5/9/9/8/8.5/7/7.5. The improvements were consistent code metrics, usable diagram controls, and clearance above labels. Existing dialog semantics, authored alternatives and the hidden graph renderer limit the relevant scores.

### Independent review of both implementations

| Reviewer | First candidate | Corrected candidate |
| --- | --- | --- |
| Visual Design | Code **APPROVE**, Mermaid **REVISE**. On the phone the larger glyphs fit the same variable definitions. A delayed request showed Expand over Copy. | Both **APPROVE**. Inspected all six theme/viewport combinations, surrounding Home, archive, Search, Explorer, article, expanded diagram and graph. Twelve unavailable/delayed cases kept Copy usable. Loaded controls cleared the drawing by 11px. |
| Responsive and Accessibility | Code **APPROVE**, Mermaid **REVISE**. Firefox zoom kept code local. A keyboard focus ring on Expand started transparent and took 200ms under reduced motion. Live text preference changes brought the controls into collision. | Both **APPROVE**. Verified immediate focus, touch, forced colors, delayed and rejected requests and 28 native Firefox reflow samples, including a 320 CSS-pixel viewport at 400% zoom with a 24px minimum font. A live 16→32px browser font change kept 9.6px between buttons. |
| CSS and Quartz V5 | Code **APPROVE**, Mermaid **REVISE**. Inspected the emitted button, package initialization order and actual browser behavior. The inert action intercepted Copy during module failure. | Both **APPROVE**. Verified the existing plugin writes its inline offset when it binds Expand. The narrow override handles live resizing, while the readiness selector keeps the unbound action out of the focus order. Both themes, all widths and unchanged page components passed the review. |
| Independent Design Director | **REVISE** for the first Mermaid implementation. Preapproved the two scoped corrections and the reduced-motion override. | **APPROVE** for both changes. Repeated the lifecycle and geometry tests against the frozen baseline. Accepted an additional 5px of internal scrolling in one tablet table. |

The three reviewers submitted independent first assessments and independent revised assessments. The Director made the final implementation decision. [Independent assessments](design-evidence/publication/reviews.json)

Before/after captures use the same content, fonts, state, viewport and theme. The numbered-code capture was repeated after the actual Copy button became available. The diagram captures wait for the initialized Expand action. Startup comparisons separately hold the module request.

| Component | 390px | 900px | 1440px |
| --- | --- | --- | --- |
| TX-02 in both themes | [Phone](design-evidence/publication/code-390.webp) | [Tablet](design-evidence/publication/code-900.webp) | [Desktop](design-evidence/publication/code-1440.webp) |
| Diagram in both themes | [Phone](design-evidence/publication/mermaid-390.webp) | [Tablet](design-evidence/publication/mermaid-900.webp) | [Desktop](design-evidence/publication/mermaid-1440.webp) |

### Browser and build results

Chrome 158.0.8127.36, Brave 1.100.58 and Edge 158.0.4370.33 ran as separate Linux executables. Each checked the homepage, archive, Azure article, command table, IACS captions and populated Search, in six normal-size and four larger-default combinations. The 150 page layouts and 30 Search cases fit. Chrome’s font inspector reported Source Serif 4 for article text and Berkeley Mono Regular/Bold for code. At 390/900/1440px the sample Azure titles were 30.2/42.3/43.5px and the surrounding prose 16.2/17.45/18px. The normal-size code measure was 14.5px throughout. All supported roles use the user’s browser preference. [Separate browser screenshots](design-evidence/publication/browser-type.webp) · [Measurements](design-evidence/publication/browsers.json)

Firefox 159 was driven through native WebDriver, including real full-page zoom and a browser minimum font setting. Playwright WebKit 27.2 covered both themes at all three widths. A broad WebKit run timed out once when opening desktop dark Search. A separate foreground replay verified eight results, selected-option semantics, tag completion, Escape and hover-preview dismissal. Linux WebKit is engine coverage. Native Safari, iOS, Android and screen-reader speech need device validation. [Navigation screenshots](design-evidence/publication/navigation-and-content.webp)

The completed table census recorded 16 overflowing tables on phone, seven on tablet and three on desktop in each theme and engine. All had local scrolling and accurate right-edge state. The extra tablet case was a 5px scroll range on the Command Injections project page. Ten diagrams opened and dismissed across all six states, with a visible 2px keyboard outline and no collision between either control and the drawing. [Chrome table measurements](design-evidence/publication/tables-chromium.json) · [WebKit table measurements](design-evidence/publication/tables-webkit.json) · [Diagram measurements](design-evidence/publication/diagrams.json)

Quartz built 913 artifacts and all 164 tests passed. The stylesheet passed Prettier. All 252 routes, titles, metadata and canonicals matched. Both JS bundles and the search index were byte-identical. The full type check still reports its pre-existing declaration errors for micromorph and remark-parse/lib. In the 28 hydrated axe scans per build the same authored image alternatives and narrow, CDN-blocked diagram source were flagged. An early scan sampled TOC references before their list IDs had been assigned. The matched hydrated scans and the Director’s targeted replay found valid references. [Integrity checks](design-evidence/publication/integrity.json) · [Accessibility results](design-evidence/publication/accessibility.json)

### Cross-browser font-sizing goal

A separate typography reviewer opened the final compiled site in **Google Chrome, Brave, Edge, Firefox and the native Linux WPE WebKit port**. Each browser rendered ten viewport, theme and font-preference combinations. Five views per combination covered article, archive, Search, command table and caption typography. Across all 250 observations the documents fit the viewport. At 16/24/32px browser defaults, ordinary code, bold code, fenced syntax and line numbers measured **14.5/21.75/29px**, and the measured line pitches were **22/33/44px**. The launch settings and runtime font preferences were applied at the browser level. Six extra Chrome checks with a 20px default at device pixel ratios of 1.25, 2 and 3 measured 18.125px code on a 27.5px pitch in both themes. Published font assets were used throughout these checks. [Five-browser screenshot comparison](design-evidence/publication/font-checks.webp) · [Font-role measurements](design-evidence/publication/font-checks.json)

### Final disposition

After the three no-change follow-ups, the independent Director checked the 16 acceptance criteria and approved this stylesheet within the visual scope. The weighted score remained **8.525/10**. The checks also confirmed a pre-existing Copy lifecycle issue. In normal motion, resizing 900→390→900px left one, then two, then three superimposed keyboard targets on both builds. Reduced motion retained one. The component inventory and backlog track that issue, diagram and callout keyboard semantics, editorial media alternatives and hidden graph rendering. [Director’s final assessment](design-evidence/publication/reviews.json) · [Follow-up measurements](design-evidence/publication/followups.json)

## Cross-browser typography and inline readability · cycle 2

The site owner found the previous 12.5–13px inline size too small after finding the earlier 15–16px published style too large. The revised style uses the existing `--code-size` token for inline TX‑02 and fenced syntax. Both measure **14px at a 16px browser default**. The new size applies to regular, bold and table code. The [SCSS rule](quartz/styles/custom.scss) changes one property. [Type scale](DESIGN_SYSTEM.md)

### Choosing the size

Three independent browser trials compared the previous size, a fixed 13.5px, a 13.5–14px range and the shared 14px token. Two reviewers initially favored the range for its phone wrapping. In Linux WebKit, 13.5px still drew a 9px capital H, the same height as the size the owner found too small. At 14px it drew a 10px capital matching the code box. At all three widths the literal `$version` now measures about 67.2px wide in both places in Google Chrome, Brave and Edge. Author-applied bold retains its weight.

Larger glyphs sometimes wrap earlier. On the 390px Chromium disk-space article, the table’s content grew from 580 to 591px inside a 355px viewport. The table became 49px taller, its final column stayed reachable, and the fade cleared at the right edge. The sampled 260px Defender paragraph kept its height. In a separate 390px sweep of 431 rendered inline runs across 44 blog articles, 117 spanned multiple lines at 14px, compared with 95 previously. The light/dark pairs below show both builds at the same zoom, content, scroll position and viewport in Chromium, Firefox and WebKit. [Phone](design-evidence/inline-readability/inline-390.webp) · [Tablet](design-evidence/inline-readability/inline-900.webp) · [Desktop](design-evidence/inline-readability/inline-1440.webp)

### Site-wide typography

Google Chrome **158.0.8127.36**, Brave **1.100.58** (Chromium 158.0.8127.42) and Microsoft Edge **158.0.4370.33** were tested as separate Linux browser applications. Each rendered Home, Blog, the Azure article, the disk-space article and the IACS article at 390, 900 and 1440px in light and pure-black dark themes. Each also rendered those routes with 320px/light and 900px/light with 24px type, and 390px/dark and 1440px/dark with 32px type. Those **150 page layouts and 30 populated Search states** fit the document viewport. The table reached its right edge, and the Azure article’s font inspection identified Source Serif 4 and Berkeley Mono. The screenshots come from the three separate Linux executables. The browser packages were extracted into the test workspace. [Browser screenshots](design-evidence/inline-readability/browser-type.webp) · [Google Chrome](https://www.google.com/chrome/) · [Brave Linux packages](https://brave.com/linux/) · [Microsoft Edge packages](https://packages.microsoft.com/repos/edge/)

| Rendered role at the normal browser setting | Phone · 390px | Tablet · 900px | Desktop · 1440px |
| --- | ---: | ---: | ---: |
| Azure article title | 30.2px | 42.3–42.7px | 43.5px |
| Article prose | 16.2px | 17.45px | 18px |
| Article H2 | 22px | 24.2px | 27.8px |
| Blog listing title | 16px | ≈18.5px | ≈18.6px |
| Explorer labels and Search input | 15px / 16px | 15px / 16px | 15px / 16px |
| Dates, captions and table text | 14px | 14px | 14px |
| Inline / fenced TX‑02 | 14px / 14px | 14px / 14px | 14px / 14px |

These measurements sample the existing responsive scales in [the design system](DESIGN_SYSTEM.md). The slightly wider Firefox tablet heading reflects its available header width. Firefox **159.0** added certifications, projects, the tag index, tag detail and 404 to the route sample, covering 66 page and Search states across both themes. Linux WPE WebKit **27.2** exercised the five main routes across the six standard settings and at double root size. Headings, metadata and navigation kept their existing scale. Native Apple Safari, iOS/Android font rasterization and physical-device accessibility settings were outside this Linux audit.

### Independent styling review

| Reviewer | Assessment |
| --- | --- |
| A · Visual Design | **APPROVE.** Inspected matched screenshots, live article, listing, table and Search pages, mobile Explorer and graph. The exact inline and block identifier widths matched. Checked 90 Chromium page layouts with 16, 24 and 32px browser defaults. The additional phone table height was an acceptable readability tradeoff. |
| B · Responsive and Accessibility | **APPROVE.** In native Firefox, regular and bold inline text matched the 14px fenced syntax. At a 24px browser default both grew to 21px. Two articles in both themes passed actual 100%, 200% and 400% zoom. The final table column stayed reachable with the keyboard and Search retained its 2px indicator. Measured inline contrast was 14.73:1 in light and 13.88:1 in dark. |
| C · CSS and Quartz V5 | **APPROVE.** Verified the shared token in the existing selector, nested inheritance, bold/italic faces, light/dark themes, reduced-motion graph behavior and Search. Inline and block code both grew to 28px at double root size. Home and Blog remained pixel-identical to the previous build in all six comparisons for each page. |


**Design Director APPROVE for cycle 2.** The director compared the two builds in 36 Google Chrome, Brave and Edge sessions and checked 12 additional single-page flows with enlarged text. Both code roles grew to 21px or 28px with 24px or 32px browser defaults. The accepted stylesheet for this cycle is `index-dd5c3831.css`. The production build emitted 913 files, all 164 unit tests passed, and the only semantic difference in compiled CSS was the inline font-size declaration.

## Browser minimum font size and archive dates · cycle 3

The site-wide checks uncovered a second issue in the Blog listing. A browser-enforced **20px minimum font size** enlarged the date text even when the nominal CSS font and grid units stayed the same. At 900px in Chrome, Brave and Edge, the first date needed 18.84px more space than its 112px track allowed. Date ink extended beyond the row, and the document became 902px wide. The same defect existed before the inline size change.

The [archive grid](quartz/styles/custom.scss) now allows the date column to grow with its contents using `minmax(var(--archive-date-width), max-content)`. With the same minimum in the same viewport, the first date track grew to 130.84px, the date ended at x878, and the document returned to 888px with the 12px scrollbar gutter. The fix keeps dates on one line in the grid. At large minimum font settings some headlines wrap one line earlier and tag columns can start at slightly different horizontal positions across rows. In Google Chrome at normal settings all 56 rows retained their positions. Phones retain the compact stacked arrangement. [Phone pairs](design-evidence/inline-readability/archive-390.webp) · [Tablet pairs](design-evidence/inline-readability/archive-900.webp) · [Desktop pairs](design-evidence/inline-readability/archive-1440.webp)

**Validation.** Checked all 56 dates in 36 candidate combinations across three branded browsers, three widths, two themes and two native minimum settings. No date exceeded its row. Replayed the broader 150-layout and 30-Search-state matrix against the final candidate. Before the foreground replay, two parallel browser runs intermittently missed the immediate post-navigation Search shortcut. The shortcut passed in the foreground after hydration on all 30 final configurations. Comparison of the two production outputs found one date-track substitution, the same 252 HTML routes, 22 byte-identical runtime scripts and an identical content index. The production build emitted 913 files and all 164 unit tests passed. The separate `npm run check` still reports the two inherited dependency declarations in the backlog.


### Archive correction rounds

The first candidate, `index-1e1a48cf.css`, corrected the date track. Visual A and CSS/Quartz C approved it. Responsive/accessibility reviewer B requested a revision after checking the last Blog row in headed Firefox. With the 20px native minimum enabled, the text of the long tag overprinted its date by about 49px at 900px and 45px on desktop. The director confirmed **REVISE**. The same tag also overlapped its date in the preceding build.

The second candidate, `index-6add4c30.css`, explicitly allows text wrapping on the existing archive tag link. Keeping the track correction and applying `white-space: normal` gives the tag two lines where it needs them. The link remains focusable and its full text is visible. At 900px in Firefox the first tag fragment ended at approximately x750 and the date began at x771. The affected row grows around 19px at normal Firefox settings and 29px at the 20px minimum. [Last row in native Firefox, both themes and all three widths](design-evidence/inline-readability/firefox-tags.webp)

| Corrected build reviewer | Findings |
| --- | --- |
| A · Visual Design | **APPROVE.** Compared the three builds across 36 Chrome combinations and inspected the native Firefox pairs. The long tag remained readable next to its date. The compact layout, tag preview, 2px keyboard outline, theme colors and 14px inline code passed. |
| B · Responsive and Accessibility | **APPROVE.** Checked regular settings and scrolled all 56 Firefox Blog rows into view at each of six width/theme combinations with the 20px native minimum. All 336 rows were free of collisions. Search, Tab, browser zoom through 400% and pointer hit tests passed. Each wrapped fragment selected the intended tag link, the date stayed separate, and the tag listing preview fit the viewport. |
| C · CSS and Quartz V5 | **APPROVE.** Independently reproduced the old Firefox collision and verified zero intersections after the change. The archive behaved at 447, 448 and 449px container widths, with dateless rows and inside tag previews. Regular WebKit Home, Blog, Search, article, table and diagram screenshots matched in all 36 comparisons with the prior build. No new dependency or selector was required. |


**Final Design Director decision · APPROVE.** The director independently ran 36 Firefox build, width, theme and minimum-font combinations. The 51.62px tablet and 45px desktop intersections disappeared in the final build. Dates and tags remained separate across all 56 rows. All three reviewers approved the corrected stylesheet and the director accepted the site-wide typography audit. The final CSS asset is `index-6add4c30.css`. At the end of this review the public site still served `index-26310706.css`.

## Cross-browser audit and inline TX-02 sizing

The public site served `index-26310706.css`. The previous local design served `index-9c9c1bbf.css`. On the same Azure Machine Configuration article, the public site rendered inline code at 15px on phones and 16px on desktop, in weight 500. The actual syntax characters inside the code box rendered at 14px and weight 400. A fresh request in all three engines returned the older published style. Expanded Explorer siblings also had a 0px top margin on that public build, compared with 4px locally. [Published site](https://husenjan.com/)

### Browser coverage

Three agents inspected actual Linux browser engines at 390 × 844, 900 × 900 and 1440 × 900 in light and pure-black dark modes. The matched pages were Home, the Blog listing, Azure Machine Configuration, Increasing Disk Space on Linux Servers, and IACS UR E26 and E27. Each engine rendered 30 combinations before the correction. Reviewers also exercised Search and Escape, the Explorer, the right edge of overflowing tables, heading and code typography, diagram sizing, and graph visibility under regular and reduced motion.

| Engine | What the audit established |
| --- | --- |
| Chromium 156.0.8078.4 | Browser glyph inspection identified Berkeley Mono in both code roles. On mobile a screenshot placed beneath the toolbar changed no pixels inside the toolbar bounds. The disk table reached its final column and cleared the right fade. The global graph and Search returned focus correctly. |
| Firefox 159.0 | Both themes reflowed at all three widths. Reviewers followed up a white scrollbar strip in headless captures using headed Firefox on X11. The headed capture showed the intended themed control. Table scrolling and focus remained usable. |
| Playwright WebKit 27.2, WPE Linux | The mobile diagram stayed within the reading column, Search displayed and dismissed its keyboard selection, and the mobile graph stayed hidden. Tablet and desktop mounted the graph under regular motion and released it when reduced motion was enabled. |

| Cross-engine comparison of Home, Blog, article and Search | Light | Dark |
| --- | --- | --- |
| Phone | [390px](design-evidence/cross-browser/pages-390-light.webp) | [390px](design-evidence/cross-browser/pages-390-dark.webp) |
| Tablet | [900px](design-evidence/cross-browser/pages-900-light.webp) | [900px](design-evidence/cross-browser/pages-900-dark.webp) |
| Desktop | [1440px](design-evidence/cross-browser/pages-1440-light.webp) | [1440px](design-evidence/cross-browser/pages-1440-dark.webp) |

### Inline sizing correction

The preceding local style let desktop inline code grow to 14.4px. The Azure article contains the same PowerShell variable, `$version`, in a fenced example and in the bold explanation beneath it. At 1440px the inline token measured 69.08px wide in Chromium, against 67.20px inside the block. The revised inline token measures 62.41px. Regular and author-emphasized inline text use the same size. Bold keeps its emphasis.

| Size at the default 16px browser setting | 390px | 900px | 1440px |
| --- | ---: | ---: | ---: |
| Previous local prose inline | 13px | 13.96px | 14.4px |
| Revised prose inline | 12.5px | 13px | 13px |
| Revised table inline | 12.5px | 12.5px | 12.5px |
| Actual fenced syntax tokens | 14px | 14px | 14px |

The one [SCSS declaration](quartz/styles/custom.scss) is `font-size: clamp(0.78125rem, 0.75em, 0.8125rem)` on the existing article inline-code rule. It scales with the browser’s default text setting. The [design system](DESIGN_SYSTEM.md) records the approved type scale. Each comparison below shows the previous and revised local build across all three engines in both themes. [Phone](design-evidence/cross-browser/inline-390.webp) · [Tablet](design-evidence/cross-browser/inline-900.webp) · [Desktop](design-evidence/cross-browser/inline-1440.webp)


### Independent acceptance of the inline correction

| Reviewer | Decision and evidence |
| --- | --- |
| A · Visual Design | **APPROVE.** Inspected both live builds and matched screenshots in both themes. On the Azure article the smaller regular and bold identifiers sit comfortably in paragraphs and lists. Phone list leading remained 26px. Search previews, table commands, mobile navigation, the archive and the surrounding headings kept their hierarchy. |
| B · Responsive and Accessibility | **APPROVE.** Tested headed Firefox at three widths in both themes, normal and enlarged native text, and 100%, 200% and 400% browser zoom on two articles. Inline contrast measured 14.73:1 in light and 13.88:1 in dark. At 400% the page reflowed to 360 CSS pixels. The last table column stayed reachable and keyboard Search retained its 2px indicator. |
| C · CSS and Quartz V5 | **APPROVE.** The compiled CSS difference is one font-size expression in the existing selector. WebKit preserved nested, bold and italic code, and at 150% root size inline text grew to 18.75–19.5px while block syntax grew to 21px. Home and Blog screenshots matched the former build at all six widths/themes. The guide records the updated values. |
| Independent Design Director | **APPROVE.** Ran 36 browser, viewport, theme and build comparisons across all three engines. In native Firefox the same desktop identifier measured 69.2px wide before and 62.4px after, against 67.2px in the block. The director confirmed the type hierarchy, responsive behavior, theme compatibility and scope. |

**Accepted build.** The stylesheet is `index-a16b4d27.css`. The production build emitted 913 files and all 164 unit tests passed. The 252 HTML routes, content-index bytes and client scripts were preserved. Formatting and whitespace checks passed. The separate repository type check still reports the two previously documented dependency declarations for `micromorph` and `remark-parse/lib`. Native Safari on macOS and iOS, and physical-device testing, remain outside these Linux results. The local development preview serves the accepted change.

## Continuous optimization series

This series starts from the previously accepted Cycle 10 stylesheet, `index-1d214732.css`. The ten evaluations below are new. Each tested a different question on the current site. The first nine used browser-only alternatives and identified the changes to take into the implementation review. The reviewers submitted separate initial findings, then examined the shared build and its corrections.

### Ten evaluations

| Evaluation | Question and trial | Browser result and disposition |
| --- | --- | --- |
| 1 · References and CSS baseline | Compare the actual article measure, index hierarchy and color roles with Anthropic and OpenAI. Trace the V5 component and theme pipeline before editing. | Anthropic’s desktop article used Anthropic Serif at 16.69px in 624.5px, or 37.4em. Quartz used Source Serif 4 at 18px in 688px, or 38.2em. Anthropic Sans identified UI and section roles. OpenAI’s accessible index identified headlines, dates and categories. Its direct Chromium rendering returned a challenge, so the comparison uses structure only. Retain the editorial frame. [Anthropic article](https://www.anthropic.com/research/claude-black-hole-physics) · [Anthropic research list](https://www.anthropic.com/research) · [OpenAI research index](https://openai.com/research/index/) |
| 2 · Type selection and scale | Compare all-sans prose, fixed 16px and 18px body copy, larger headings, 15px tables and 15/24px blocks on real posts and listings. Inspect the actual browser glyph providers. | At 390/900/1440px the accepted Azure prose had median full lines of 41/74/76 characters. Fixed 18px shortened phone lines to 37. Fixed 16px lengthened desktop lines to 86. Larger table/code type increased horizontal scrolling. Keep Source Serif 4, SN Pro and TX-02. The 6 vendor WOFF2 faces matched the supplied originals. Site-specific rights evidence is the owner’s confirmation for husenjan.com. Listings have no separate description field. Excerpt typography was checked in Search. [Reading trials](design-evidence/polish-series/reading-trials.webp) · [Foundry grant](https://usgraphics.com/catalog/MX-012) |
| 3 · Long-form reading | Compare a narrower prose measure, image-to-caption spacing and the four labeled network diagrams in the IACS article. Check caption alignment and the effect on other illustrations. | At 40rem the Azure intro grew from seven to eight lines at the wider viewports. Keep the prose measure. An authored 60% diagram occupied only 213px in a 355px phone column. The revised minimum gives it 355px, preserves its proportions and leaves a 6px caption gap. The 394px tablet and 413px desktop widths were preserved. [Phone comparison](design-evidence/polish-series/390-light.webp) |
| 4 · Listing hierarchy | Test larger titles, wider tag tracks and removal of inactive compact-grid settings on archive pages and tag previews. | At 20px, seven of the first eight phone Blog titles wrapped, compared with three at the accepted size. A wider tag track made another headline wrap at 900 and 1440px. Keep the title space. Removing two unused track variables and a repeated alignment declaration preserved all 56 Blog row rectangles in both themes at all three widths. [Listing trial](design-evidence/polish-series/reading-trials.webp) |
| 5 · Light opacity and contrast | Compare opaque dates with faded ink, search fill with an outlined keyboard selection, and disclosure glyphs against their tinted callout. | 82% date ink gave 4.13:1 against the page. Keep the solid 6.26:1 date. The selected search fill alone measured 1.20:1 against its neighbor. The new keyboard outline gives 7.06:1 against the fill. The tip glyph improved from 2.10:1 to 5.24:1, and the fold arrow from 1.85:1 to 3.61:1. [Color trials](design-evidence/polish-series/color-trials.webp) · [Light controls](design-evidence/polish-series/900-light.webp) |
| 6 · Pure-black opacity and contrast | Compare dark metadata, syntax and search selection on the actual page, panel and forced-color surfaces. | Keep the black page, solid secondary ink at 9.14:1 and code surface at #101010. At 65% ink, metadata dropped to 4.20:1. Keyboard selection gained an 11.91:1 outline on its fill. The fold arrow reached 7.60:1. Painting the masked icons with system ink also restores their shape when forced colors replace backgrounds. [Dark controls](design-evidence/polish-series/1440-dark.webp) |
| 7 · Graph colors and interaction | Compare current and softer edge colors on live local/global Pixi canvases. Hover a real node, zoom, switch themes and check the dialog control. | Softer edges fell from 3.57:1 to 2.04:1 in the light overview and from 4.24:1 to 2.37:1 in dark. Keep the root-only edge token. Real hovered labels reached full opacity in the appropriate text color, while unrelated nodes dimmed. Current/visited node inks, focus return and touch suppression worked. [Graph comparison](design-evidence/polish-series/color-trials.webp) |
| 8 · Responsive behavior | Test phone/tablet/desktop geometry, breakpoints, large text, native 200%/400% zoom, diagram decoding, table scrolling and the search field’s virtual versus direct focus. | In 30 native zoom checks and 90 reflow/text-size cases on the candidate, the reading page stayed within its viewport. Wide content scrolled inside its own container. In mobile Search, Tab to Close clears the virtual outline and Tab to a result gives that link one outline. [Phone dark](design-evidence/polish-series/390-dark.webp) · [Tablet dark](design-evidence/polish-series/900-dark.webp) |
| 9 · Effects and reduced motion | Compare flat margins with geometric texture, a slow 7–8px translation, and existing control transitions. Exercise the preview whose visible state previously depended on an animation keyframe. | The decorative trial added one idle animation on wide screens and conveyed no page state. Keep static margins and existing short feedback. Under reduced motion Quartz fetched a preview but kept it at opacity 0. The visible state is now explicit. The corrected version also clears every preview on Escape while the mouse is stationary. [Margin experiment](design-evidence/polish-series/motion-trial.webp) · [Escape comparison](design-evidence/polish-series/escape.webp) |
| 10 · Implementation and independent audit | Build the accepted trials together, inspect selector ownership and inspect Home, Blog, articles, search, Explorer, graph, screenshots, tables, code, and open/closed controls. Challenge the result with forced colors, pointer overlap, slow responses and SPA navigation. | The candidate built 913 files. The 252 HTML paths retained their visible content, headings, controls and link targets. The content index matched byte for byte. All 164 unit tests passed, including after the final correction. Component findings and the correction rounds are recorded below. |

### Independent review and correction

The runtime edits are in [custom.scss](quartz/styles/custom.scss) and the [existing hover-preview handler](quartz/components/scripts/popover.inline.ts). Quartz V5’s ComponentResources emitter imports this SCSS after its base layer and registers the existing handler once. Only the handler can receive Escape and distinguish a genuine pointer move from a browser-generated enter event. The retained CSS work covers the four visible improvements and compact archive cleanup. The remaining repository changes for this series are the four design documents and their evidence.

| Candidate | Three independent reviewer assessments | Director disposition |
| --- | --- | --- |
| First build · `index-a81bea48.css` | **Visual APPROVE** after a clipped evidence capture was replaced with the full decoded image. **Responsive/accessibility REVISE** because a stationary preview covered other archive links after Escape. **CSS/V5 APPROVE** for scoped selectors, graph compatibility and preserved page geometry. | **REVISE** for evaluations 9 and 10. Accepted findings for 1–8. |
| First dismissal correction · `postscript-bf959ef6.js` | The revised handler hid the original card and canceled pending display. Visual, accessibility and CSS/V5 reviewers each reproduced a different card opening at the same pointer coordinates when the dismissed card had covered a link. | **REVISE.** The Director reproduced the issue by counting every visible preview after repaint. |
| Corrected dismissal · `postscript-036be663.js` with the same CSS | The handler waits for actual pointer movement before resuming hover. Reviewers tested the stationary trigger, overlaid links, delayed responses, navigation and deliberate reopening. | **APPROVE** all ten evaluations after fresh Visual, Responsive/accessibility and CSS/V5 approvals. The Director independently confirmed stationary dismissal in Chromium and Firefox. |

**Scope and checks.** A inspected the hierarchy, diagram labels, captions, search option outlines, actual hovered graph labels and graphic alternatives in both themes. B checked composited contrast, forced colors, native zoom, keyboard focus, touch and reduced motion. C inspected V5 component ownership, actual font selection, selector specificity, used grid behavior, theme switching and the dismissal lifecycle. The samples cover 390, 900 and 1440px in both themes, with narrower and breakpoint-specific stress cases. SCSS and TypeScript formatting passed. The separate full repository check still reports the baseline `micromorph` and `remark-parse/lib` dependency type declarations. The Pages build and test suite passed independently.

| Before and after on the same route, theme and viewport | Phone · 390px | Tablet · 900px | Desktop · 1440px |
| --- | --- | --- | --- |
| Light | [Phone](design-evidence/polish-series/390-light.webp) | [Tablet](design-evidence/polish-series/900-light.webp) | [Desktop](design-evidence/polish-series/1440-light.webp) |
| Pure-black dark | [Phone](design-evidence/polish-series/390-dark.webp) | [Tablet](design-evidence/polish-series/900-dark.webp) | [Desktop](design-evidence/polish-series/1440-dark.webp) |


### Post-minimum evaluations

| Evaluation | What the browser showed | Decision |
| --- | --- | --- |
| 11 · Webfonts unavailable and enlarged text | Blocked all WOFF2 responses and changed Chromium's native default to 24 or 32px. Fallback prose stayed inside the reading column. In the 320px-wide, 32px-default test the disk table scrolled 931px internally to expose its last column. No page overflow occurred. | Visual **APPROVE**, Responsive/accessibility **APPROVE**, CSS/V5 **APPROVE**, Director **APPROVE**. Keep the existing fallback stacks and reflow. [Fallback and history captures](design-evidence/polish-series/fallback-history.webp) |
| 12 · SPA history with a changed theme | Opened a Blog article, changed theme, used Search, navigated Back and Forward. Across six width/theme combinations the same document retained the selected theme. The input owned the correct listbox, results and tags received a single 2px selection outline, and Escape returned focus. | Visual **APPROVE**, Responsive/accessibility **APPROVE**, CSS/V5 **APPROVE**, Director **APPROVE**. Keep the current focus and theme styles. [Fallback and history captures](design-evidence/polish-series/fallback-history.webp) |
| 13 · Cold assets and reading-position stability | A reduced-motion Home with a delayed index stayed usable, with zero graph canvases and no idle animation frames. In the IACS article, withholding the image bytes left the diagrams at 0px high. The first captioned diagram then expanded by 171, 190 and 199px. Holding the uncaptioned diagram alone moved its following prose by 134, 248 and 260px. | Initial **REVISE** from all three reviewers. Corrected implementation **APPROVE** from all three and the independent Director. Restart the sequence of evaluations looking for further improvements after this change. |

**Iteration 13 correction.** The [IACS article](content/Blog/0043%20IACS%20UR%20E26%20and%20E27.md) supplies exact native width and height for the five existing PNGs. [custom.scss](quartz/styles/custom.scss) moves their five repeated inline styles into one class, sets fluid height and retains the existing captioned-diagram minimum. The approximate 2:1 trial left 1.55–7.02px of movement. The exact dimensions reserve the final boxes from the first paint, even with all five PNG responses held. The compiled CSS is `index-9c9c1bbf.css`; the script remains `postscript-036be663.js`.

| Independent reviewer | Corrected build assessment |
| --- | --- |
| A · Visual Design | **APPROVE.** Compared both sites at 390, 900 and 1440px in light and black themes, alongside 52 Home, archive, article, navigation, Search, graph and code states. Captions kept their 6px gap. All five diagrams kept their proportions. No visual defect remained. |
| B · Responsive and Accessibility | **APPROVE.** Tested all five pending and decoded images in six width/theme combinations with regular and reduced motion. The 60 reserved rectangles matched their final sizes. Thirty separate native zoom cases through 400% and six navigation/Search/Back flows passed. |
| C · CSS and Quartz V5 | **APPROVE.** The new class matches five images on one page. PNG headers matched all five HTML dimension pairs. Thirty diagram and adjacent-block geometry comparisons, search in six states, desktop/tablet graph canvases and mobile Explorer passed. The wider corpus's earlier missing image metadata is recorded in the backlog. |
| Design Director | **APPROVE.** Independently ran 12 comparison sessions across six theme/viewport combinations. All 30 revised image and text positions held through decoding. The six settled page captures matched the previous build pixel for pixel. Enlarged fallback text, internal table scrolling and SPA history passed. |

**Evidence.** Original and revised diagrams are shown with their requests held and after decode. Reviewers caught overlapping phone-sheet captions and ambiguous initial theme labels on the Search sheet. The corrected labels fit and identify the displayed theme transition. The production build emitted 913 files, all 164 unit tests passed, and formatting and whitespace checks passed. [Phone diagrams](design-evidence/polish-series/reserve-390.webp) · [Tablet diagrams](design-evidence/polish-series/reserve-900.webp) · [Desktop diagrams](design-evidence/polish-series/reserve-1440.webp)


### Three evaluations after the last design change

The independent reviewers examined the current build in both themes at 390, 900 and 1440px. Each evaluation tested a new interaction on the live site. The candidate stylesheet and runtime stayed the same across these evaluations. [Matched browser states](design-evidence/polish-series/convergence.webp)

| Evaluation | Visual Design | Responsive and Accessibility | CSS and Quartz V5 |
| --- | --- | --- | --- |
| 14 · Deep links and reading position | **APPROVE.** On arrival at Network Segmentation, the phone heading fell 10.75px below the toolbar. Opening and closing Search by touch or keyboard kept the heading and caption in place. | **APPROVE.** Two article fragments passed center-point hit tests in both themes. Escape preserved scroll position and returned focus to Search. | **APPROVE.** Native fragment links and the desktop table of contents exposed the heading. At 900px the heading box intersected the top by 0.47px from device rounding. Its glyphs were fully visible. Keep the current mobile scroll padding. |
| 15 · Table fade at the start, middle and end | **APPROVE.** The phone table showed a right-edge fade at the start and middle. The final column was clear at the right endpoint. Resizing to a fitting width removed the cue. | **APPROVE.** The first ArrowRight moved 40px and successive presses reached the last column. Sequential Tab produced a visible 2px focus ring. Forced colors removed the gradient and retained the focus ring. | **APPROVE.** Home’s pinned labels and an article comparison table behaved correctly on resize. A focused table link suppressed the mask so its text and outline remained visible. |
| 16 · Switching motion preference on an open page | **APPROVE.** In regular motion the tablet and desktop loaded the local graph and global dialog. Re-enabling reduced motion removed both canvases and preserved the warm light or black page. | **APPROVE.** Switching while the dialog was open released the page from its inert state and returned focus to the visible site title. The phone made zero graph-library requests in either preference. | **APPROVE.** Two preference round trips rebuilt and disposed the renderer correctly. No animation-frame callbacks occurred in the settled 310ms reduced-motion window. |

**Shortcut stress observation.** During concurrent browser runs, Ctrl+K occasionally missed immediately after graph teardown. A separate foreground-page replay on the starting and final builds tested normal delivery and a delayed index. All four opened Search with the keyboard and pointer. The Director’s 12 independent foreground cases also opened Search on the first press. Retest this timing if readers report it.


**Final Design Director decision: APPROVE.** The director accepted the 16 evaluations and declared convergence on `index-9c9c1bbf.css` and `postscript-036be663.js`. Three consecutive evaluations after the last design change found no meaningful further CSS improvement. All three independent reviewers approved each evaluation. The director checked 12 graph and Search flows, six heading and overlay flows, the 236px phone table scroll range, forced colors, the production build and 164 passing unit tests. The 252 output paths and content index matched the starting build. Remaining image authoring, callout keyboard semantics, physical-device and assistive-technology validation and two inherited dependency diagnostics are tracked in the [backlog](DESIGN_BACKLOG.md).

## Cycle 10 — Explorer spacing, article images and inline code

The candidate restores the Explorer’s 4px sibling gap on the published template, rounds article images to 15px and sets inline TX-02 Regular to 80% of the surrounding font size with a 13px minimum at default zoom. Its tighter padding and normal line height let the surrounding paragraph set the line spacing.

**Compared builds.** The review was requested after these edits. Reviewers used the saved pre-change stylesheet and the current stylesheet on identical pages. Rebuilding the committed source at `61b4abc` and the working source reproduced both assets byte for byte (`index-26310706.css` and `index-1d214732.css`). For an ordered replay, Chromium captured 24 baseline images in one isolated checkout. The implementer then applied the SCSS patch to that checkout, rebuilt and captured the 24 candidate images. All 48 images matched the supplied review captures pixel for pixel. The Explorer comparison loads the saved published homepage and its matching plugin resources. The regular Home route exercises the checkout’s newer plugin. The inline-only comparison includes captures taken before the final size reduction.

| Paired browser screenshots | Light | Pure-black dark |
| --- | --- | --- |
| Phone · 390 × 844 | [Before and after](design-evidence/cycle-10/390-light.webp) | [Before and after](design-evidence/cycle-10/390-dark.webp) |
| Tablet · 900 × 900 | [Before and after](design-evidence/cycle-10/900-light.webp) | [Before and after](design-evidence/cycle-10/900-dark.webp) |
| Desktop · 1440 × 900 | [Before and after](design-evidence/cycle-10/1440-light.webp) | [Before and after](design-evidence/cycle-10/1440-dark.webp) |

Each pair shows inline commands in the Defender scheduled-scans article, a disk-space table, an Azure Machine Configuration screenshot and the expanded published Explorer. The [inline size comparison](design-evidence/cycle-10/inline-iteration.webp) shows the intermediate 0.875em size beside the final 0.8em size.

### Independent assessments

Reviewers submitted their initial decisions separately. Each inspected the running site, the shared screenshot pairs and the [design system](DESIGN_SYSTEM.md). They also reviewed the final size against the 0.875em iteration.

| Reviewer | Findings and decision |
| --- | --- |
| A · Visual Design | **APPROVE.** Reviewed Home, Blog, both Explorer templates, prose, tables, screenshots and an embedded SVG across all six viewport/theme combinations. Checked Search, bold inline commands and code blocks at 320px. The 4px gap separates wrapped titles, while the 15px corners preserve visible labels and caption alignment. At 390px, `true` and `AvgCPULoadFactor` fit without a single letter wrapping. The smaller TX-02 and tighter highlight sit comfortably beside the serif prose. No visual defect identified. |
| B · Responsive and Accessibility | **APPROVE.** Tested both themes at 390, 900 and 1440px, two more articles at 320px and native 200% and 400% Chromium zoom. Five routes reflowed to 320 CSS pixels. The wide table scrolled within its container, Explorer controls measured 44px on mobile and keyboard focus returned after Escape. Inline text contrast measured 14.73:1 in light mode and 13.88:1 in dark. Reduced motion suppressed graph rendering and transitions. No accessibility or responsive regression identified. |
| C · CSS and Quartz V5 | **REVISE → APPROVE.** Inspected both plugin templates, search, graph, four articles, embedded SVG and nested table code across six viewport/theme combinations. The structural Explorer rule preserves zero margin on the first row and scroll marker. Inline TX-02 measured 13, 13.96 and 14.4px at the three widths. Table commands retained a 13px floor, and code blocks measured 14px with 22px leading. A compound-emphasis fixture revealed one minor documentation discrepancy. The reviewer verified the correction against the same compiled stylesheet. |

**Defect and correction.** The guide originally promised that inline code followed all surrounding bold markup. Quartz applies the bold face when the immediate parent is `strong` or `b`. All 14 bold inline-code examples in the corpus use that form. The guide now describes the actual selector and inherited italic style. This correction changed documentation only.

**Files reviewed.** All runtime changes are in [custom.scss](quartz/styles/custom.scss). [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) records the sizes and image radius. [AGENTS.md](AGENTS.md) specifies the review procedure for future CSS and SCSS edits. This log, the paired images and [the size decision](DESIGN_DECISIONS.md) hold the review evidence.

**Automation.** The production build emitted 913 files, the test suite passed 164 of 164 tests, and the SCSS formatting and whitespace checks passed. The separate repository-wide `npm run check` stops at two TypeScript dependency declarations, `micromorph` and `remark-parse/lib`. Running the checker on the baseline reproduced both diagnostics. The site’s Pages workflow requires the production build. The workflow that runs the full type and style check is conditional on the upstream Quartz repository. Browser coverage for this cycle used Chromium.

**Design Director — APPROVE. Cycle 10 accepted.** The Director independently inspected both live previews in Chromium at 390, 900 and 1440px in both themes, reviewed all seven comparison sheets, and verified the build, test and workflow evidence. At 900px the sample paragraph went from four lines to three at the same 28px leading. The Azure screenshot kept its 616.5 × 310.75px dimensions and 1px outline. The published Explorer regained its 4px gap. The Director confirmed the documentation correction and baseline-first replay. All three reviewers approved the final candidate. No material regressions remained.

## Earlier reviews

The history and screenshots below describe the original redesign. Since that review, the site owner requested a graph without the Connections panel and a fresh look at the page background. The follow-up build (`index-7689613b.css`) uses the canvas directly and flat page margins in both themes. On this build, 24 Home, article and archive checks at 390, 900, 1440 and 1920px preserved the reading-column bounds. Independent tests verified mouse and touch node navigation, zoom, dialog keyboard behavior, theme switching, reduced motion and blocked graphics requests. [Current design system](DESIGN_SYSTEM.md)

This review began from the existing responsive design, including the previous pass’s uncommitted SCSS. Its dark page was charcoal. The reference production build used `index-660bede9.css`. Each candidate was built into a fresh directory. Reviewers compared the same routes, theme, viewport and Chromium installation. No article text was changed.

**Accepted after nine evaluation cycles.** Independent QA scored the final design 89/100, up from 62/100 at baseline. The final three cycles identified no material change to make. A separate design director then completed the final audit and accepted the build. The production asset pair is `index-4d869024.css` and `postscript-5d9af1a5.js`.

## Research and implementation boundary

| Review | Evidence used | Decision |
| --- | --- | --- |
| Anthropic | Live desktop and mobile measurements of the homepage, research list and [research article](https://www.anthropic.com/research/claude-black-hole-physics). The article column measured 37.5 body em on desktop, compared with 38.2 em here. | Preserve the blog’s reading width, link underlines and mobile contents disclosure. |
| OpenAI | Semantic structure and CSS of the [research index](https://openai.com/research/index/) and a [research article](https://openai.com/index/research-acceleration-jagged-frontier/). The headless visual capture hit a verification screen, so the review used source evidence and made no pixel-size claims. | Keep page discovery and section navigation distinct. Group metadata with headlines. |
| Quartz architecture | The V5 ComponentResources emitter imports the custom entry, emits base styles in a named cascade layer and then the site stylesheet. The Static emitter honors configuration ignore patterns. The installed graph uses D3/Pixi and reads root theme colors. | Use the normal SCSS entry, font assets and supported component registration. Keep product-specific JavaScript for keyboard semantics and graph lifecycle. |
| Typography | 144 font/size/device/theme configurations, then 36 archive/search configurations, on actual content. Browser platform-font inspection identified the glyph providers. | Adopt Source Serif 4 + SN Pro, retain TX-02. Keep measured reading and browsing sizes. See [system and measurements](DESIGN_SYSTEM.md). |
| Effects | Tested 8px, 16-second ambient gutter motion against the static Home in light/dark desktop and phone. Screenshots and animation timelines were compared under normal and reduced motion. | Reject the idle loop. Keep static contours and short control transitions. |
| Director | Reviewed proposals before implementation: licensing, column measure, CSS parity, dark colors, graph contrast, text-equivalent navigation, search, skip/landmarks and reduced motion. | Approved the bounded implementation. Required separate QA and empirical comparison before keeping any larger graph labels. |

**Migration control.** Before changing tokens or selectors, the converted SCSS and the former Sass-plus-overrides entry each compiled to 69,777 identical bytes. SHA-256 for both was `a7078c7a99c03c590538d02491760afcc75089460881272832ee3a3fc4fe8ee2`. The final SCSS folds the screen overrides into their owning sections. The browser uses one declaration per font face and one vendor graph renderer.

## Matched screenshots

Each image places the baseline on the left and the revised page on the right. The screenshots use the actual Home, Certifications archive, Azure Machine Configuration article, its first code example and a populated Azure search.

| Viewport and theme | Home | Archive | Article | Code | Search |
| --- | --- | --- | --- | --- | --- |
| 1440×900 light | [Home](design-evidence/1440-light-home.webp) | [Archive](design-evidence/1440-light-archive.webp) | [Article](design-evidence/1440-light-article.webp) | [Code](design-evidence/1440-light-code.webp) | [Search](design-evidence/1440-light-search.webp) |
| 1440×900 dark | [Home](design-evidence/1440-dark-home.webp) | [Archive](design-evidence/1440-dark-archive.webp) | [Article](design-evidence/1440-dark-article.webp) | [Code](design-evidence/1440-dark-code.webp) | [Search](design-evidence/1440-dark-search.webp) |
| 900×900 light | [Home](design-evidence/900-light-home.webp) | [Archive](design-evidence/900-light-archive.webp) | [Article](design-evidence/900-light-article.webp) | [Code](design-evidence/900-light-code.webp) | [Search](design-evidence/900-light-search.webp) |
| 900×900 dark | [Home](design-evidence/900-dark-home.webp) | [Archive](design-evidence/900-dark-archive.webp) | [Article](design-evidence/900-dark-article.webp) | [Code](design-evidence/900-dark-code.webp) | [Search](design-evidence/900-dark-search.webp) |
| 390×844 light | [Home](design-evidence/390-light-home.webp) | [Archive](design-evidence/390-light-archive.webp) | [Article](design-evidence/390-light-article.webp) | [Code](design-evidence/390-light-code.webp) | [Search](design-evidence/390-light-search.webp) |
| 390×844 dark | [Home](design-evidence/390-dark-home.webp) | [Archive](design-evidence/390-dark-archive.webp) | [Article](design-evidence/390-dark-article.webp) | [Code](design-evidence/390-dark-code.webp) | [Search](design-evidence/390-dark-search.webp) |

## Gate history

The nine scores are reviewer judgments on a 0–10 scale. In order they cover editorial aesthetics, typography, CSS architecture, light/dark quality, responsive layout, graph, accessibility, effects, and performance/maintainability. Weights are 15/15/15/15/10/10/10/5/5%. A blocking defect outweighs a score. A correction carried forward from a failed candidate receives acceptance only on a tested subsequent build.

| Cycle | Problem, proposal and result | Gate | Scores and weighted total |
| --- | --- | --- | --- |
| Baseline | Strong mobile/desktop reading layout. Split source, uncertain font rights, charcoal dark background, pale graph edges, inaccessible graph relationships, invalid disclosure/search semantics. | Baseline recorded | 8/7/4/5/9/5/5/8/6 · **62/100** |
| 1 | Consolidated SCSS; licensed font swap; black theme; improved graph ink; keyboard Connections, skip, Explorer, search and TOC. Verified actual fonts, code copying, two graph palettes and 160 selectable nodes. The local graph still animated with reduced motion; the initial TOC reference could collide with Explorer. | **Revision required** | 8/9/9/9/9/7/7/5/8 · **82/100** |
| 2 | Added a reduced-motion resource guard and static launcher; repaired the TOC target. Testing the emitted build found a second graph registration could still load the renderer. Two simultaneously mounted search lists were not both synchronized in tag mode. | **Revision required** | 8/9/9/9/9/6/7/8/7 · **82/100** |
| 3 | Corrected tag-list semantics and consolidated graph registration. A live reduced→normal transition still failed on this artifact. QA traced it to component registration timing and missing V5 route detail. | **Revision required** | 8/9/9/9/9/6/7/8/7 · **82/100** |
| 4 | The emitted build deferred the sole graph resource, supplied the current route on restoration and passed 30 accessibility states. Activating the skip link still initiated an unnecessary SPA navigation. An open Connections view could miss the graphical option when its libraries arrived late. | **Revision required** | 8/9/9/9/9/8/8/9/9 · **86.5/100** |
| 5 | Skip now focuses main without altering URL or history. Connections exposes Show graph when the delayed renderer is ready. Three viewport tests confirmed both paths. Initial QA scored 89. Reviewing the screenshot gallery then revealed a pre-existing mobile first-paint defect. The drawer covered and disabled the reading surface while Quartz fetched its index, for over half a second with a 500ms delay. The director reopened the gate. | **Revision required** | 9/9/9/9/8/8/9/9/9 · **88/100** |
| 6 | Restored Quartz’s built-in mobile loading rule and used the same readiness check for expansion, scroll lock and background focus. With the index held pending, the reading surface received hit tests and the skip link worked at 320, 390, 800 and 900px. When it arrived, Explorer opened, isolated the background and returned focus on Escape. When the index request failed, keyboard article links still reached their destinations. | **Accepted** | 9/9/9/9/9/8/9/9/9 · **89/100** |
| 7 | Rechecked the accepted build at 320 and 1440px on all 161 non-redirect pages with alternating themes. All 322 returned HTTP 200 with no document overflow or out-of-bounds main content. Another 60 configurations covered the viewport boundaries, 200% root text and reader mode. Nine paragraph-box warnings on two technical posts were followed up with text ranges. Inline-code backgrounds extended into the gutter by up to 9px; the sampled glyph ranges stayed inside the paragraphs. | **Accepted, no change** | 9/9/9/9/9/8/9/9/9 · **89/100** |
| 8 | At 390, 900 and 1440px in both themes, readers could search in reader mode, dismiss the results, follow an article backlink and use Back with their chosen theme intact. Tablet and desktop showed the linked article preview. Repeated graph tests on the same build confirmed keyboard and touch destinations, focus return, offline graphics fallback, and starting and stopping the renderer when motion preferences changed. | **Accepted, no change** | 9/9/9/9/9/8/9/9/9 · **89/100** |
| 9 | Reconciled the production output with the baseline and repeated cold performance measurements. Article font transfer fell 54%. CSS grew 1,158 bytes, while total local subresources fell on both routes. All six emitted TX-02 webfiles matched the supplied originals byte for byte. The production build, formatting checks and 164 unit tests passed. No new type-check diagnostics appeared. | **Accepted, no change** | 9/9/9/9/9/8/9/9/9 · **89/100** |

## Final independent audit

After cycles 7–9, the design director used a separate browser walkthrough of Home, the Certifications archive and the Azure article. All 18 combinations at 390, 900 and 1440px in both themes fit the viewport, exposed one main landmark, used the expected page and text colors, and raised zero page exceptions. The director checked actual editorial and code glyphs, 160 graph choices in each context, desktop canvas zoom, theme switching, search, reader mode, focus return, the 30 matched screenshot pairs, route comparisons and cold measurements. The director and QA reviewer independently returned **Accepted, 89/100**, with no material defect identified in the evaluated scope. [Recorded results](design-evidence/checks.json)

## Accessibility, graph and preserved behavior

Axe-core 4.14.1 ran 26 settled Home, article, archive, search, graph, Connections and mobile Explorer states plus four tag/empty search cases. The 30 states at 390px and 1440px yielded **zero violations of the evaluated WCAG A/AA rules**. All four graphical states contained a live canvas. In all four text views, the selector offered the same 160 notes and tags. The tested browser was Chromium with mobile touch emulation. [Machine-readable checks](design-evidence/checks.json)

Manual keyboard checks covered visible skip focus, background isolation, Escape and focus return, search selection, tag suggestions, outgoing and incoming graph links, search and backlink navigation, and browser Back. The skip action left the URL and history untouched. The first code example copied its expected 125 characters. The cold reduced-motion graph made zero external graphics requests and scheduled zero animation frames during the observed quiet window. Changing the preference while the dialog was open restored the graphical choice only after the libraries were ready. With the optional graphics blocked, the connection links still worked from a phone. [Dark graph](design-evidence/graph-global-dark.webp) · [Light graph](design-evidence/graph-global-light.webp) · [Keyboard connections](design-evidence/graph-keyboard-dark.webp) · [Explorer while loading](design-evidence/explorer-initial-load.webp)

The article body measured **17.50:1 light and 19.26:1 dark** against its page, and secondary text measured 6.26:1 and 9.14:1. Light-mode graph edge ink rose from 1.33:1 to 3.57:1 against the local panel, and measured 3.90:1 against the global background. Dark graph edges measured 4.24:1 against black. The final global canvas screenshots contained 3,249 light and 3,269 dark pixels exactly matching the intended edge ink. Edge antialiasing and focus effects also produce intermediate colors. Graph zoom, hover and the Connections view expose individual labels in a crowded region.

Axe reported best-practice heading-order findings on Home and archive. While mobile Explorer covers the page, the background main and H1 are intentionally unavailable to navigation. Axe left some contrast checks for human review. The measured colors and keyboard walkthrough cover the sampled interfaces. Image descriptions remain an editorial question for individual posts. Physical devices, assistive-technology speech output and production field measurements were outside this audit. [Backlog](DESIGN_BACKLOG.md)

The local production build emitted 913 files. Comparing its 252 HTML paths with the baseline found identical path sets, titles, meta tags and canonical links. The search content index matched byte for byte. RSS and sitemap structure matched, with only generated `pubDate` and `lastmod` text differences. The 161 non-redirect pages include content, archives, tags and the 404 page. No source article was edited. `npm test` passed all 164 tests. The baseline checkout and final worktree both report the same two dependency type errors under `tsc --noEmit`, for `micromorph` and `remark-parse/lib`.

## Performance and font validation

These are medians from seven fresh Chromium contexts per build and route, alternated between builds at a 900×850 viewport. The local server and browser were the same. External requests were blocked in this comparison. Byte counts are encoded response bodies of same-origin subresources, excluding the page HTML. The full graph and degraded-network interactions were tested separately.

| Measurement | Home before | Home after | Azure Machine Configuration before | Azure Machine Configuration after |
| --- | ---: | ---: | ---: | ---: |
| Font bytes | 310,724 | 115,156 | 526,024 | 243,172 |
| CSS bytes | 126,462 | 127,620 | 126,462 | 127,620 |
| Local subresource bytes | 1,299,578 | 1,112,185 | 1,654,620 | 1,379,943 |
| Local subresources | 49 | 49 | 55 | 54 |
| Largest contentful paint | 48ms | 48ms | 68ms | 64ms |
| Cumulative layout shift | 0.0511 | 0.0539 | 0.0345 | 0.0253 |

Home layout shift increased by 0.0028 in this sample. Total local subresource bytes fell 14% on Home and 17% on the article. These local paint and shift figures describe this run. Real-user performance depends on the device and network.

Browser platform-font inspection identified Source Serif 4 glyphs in the title, paragraphs and emphasis, SN Pro glyphs in navigation and TX-02’s Berkeley Mono regular and medium in highlighted and inline code. Regular, medium, bold and their three obliques were verified. TX-02 supplied accented Latin, arrows and box drawing in the test strings. Emoji, Arabic and CJK used installed fallback fonts for missing glyphs. Syntax tokens and line-number counters inherited the mono stack. [Typeface comparison](design-evidence/font-candidates.webp) · [System and asset provenance](DESIGN_SYSTEM.md)
