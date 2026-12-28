# Design decisions

## Cycle 81 · Line number backgrounds

Remove cycle 79’s separate 5% gray tint behind line numbers. The [earlier tint](design-evidence/cycle-81/390-dark-start.webp) formed a visible strip that ended short of the block’s top and bottom padding. Reusing the line fill keeps the column opaque during [horizontal scrolling](design-evidence/cycle-81/390-light-middle.webp) and matches the rest of the row during [hover](design-evidence/cycle-81/1440-dark-hover.webp). Keep the numbers readable and the 1px divider in place.

## Cycle 80 · Reader Mode, search and Explorer

| Decision | Reason |
| --- | --- |
| Reuse the article’s [collapsible contents](design-evidence/cycle-80/1440-dark-reader-open.webp) when Reader Mode hides the right rail. | The disclosure already has the heading links, current section and keyboard behavior. The regular desktop still shows a single table of contents in the rail. |
| Keep the Quartz result IDs and insert a separate destination label after each title. | The plugin uses those IDs for selection, previews and opening a result. A separate label can move above a long title on a narrow screen. The [keyboard hints](design-evidence/cycle-80/1440-light-search.webp) apply only while the search field controls a selected result. |
| Reject the first shortcut strip sizing. | The plugin gives direct children of the search space full width. Adding padding and borders outside that width extended the strip 34px past the panel. Including those in the width keeps the edges aligned. |
| Reject the 3px inset for the Explorer marker. | The inset left no gap between the [marker and open chevron](design-evidence/cycle-80/folder-detail.webp). Placing the marker at the row edge preserves a 3px gap on desktop and tablet without moving either focus target. |
| Keep keyboard selection when a result scrolls under a stationary mouse. | At a 32px default font, the browser dispatched a new mouseover during keyboard scrolling. Quartz moved selection from the fourth result back to the first. Ignore that event until the pointer moves. Leave clicks and real pointer movement available. |
| Decode [escaped excerpts](design-evidence/cycle-80/390-light-snippet.webp) once in text nodes. | The index and search renderer each escape the snippet. Restoring the original punctuation in text nodes preserves the match spans and keeps code samples as text. |

## Cycle 79 · Code block readability

| Decision | Reason |
| --- | --- |
| Use the existing half-rem gap beside the line numbers for the [left fade](design-evidence/cycle-79/390-light-middle.webp). | Code only enters the gap during horizontal scrolling. This keeps the first character sharp at rest without a new measurement or scroll listener. The first trial left a transparent strip at the outer edge. An opaque border now covers the text passing underneath. |
| Keep Quartz’s 3px line border and let the sticky number overlap it. | Removing the original border moved tab stops by 3px. The overlap preserves the text origin and keeps the [highlight marker](design-evidence/cycle-79/390-dark-highlight-scroll.webp) pinned while scrolling. |
| Reject a uniform 7% gray hover tint. | The [first dark tint](design-evidence/cycle-79/trial-dark-highlight-hover.webp) reduced contrast for a pink keyword in a separate highlighted example to 4.41∶1. With [5% gray](design-evidence/cycle-79/1440-dark-highlight-hover.webp), the lowest measured dark contrast on hovered author highlights was 4.61∶1. The [light treatment](design-evidence/cycle-79/1440-light-hover.webp) mixes toward the page background to preserve dark syntax against a light surface. |

## Cycle 78 · Reading and browsing

| Decision | Reason |
| --- | --- |
| Retire the 28rem switch to three columns. | At [496px](design-evidence/cycle-78/496-light-blog.webp), 53 of 59 titles wrapped and ten occupied at least three lines. Extending the compact layout through 34rem reduced those counts to nine and zero. Three columns still introduce more line breaks above that width. |
| Keep wrapped tags aligned to the first line. | The previous inline block aligned a multiline tag’s last line with the headline. A content-sized block keeps the [title, tag and date](design-evidence/cycle-78/1440-light-blog.webp) aligned at the top of the row. |
| Retire hover feedback over empty row space. | The old fill suggested that clicking the gap or date would open the post. Tinting the row only when a link is hovered or focused preserves separate destinations for titles and tags. |
| Keep the Contents fade behind the links. | The [scroll cue](design-evidence/cycle-78/390-light-contents.webp) leaves text, the active marker and focus rings fully opaque. It clears when the last row comes into view. |

## Cycle 77 · Right-edge code fade

| Decision | Reason |
| --- | --- |
| Retire the [black and gray background shadows](design-evidence/cycle-76/README.md). | They changed the panel while leaving the letters to cut off abruptly. The [new mask](design-evidence/cycle-77/README.md) fades the last 28px of text into the panel in each theme. |
| Keep the fade on the code element and narrow it as the reader approaches the end. | This keeps the header, copy control and scrollbar clear. Short commands and the final column retain full contrast. |

## Cycle 75 · Article images and missing pages

| Decision | Reason |
| --- | --- |
| Reject the first image focus treatment. | The ordinary screenshot outline won the cascade even during keyboard focus. Moving the focus rule after it restores a [visible ring](design-evidence/cycle-75/ring-390-light.webp) without increasing specificity. |
| Reject a zero minimum height for the viewer surface. | At 320 × 320 with doubled text, the controls consumed all the available height. Compact margins and a 96px minimum preserve the [drawing and controls](design-evidence/cycle-75/short-dark.webp). The dialog can scroll if needed. |
| Keep the original transparent artwork. | Only the mailbox drawing needs a dark backing in light mode. The asset stays unchanged, and the same rule covers the article and enlarged view. |
| Remove two references to an unpublished article. | The current article numbered 0055 covers another topic. The two sensor articles still link to each other. The other two stale links have published matches. |

## Cycle 74 · Navigation, code and search

| Decision | Reason |
| --- | --- |
| Replace the persistent tablet sidebar on short landscape touch screens. | At 844 × 390 the file tree held one wrapped title. The [drawer](design-evidence/cycle-74/one844-light-drawer.webp) makes room for multiple rows and frees 103px of article width. The first draft omitted the menu stroke supplied by Quartz below 801px. The landscape rule now supplies it. |
| Reject HTML flowchart labels in search previews. | When Mermaid moved the drawing into the preview, the measured labels wrapped inside their fixed boxes and lost the role after “Server”. Waiting for TX-02 and using SVG flowchart labels preserved the [full text](design-evidence/cycle-74/home900-light-diagram.webp). The article still uses the Quartz viewer. |
| Retain larger folder targets despite occasional wrapping. | The folder control and link are distinct actions. A minimum 24px toggle gives the pointer more room while preserving the glyph size and file tree guides. |

## Review fixes and callout palette

Cycles 71–73. [Progress record](DESIGN_PROGRESS.md#cycles-7173--review-fixes-and-callout-palette) · [Director's decision](design-evidence/review-fixes/director.md)

| Decision | Reason |
| --- | --- |
| Reject hanging only the Backlinks list (cycle 71). | Quartz's `div:has(> .overflow)` rule gives the container `overflow-y: hidden`, which also clips horizontally. All three reviewers found a hovered or focused backlink missing the left 8px of its fill and ring, and the row ending 8px short. Cycle 73 keeps only the container's vertical clip and widens the list by its hang. [Hover and focus states](design-evidence/review-fixes/cycle-73/rail-1440-light.webp) |
| Reject hanging the whole Backlinks container, as Contents hangs. | The divider above Backlinks would start 8px left of the graph card and the heading edge. |
| Reject removing the Backlinks hang. | Backlinks text would again start 8px right of the Contents entries above it at every normal height. |
| Reject `outline-color: CanvasText` for the folder toggle in forced colors. | It drew black or white beside links that take the system focus color. With `forced-color-adjust: auto` the toggle takes the identical ring under both system palettes. |
| Remove `word-break: break-all` from prose inline code. | Across the 63 pages with inline code at four widths, it split 510 identifiers mid-token. Examples include `su` as `s` and `u`, and a log path broken before `-auth.log`. Whole tokens cost a median 1.2–2.1% of prose height on the pages that changed. |
| Give each Explorer control its own focus ring instead of ringing the folder row. | A folder row holds two Tab stops, its toggle and its link. One ring around the row would hide which of them has focus. |
| Reject clay `#d97757` for warning callouts. | At an OKLCH hue of 39° it sits 12° from danger and 1° from the site's rust accent. Warning, danger and interaction states would blur together. |
| Keep the quieter Important callout. | The label, icon and box carry the meaning. In light mode the title contrast rose from 5.24:1 to 6.94:1. Reconsider if Important should read as a warning. |
| Defer the short-window rail correction to cycle 74. | The owner closed this review without a further cycle. The fix belongs to the rail rule, not the Backlinks rule, and it also changes Contents, so it needs its own review. [Short-window comparison](design-evidence/review-fixes/cycle-73/short-rail-1440x500-light.webp) |

## Default numbering for code blocks

With the highlighter’s global plain-text fallback enabled, all 11 Mermaid diagrams in the test build became numbered source listings. Cycle 70 applies the plain-text default to Markdown code nodes that have no language. The diagram renderer keeps the original Mermaid blocks, and Quartz generates a gutter for every code fence. [Phone comparison](design-evidence/line-numbers/390-light.webp)

## Opening scale for Mermaid diagrams

The author preferred keeping a diagram at its article size when opening the viewer. Cycle 68 enlarged the RSYSLOG drawing from 506 to 1,065px on desktop. Cycle 69 centers it at 506px and leaves magnification to the reader. The author also requested removal of the titles and descriptions added to the 11 example diagrams. [Desktop comparison](design-evidence/mermaid-scale/1440-light-expanded.webp)

## Distinguishing code-block titles from language labels

Cycle 65 compared Regular, Medium and Bold TX-02 at 14px for two kinds of headers. A filename such as `main.rs` tells the reader which file to edit, and Bold made it easy to find above the code. Applying Bold to an automatic `powershell` label drew attention away from the first command each time another block began. Medium kept the muted label legible at its smaller size. The comparison shows both roles at 400, 500 and 700 from top to bottom. [Header weight trials](design-evidence/code-titles/trials-light.webp)

## Weight of light-mode code blocks

Cycle 64 compared Regular (400), Medium (500), SemiBold (600) and Bold (700) at the same 14.5px size. Medium gave the hyphens in PowerShell commands and the flags in a Bash compiler invocation clearer strokes than Regular. In the Rust listing, SemiBold field names approached the emphasis of the bold `pub` and `struct` keywords. With Bold as the base, both used the identical face. The site uses Medium for ordinary light-mode block text and Bold for keyword emphasis. [Four-weight comparison](design-evidence/code-weight/weight-study-900.webp)

## Location of Recent Notes

The author requested the three most recent Blog releases below Explorer. The cycle 57 layout placed them beneath the Home signature. Cycle 58 moved the native component into the left navigation on every page that has Explorer. Its first mobile layout let an expanded tree compress the posts into a 36–55px strip on portrait phones. Cycle 59 reserves the list’s natural height up to 55% of the drawer’s content area. In a short viewport, the tree and the links can each scroll. [Light drawer comparison](design-evidence/recent-posts/drawer-light.webp) · [Pure-black drawer comparison](design-evidence/recent-posts/drawer-dark.webp)

## A Home link preview surviving navigation

In cycle 56, quickly opening a recent post could leave a 546 × 370px preview over the article. Quartz fetched the preview and the article separately. When the preview finished last, it used a Home link that had already left the document. The Design Director reproduced this four times with a delayed response, including with reduced motion enabled. The Blog archive could trigger the same race. Cycle 57 clears the active preview before navigation and discards a late response from a disconnected link. Hovering a link on the new article still opens its own preview and Escape dismisses it. [Before and after](design-evidence/recent-posts/preview-navigation.webp)

## Home table dividers on first load

Cycle 52 used separate cell borders with zero spacing. At 900px and 1440px the pinned labels still lost parts of their dividers or painted them one pixel above the adjoining cell. The color fade also applied to part of the first row's border. Drawing a single rule per row restored continuity through the pinned column and the faded links. [Rejected tablet rendering](design-evidence/home-table-dividers/cycle-52-900-light.webp) · [First-load comparisons](design-evidence/home-table-dividers/first-load-light.webp)

The same experiment adjusted document scrolling after reload. With a delayed Quartz script, that adjustment reversed a reader's earlier Home-key or wheel input. It was removed from the row-divider fix.

Cycle 53 gave the three lower dividers to the rows, leaving the outer top border on the table. Firefox at 1280px and normal zoom still lost the label-width section above “Obtained.” The first row also needs to paint that top edge. [Firefox comparison](design-evidence/home-table-dividers/firefox-top-edge.webp)

Cycle 54 placed the last stroke directly on the scroll container's clip edge. At 503px and 505px in Firefox its native scrollbar covered that stroke. Moving the stroke 1px inward fixed the two first-load reproductions while preserving the table's geometry. [Cycle record](DESIGN_PROGRESS.md#cycles-5255--home-table-dividers)

## Print and high-contrast Search

| Cycle | Rejected implementation and reason |
| --- | --- |
| 49 | Switching dark pages to paper colors left Shiki keywords at 3.97:1 when printing backgrounds. The compact Contents control still printed and Home added a blank sheet. The corrected print layout uses the light syntax ink from either theme, limits compact navigation to the screen and releases viewport minimum heights on paper. [Printed dark article and Home](design-evidence/final-css/cycle-49-print-dark.webp) |
| 50 | Clipping one pixel from the autocomplete overlay removed the line across the search field. With a tag selected in forced colors, the browser still painted over the typed prefix. After typing `#az`, the user saw only `ure`. Preserve the suggestion's transparency and use the system GrayText color for its suffix. [Intermediate result](design-evidence/final-css/forced-search-dark.webp) · [Corrected query](design-evidence/final-css/final-forced-search-dark.webp) |

## Graph startup and Home certification table

| Cycle | Rejected implementation and reason |
| --- | --- |
| 44 | A retiring Pixi application released shared resources and interrupted the surviving graph. Physical left alignment and a JavaScript-only inset hid short status values in RTL or with scripting disabled. A fractional native endpoint could also exceed the rounded scroll range. [Review](design-evidence/refresh-repair/cycle-44/reviews.json) |
| 45 | Logical text alignment exposed pinned RTL row headings to the table-wide physical-right fade. Panning reduced the brightness of the final letters even though the headings were stationary. [Review](design-evidence/refresh-repair/cycle-45/reviews.json) |
| 46 | The stylesheet optimizer translated `:dir(rtl)` into language selectors. On an English page using RTL direction, the production stylesheet still masked entire row headings. A selector based on the scrolling cell works independently of page language and direction. [RTL comparison](design-evidence/refresh-repair/cycle-46/rtl-phone.webp) · [Review](design-evidence/refresh-repair/cycle-46/reviews.json) |

## Foldable callout markup

Replacing the entire callout blockquote with `details` broke navigation to a callout title from a Search result. It also left body matches hidden when the callout was closed. The first implementation was rejected. Quartz’s Search plugin includes blockquotes in its match selection. [Search comparison](design-evidence/callout-review/corrected/search-dark.webp) · [Initial decisions](design-evidence/callout-review/reviews.json)

## Section link destination

A CSS-only `:target` rule failed on real Contents links in Chromium and WebKit. Quartz uses `history.pushState()`, which can leave the previous heading selected. The accepted treatment uses the heading resolved by the existing fragment router. [Browser checks](design-evidence/section-cue/browser-results.json) · [Review decisions](design-evidence/section-cue/reviews.json)

## Extended review of the accepted visual system

| Decision | Reason |
| --- | --- |
| Preserve article and listing typography after separate trials. | Balancing the long phone title split a product name without reducing height. A 6% increase in listing type put six more phone titles on multiple lines. SN Pro remains the UI face, Source Serif 4 the article face and TX-02 the code face. [Type trials](design-evidence/extended-review/type.json) |
| Reject animated theme backgrounds and uniform breadcrumb or link treatments. | A 180ms transition briefly reduced the title’s contrast to about 1:1. The metadata and hover trials removed hierarchy or emphasized already distinct links. The graph accent trial reduced dark visited-to-background contrast without separating all three node roles. [Theme trials](design-evidence/extended-review/states.json) |
| Invert ordinary code selection inside fences and wrap the unrendered Mermaid source. | The original selection fill nearly matched the marked line. Source wrapping makes the entire raw graph definition readable on phone when the diagram library fails. [Selection](design-evidence/extended-review/B5-selection.webp) · [Raw source](design-evidence/extended-review/D5.webp) |
| Back the single transparent framework diagram with ivory in dark mode. | Its five black connectors disappeared in WebKit. The remaining external SVG assets were separately checked. [Captures](design-evidence/extended-review/C5.webp) |
| Reject changing image visibility only while the footer holds keyboard focus. | When the user reversed direction, WebKit recalculated the article height and left the focused backlink offscreen. Keeping normal intrinsic layout for unsized images gives the same geometry before and after focus transfer. [Focus comparison](design-evidence/extended-review/focus.webp) |
| Give Contents and Backlinks an equal preferred share, capped at each list’s content height. | A zero basis collapsed both lists in WebKit. An automatic basis restored two similar lists but let 16 Contents entries take all the space from a single backlink at heights of 513px and 600px. A 50% basis preserved the sole backlink and allowed the long list to scroll. [Two lists](design-evidence/extended-review/rail.webp) · [Asymmetric lists](design-evidence/extended-review/rail-asymmetric.webp) |

Enforcing a footer scroll anchor while a footer link has keyboard focus also failed the reading-position test. It kept the footer visible when delayed images arrived. When a reader scrolled back to the article with focus still on the footer link, the same rule moved the paragraph by 359px in Chromium and WebKit. The baseline moved it by less than 1px. The underlying correction is to emit each image’s actual width and height. [Scroll-anchor trials](design-evidence/extended-review/validation.json)

## Explorer, dark navigation and code controls

| Decision | Evidence and rationale |
| --- | --- |
| Keep the existing Explorer type weights and row spacing. | All 56 Blog labels fit in the published layout with a 4px sibling gap. Widening active file glyphs from weight 450 to 500 added a line in four tablet titles. Weight 550 added a line in five. An underline restores the forced-color selection cue without changing line breaks. [Tablet current item](design-evidence/navigation-review/current-900.webp) |
| Keep solid ink on the black reading surface. | The published secondary ink has 9.14:1 contrast. At 80% and 65% opacity the same navigation fell to 6.00:1 and 4.18:1. Reviewers also compared solid, darker and brighter grays in Contents. The existing ink preserves a distinction between navigation and prose. [Dark Explorer](design-evidence/navigation-review/dark-explorer.webp) · [Dark Contents](design-evidence/navigation-review/dark-contents.webp) |
| Preserve the original Copy when initialization runs twice. | Keeping only the newly inserted button discarded keyboard focus on the original. Hiding the prepended buttons with visibility preserves both focus and the width that Quartz uses to place Expand. Removing them from layout would lose that measurement. Clipboard initialization still needs an upstream fix. |
| Reject the first Copy transition change in isolation. | At 40ms during text enlargement the previous style had 6.22px clearance. The first revision allowed the two targets to overlap by 20.58px because Expand still animated its width and right offset. Restrict Expand to paint transitions too. [Three builds at 40ms](design-evidence/navigation-review/control-resize.webp) |

## Publication audit and cross-browser font sizing

| Decision | Reason |
| --- | --- |
| Adopt a shared 14.5px default TX-02 token and inherit it in sticky line numbers. | At 14px the owner found inline text too small. At 15px two tablet command rows wrapped, an additional Azure fence needed scrolling and the first phone variable definition gained a line. The 14.5px trial preserved those examples. One other 900px project table now scrolls 5px within its wrapper. |
| Retain Source Serif 4 for articles and the current title scale. | SN Pro produced longer lines at the same measure. The larger title trial pushed the long Defender heading from four phone lines to five. |
| Retain the current archive row padding. | At 1.14rem of padding per edge, whole rows visible fell from seven to six on mobile and from ten to nine on larger widths. |
| Decline the pretty paragraph wrapping trial. | Chromium removed 26 isolated last words without increasing height. WebKit added a line to ten paragraphs and Firefox kept its original line endings. |
| Keep the plain light and pure-black surfaces. | The grid crossed type and section rules, stipple altered the reading surface, and drifting particles added continuous motion. |
| Retain right-only table fading. | A matching left fade dimmed the pinned Home row label at an intermediate position. Keyboard focus and forced colors use the established clear-mask behavior. |
| Reject the first Mermaid toolbar revision. | An uninitialized Expand button intercepted Copy, focus faded in over 200ms under reduced motion, and a live font preference change made the plugin’s cached pixel offset stale. The corrected build hides the dormant action and uses the current control size. |

[Typography trials](design-evidence/publication/type-code-900-light.webp) · [Archive comparison](design-evidence/publication/archive-search.webp) · [Table edge comparison](design-evidence/publication/table-fades.webp) · [Motion trials](design-evidence/publication/motion-compare-390.jpg)


The independent design director reviewed measurements and matched browser captures before implementation. OpenAI served as a secondary reference for discovery. Anthropic’s editorial pages provided the primary reference for the relationship between titles, prose and metadata.

| Decision | Evidence and rationale | Reconsider when |
| --- | --- | --- |
| Use Source Serif 4 for editorial text, SN Pro for UI and vendor TX-02 WOFF2 for code | Four font systems were compared on real posts and archives. Source Serif tracked the former reading measure within two characters on phone/tablet/desktop and preserved all seven sample archive row heights. SN Pro keeps setup controls distinct. The owner confirmed web rights for the foundry package. | A new writing system, licensing change or substantial shift in article format changes the requirements. |
| Retain 43rem and the tested fluid type scale | At 1440px, fixed 16/17/18px Source Serif produced median lines of 86/80/75 characters. Fixed 18px on phones shortened the median to 37. At the current scale the responsive median was 42/75/75. | New layouts change the column width, or actual readers report difficulty. |
| Centralize styling in SCSS | The former entry imported 2,160 lines of indented Sass and added a final override layer. Converting the source before making changes produced exactly the same compiled CSS bytes. Folding overrides into the owning selectors makes the cascade inspectable. | Quartz changes its styling entry or cascade contract. |
| Use separate ink for graph connections and page dividers | The baseline used the pale border color for lines inside a tinted canvas. The edge-to-surface ratio was about 1.33:1 in light mode. The renderer reads global values, while the document can inherit a quieter rule. | The graph plugin supports independent theme inputs. |
| Remove the separate Connections view at the site owner’s request | The graph opens directly to the interactive canvas. Explorer, search, tags and backlinks continue to expose page links. Reduced motion suppresses the animated graph. | The owner requests a different graph interaction. |
| Give disclosure and search states to their actual controls | The initial browser audit found invalid Explorer state, a broken TOC reference and a listbox without options. Focused search input must identify the result selected by arrow keys. | An updated component supplies the same semantics natively. |
| Reject charcoal as the main dark surface | Matched screenshots and computed styles showed `#111210` where the brief requires black. | The site owner changes the color standard. |
| Reject the old Anthropic webfont declarations | No web license accompanied the supplied faces. The licensed serif alternative retained the column measure with less font transfer. | A verified license and a new reading comparison justify a change. |
| Reject an all-sans system and system-serif-only prose | SN Pro throughout reduced the distinction between text and controls. Georgia fell back to Liberation Serif in the test browser and reached 90 characters per desktop line. | Cross-device evidence shows a different result for the actual readership. |
| Reject larger archive and search type across the board | Four of the first five phone archive titles wrapped at 20px. A tablet search with eight matches used 79px more vertical space at larger result sizes. | A different template or content density warrants another trial. |
| Reject continuous ambient motion | A 16-second transform on two contours changed 0.21% of desktop light pixels and 0.19% in dark mode, entirely in the outer margins. Mobile and reduced-motion captures showed no useful difference. Two animation timelines stayed active on desktop. | An explicit orientation or navigation benefit can be demonstrated, with an idle power profile. |
| Reject particles, scroll-linked decoration and a marketing hero | Existing navigation already exposes the archive, search, and article sections. The static-versus-moving comparison yielded no reading benefit. Particles and a marketing hero were design proposals only, not implemented prototypes. | A new editorial task requires them and comparative evidence supports the cost. |
| Reject increasing the global graph label multiplier from 0.6 to 0.9 | Pixi drew 159 labels at 9px or 13.5px before zoom. Larger text helped one hovered title but crowded the full graph. At 0.6, four of the 160 titles exceeded 280px; at 0.9, 28 exceeded it. At 355px the count rose from zero to 11. Retain zoom for inspecting individual labels. | The renderer gains collision-aware or selective labels. |
| Reject hiding a moving canvas solely with CSS | The reduced-motion test still captured 7,731 changed pixels in the local Home canvas in 180ms. An early V5 component resource guard allows a fresh reduced-motion visit to skip starting the simulator. | An upstream lifecycle offers an equally effective preference-aware startup. |
| Reject relying on string equality for disclosure IDs | Explorer and TOC had both emitted `list-0`. The button's attribute matched a string but resolved to the wrong element. Use the TOC instance ID on the actual controlled list and verify DOM identity. | The plugin emits a unique, correctly wired pair. |
| Use the mobile Explorer’s existing readiness marker | Filmstrip and hit tests showed that a cold navigation could paint an empty full-screen drawer and make the reading surface inert until the content index arrived. V5 already distinguishes a loading toggle from a ready one. Honor that state in both the stylesheet and the disclosure logic. | Upstream supplies a complete mobile loading and disclosure state. |
| Use a flat page background in both themes | In 24 comparisons across Home, article and archive, flat margins preserved the article measure. The old drawing clipped to a 4px strip at 900px and spread across both outer margins on a 1920px screen. Anthropic’s reading page uses the same warm off-white and plain margins. | A future page has an editorial purpose for its own illustration. |
| Retire the 0.875em inline code size | The owner found it too prominent beside Source Serif 4. At 390px, regular TX-02 at 0.8em with a 13px floor and tighter padding kept short commands together. In tables the floor preserved letter size. [Paired article excerpts](design-evidence/cycle-10/inline-iteration.webp) | The code or prose face changes, or readers report difficulty at the tested sizes. |
| Keep solid metadata and the existing graph-edge palette | At 82% ink, light archive dates fell from 6.26:1 to 4.13:1. The lighter graph-edge trial reduced the local graph to 2.04:1 light and 2.37:1 dark. [Rendered comparisons](design-evidence/polish-series/color-trials.webp) | The surfaces, face or graph renderer changes. |
| Keep the archive title and date tracks | Widening the tag track shortened the 56-row list but wrapped another headline at each of the larger test widths. A 20px title wrapped seven of the first eight phone headlines. [Reading trials](design-evidence/polish-series/reading-trials.webp) | A new article mix materially changes title lengths or tag density. |
| Reject link previews that cover the archive after Escape | Removing the fade restored the preview under reduced motion. Hiding only the first card could reveal a second preview when there was a link beneath the pointer. The accepted handler waits for real pointer movement before resuming hover. [Stationary-pointer comparison](design-evidence/polish-series/escape.webp) | Upstream supplies equivalent dismissal and pending-request handling. |

### Allow long archive tags to wrap at the date column

The date-column change alone left `penetration-testing` on one line in Firefox, overlapping the date at a 20px native minimum. The final archive tag rule allows the text to wrap at a natural opportunity. Reducing flex item minimum width alone left the collision in place. Preserve keyboard focus and the full text of both items. [Before and after](design-evidence/inline-readability/firefox-tags.webp)

### Let archive dates expand at larger minimum font settings

A fixed date column pushed the 900px Blog page past its viewport when the browser enforced a 20px minimum font. Keep 7rem as the reserved width and let the column grow to fit the date. This preserved the default layout in all 56 sampled rows and kept enlarged dates readable. [Tablet comparison](design-evidence/inline-readability/archive-900.webp)

### Share the 14px token between inline and fenced code

The owner found the 12.5–13px range too small. In the 13.5px phone trial, WebKit still drew capital H at the previous 9px ink height. The 14px trial produced a 10px capital matching the box. Keep the same rem-based size for regular and emphasized inline commands, table commands and block syntax. The 13.5–14px alternative reduced wrapping in a few narrow contexts, but retained the smaller phone capital height. Retest if the typeface or the shared code scale changes. [Cycle 2 comparisons](design-evidence/inline-readability/inline-390.webp)

### Previous decision, superseded in cycle 2 · Smaller inline TX-02

The previous 0.8em sizing could exceed the 14px code box on desktop. A fixed 13px trial kept the previous phone size. A fixed 12px trial reduced desktop commands further than necessary. Use the bounded 12.5–13px default-size range and preserve author-applied bold. Compared with the same variable in a real PowerShell block, the revised inline token occupies less horizontal space across all three tested engines. [Matched comparisons](design-evidence/cross-browser/inline-1440.webp)

### Reserve the actual dimensions of the IACS illustrations

Accept the five native width/height pairs with one shared fluid display rule. When the browser received the PNGs late, captions and adjacent prose previously shifted by up to 199px beneath the captioned illustrations. Reject the approximate 2:1 ratio. It left 1.55–7.02px of movement on the four captioned diagrams and would give the uncaptioned 716 × 451px illustration the wrong proportions. With exact dimensions, the five final boxes match their reserved boxes. [Phone](design-evidence/polish-series/reserve-390.webp) · [Tablet](design-evidence/polish-series/reserve-900.webp) · [Desktop](design-evidence/polish-series/reserve-1440.webp)
