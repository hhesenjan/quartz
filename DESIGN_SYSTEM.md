# Husenjan’s Quartz design system

The reading column is the center of the site. Use serif type for an article and its title, sans serif for finding a page, and monospace for anything the reader types or copies. Home, folders and articles share a left text edge. The Explorer, search and local table of contents provide distinct ways to move around.

The constrained article measure and underlined prose links draw on [Anthropic’s research articles](https://www.anthropic.com/research/claude-black-hole-physics). The distinction between headlines and their dates, categories and summaries also appears in the [Anthropic research list](https://www.anthropic.com/research) and [OpenAI research index](https://openai.com/research/index/). The blog uses its own assets and navigation.

## Type and measure

| Role | Family and weight | Size and spacing at the default browser setting |
| --- | --- | --- |
| Long-form paragraphs, lists and ordinary quotes | Source Serif 4, 425 | Fluid 16–18px, 1.6 line height rounded to the nearest CSS pixel where supported. Maximum column 43rem. Consecutive body paragraphs have a fluid 1.15–1.375rem gap. |
| Article title | Source Serif 4, 450 | Scales with the header container, 28–44px, 1.12 line height. Balance multiline titles. |
| Article sections | Source Serif 4, 450 | H1 26–32px, H2 22–28px, H3 18–21px. H4–H6 use SN Pro semibold. Balance section headings at every level. |
| Archive titles | Source Serif 4, 500 | 16px on compact phone rows and approximately 17–19px on wider rows. Dates and tags use 14px SN Pro. |
| Navigation, TOC and backlinks | SN Pro, 450–600 | 15px navigation text. The Explorer uses ink and a fill for the current page. In forced colors its current file or folder has an underline. The current contents link also uses weight. The Explorer, Recent posts and Contents headings are 16px. Folder toggles, folder links, file links and contents links share a 2px accent focus ring inside their boxes, which takes the system focus color in forced colors. |
| Metadata, captions and tables | SN Pro for UI and tables | 14px dates, tags, table text and captions. Article image captions inherit the article family. |
| Search | SN Pro | 16px input and result heading. The destination label uses 13px medium type. The shortcut strip uses 14px text and 13px TX-02 for keys. Preview typography follows the type of content being previewed. |
| Inline code, commands, terminal output and code blocks | TX-02 (Berkeley Mono) | Inline and fenced code share the 0.90625rem size token (14.5px with a 16px browser default). Sticky line numbers inherit that size. Inline code uses regular weight. A direct `strong` or `b` parent selects the bold face. Italic style is inherited. Blocks use a 1.375rem line height (22px at the default setting). On light screens, authored titles use Bold (700), and automatic language labels and block text use Medium (500). These three roles use Regular (400) on dark screens and in print. Comments and line numbers use Regular (400), and keywords use Bold (700). Inline code keeps tokens whole: lines break at spaces and hyphens, and only a token longer than the line breaks within itself. |
| Signature | Mr De Haviland | Reserved for the author’s signature on Home. |

The sizing study used the same Azure article, archive and search query at 390, 900 and 1440 CSS pixels in both themes. Source Serif 4 produced median full lines of **42, 75 and 75 characters** at those widths. The former family produced 41, 73 and 75. The browser’s system serif fallback reached 90 on desktop. Increasing archive titles to 20px wrapped four of the first five phone titles and showed fewer whole entries. The chosen scale preserves the distinction between browsing and reading. Featured cards, excerpts and subtitles have no dedicated slot in this site’s current templates.

Number fenced code from the first line, including single commands and blocks without a language tag. An explicit starting number such as `showLineNumbers{20}` sets the first label. [Code block examples](design-evidence/line-numbers/390-light.webp)

### Font assets and rights

- The site serves local Latin variable WOFF2 files from `@fontsource-variable/source-serif-4@5.3.1` and `@fontsource-variable/sn-pro@5.3.0`. The family licenses ship beside the files. Text outside the included character set uses the system serif or sans-serif fallback. See [Adobe Source Serif](https://github.com/adobe-fonts/source-serif) and [SN Pro](https://github.com/supernotes/sn-pro).
- The CSS family name `TX-02` points to the six original WOFF2 editions in the supplied Berkeley Mono webfont package. The site owner confirmed the website grant covers husenjan.com. The OTF desktop editions are excluded by the Static emitter. Keep grants site-specific when reusing this repository. [Foundry typeface](https://usgraphics.com/products/berkeley-mono) · [Website grant](https://usgraphics.com/catalog/MX-012)
- The previously supplied Anthropic binaries have no accompanying web license in the project. The stylesheet does not reference them and the static build excludes them.

The current shared code scale was compared at 14, 14.5 and 15px using the same Azure identifiers in prose and fenced examples. The middle size kept the tested 900px command rows and code-block scrolling thresholds, and removed an extra numbered-line height when the gutter inherited its size. A 32px browser default yields 29px for both inline and fenced code. Chrome, Brave and Edge identified Berkeley Mono as the glyph provider. Native Firefox zoom and the Linux WebKit port were also checked. [Font comparison](design-evidence/publication/type-code-900-light.webp) · [Five-browser font measurements](design-evidence/publication/font-checks.json)

## Color

| Token or surface | Light | Dark |
| --- | --- | --- |
| Page / `--light` | `#faf9f5` | `#000000` |
| Headings and prose / `--dark`, `--darkgray` | `#141413` | `#f5f5f5` |
| Secondary text / `--gray` | `#5e5d59` | `#ababab` |
| Secondary surface / `--panel` | `#f1efe6` | `#161616` |
| Quiet dividers / `--rule` | `#d4d1c6` | `#383838` |
| Graph edges / `--graph-edge` | `#817d72` | `#707070` |
| Interactive accent / `--tertiary` | `#904832` | `#d9c3ad` |

Use near-black only for secondary surfaces. Selected rows use a distinct fill and text color. Prose links are underlined even at rest. Code keeps its separate neutral surface and syntax colors. Within fences, ordinary text selection uses the code surface ink and gray selection fill, including on highlighted lines. System selection colors take precedence in forced colors. Respect operating-system high-contrast colors.

Callout hues sit at lightness and chroma similar to the warm reference accents, and each type keeps its familiar hue family:

| Callout type | Hue |
| --- | --- |
| note | `#6a9bcc` |
| tip and Important | `#788c5d` |
| abstract | `#5e9cb6` |
| info and todo | `#55a0a8` |
| success | `#5d956d` |
| question | `#bb9951` |
| warning | `#cd854b` |
| failure, danger and bug | `#c25e55` |
| example | `#876ca5` |
| quote | the secondary ink |

Tint and border derive from each hue at 6.3% and 26.7%. Unknown types use the note hue.

### Opacity and interaction states

| Element | Treatment | Evidence on rendered surfaces |
| --- | --- | --- |
| Prose, metadata and navigation | Use solid theme inks at full opacity. Prose underlines use 60% of the current ink. | Metadata on the page measures 6.26:1 in light mode and 9.14:1 in dark mode. Reducing the entire row also fades its links and dates. |
| Archive rows and panels | Use opaque page and panel fills. Archive separators mix 65% rule with the page color. | Row alignment, text weight and spacing distinguish titles and dates even where the decorative rule is faint. |
| Search | The overlay uses 75% page color with a 2px backdrop blur. Hover uses the selection fill. Arrow-key selection adds a 2px inset outline around the option controlled by the input. Tabbing into the results gives the focused link its own outline. | The outline has 7.06:1 contrast against the selected fill in light mode and 11.91:1 in dark. It remains visible in forced colors. |
| Article code | Use `--highlight` behind inline runs and `--panel` on blocks. Keep TX-02 at full opacity outside the two edge fades on scrolling code. | Inline text measures 14.73:1 in light mode and 13.88:1 in dark mode. |
| Callouts | Title and icon use 55% of the callout hue mixed with theme text. The fold arrow uses the same ink at its existing 80% opacity. Masked icons use system text ink in forced colors. | On the tinted Azure “PowerShell Version” callout, the title measures 6.94:1 light and 9.99:1 dark, and the arrow 4.28:1 and 6.61:1. |
| Graph | Edges and nodes have dedicated solid inks. The renderer dims unrelated elements to 20% on hover and brings the hovered label to full opacity. | The resting local edge measures 3.57:1 light and 4.24:1 dark. Zoom and hover reveal labels in the theme’s primary ink. |

## Layout and controls

- Use the 43rem measure on wide pages. At the 800px and 1200px breakpoints, the default frame changes between one, two and three columns. The 800px boundary uses the mobile arrangement and 1200px uses desktop.
- In a [listing up to 34rem wide](design-evidence/cycle-78/496-light-blog.webp), place the date and tags below the headline. In wider listings align the first line of each column, even for multiline tags. Highlight a row on link hover or keyboard focus. Underline the [active link](design-evidence/cycle-78/1440-dark-hover.webp). Preserve the separate tag preview layout.
- Show the article header’s collapsible Table of Contents below desktop width and at every width in [Reader Mode](design-evidence/cycle-80/1440-dark-reader-open.webp). On a regular desktop, use the right rail. The book button gains a border and the selection fill in Reader Mode. The [expanded list](design-evidence/cycle-78/390-dark-contents.webp) can use up to 48% of the dynamic viewport height, capped at 26rem. Indent each level by 1rem up to 25% of the list width. Mark the current section with a 3px accent rule and draw focus inside each link. The background fade clears at the [end of the list](design-evidence/cycle-78/390-dark-end.webp) and stays off in forced colors.
- In [search with a preview](design-evidence/cycle-80/1440-light-search.webp), give the results 34% of the width and the panel fill. Show each destination type alongside the title. Move it above the title when the result list is narrower than 18rem. Underline matches inside the search overlay. Show arrow, Enter and Escape hints when the input controls a selected result on a fine-pointer screen wider than 800px and at least 36rem high. Keep [phone results](design-evidence/cycle-80/390-dark-search.webp) in one column with up to two lines of description.
- In [Explorer](design-evidence/cycle-80/390-light-explorer.webp), use 600 weight for folders and 450 for file labels. Keep branch guides aligned with their toggles, tint the active branch and mark the current row with a 3px accent. Nested file labels start half a toggle width plus 0.5rem inside the row.
- Phone gutters grow from 1rem to 1.5rem and respect safe-area insets. Toolbar controls can use part of the outer gutter at very narrow widths. The page scrolls vertically. Wide tables and code scroll within their own boxes. A table’s right edge fades while more columns are offscreen and clears at the end.
- When code extends beyond the right edge, the last [28px of visible text](design-evidence/cycle-77/390-dark-scroll.webp) fade into the panel. The fade narrows over the final 28px of scrolling and clears at the end. Keep line numbers, titles, controls, borders and scrollbars sharp. Omit the fade in forced colors and print.
- The [sticky number column](design-evidence/cycle-81/390-light-middle.webp) uses the same opaque background as its code line. Keep the numbers readable and retain the 1px divider. The 0.5rem gap fades text as it scrolls beneath the numbers. The first character starts beyond the fade. On devices with a fine pointer and hover, [tint the entire line](design-evidence/cycle-81/1440-light-hover.webp), including the number column. Keep the 3px marker for [author-highlighted lines](design-evidence/cycle-81/390-dark-highlight-scroll.webp) visible throughout horizontal scrolling. Print and forced colors keep the original number and highlight treatments.
- Article images and embedded SVG diagrams have 7px corners. For a standalone diagram immediately followed by its caption, reserve up to 24rem of reading width before honoring a smaller authored percentage. The diagram fits the column on phones and keeps a 0.375rem gap to its caption. The five IACS illustrations declare their native pixel dimensions in the article. Their shared style sets a fluid height so the browser reserves the correct proportions before download. Other images take their vertical space from the containing paragraph. Headings own the gap to the content they introduce. Home certification links share one horizontally scrollable row. The two short status values stay beside their row labels. Refreshing Home restores the table’s position in that tab. A fresh visit starts at the first column. In narrow archives the headline takes its own line, with metadata below. In wider archives the date column reserves 7rem and can expand to fit dates when readers increase the browser’s minimum font size. Long archive tags can wrap within their column.
- The [image transformer](quartz/plugins/transformers/imageDimensions.ts) reads local asset metadata after Quartz resolves links. Keep explicit dimensions and authored percentage widths. Allow height to scale with the column and let images participate in layout outside the viewport so keyboard focus stays stable. The fixed black connectors in the external framework SVG need a light backing in dark mode. The [mailbox diagram](design-evidence/cycle-75/mailbox-390-light.webp) has white labels that need a dark backing in light mode.
- Keep the minimal [404 page](design-evidence/cycle-75/404-1440-dark.webp) within the 43rem reading column. Its underlined links lead to Home and Blog with at least 44px of target height.
- Where the desktop rail contains an expanded Contents and Backlinks, each section initially requests 50% of the space, up to its content height. The lists scroll independently if needed. Both lists hang their row fills 0.5rem to the left, so their text starts at the heading edge. At heights of 32rem or less, the whole rail scrolls. Matching start padding and a negative margin keep [both focus rings](design-evidence/cycle-74/one1440-light-toc-content.webp) inside the scrollport. Backlinks and Contents share the accent on hover and the same inset outline on keyboard focus.
- Foldable callouts use native HTML disclosures inside the original callout blockquote. The arrow sits at the trailing edge of the summary, and keyboard focus encloses the control. Closed content leaves the Tab order and accessibility tree. A Search title match leaves that disclosure in its authored state. A highlighted body match opens the enclosing disclosures and scrolls the match into view. [Phone disclosure and focus](design-evidence/callout-review/corrected/disclosures-390.webp)
- The mobile Explorer drawer covers the viewport edge to edge, including landscape touch screens wider than 800px through 1000px at heights up to 500px. Folder toggles measure at least 24px in the sidebar and 44px in the drawer. Its padding keeps labels clear of safe-area insets. The file tree scrolls above Recent posts. The same three links from Blog and Projects appear below Explorer in the wider sidebar. On short screens the posts can scroll within their own area while the open drawer holds the underlying page still.
- Keep native keyboard focus visible. The first tab stop in the default frame skips the toolbar and focuses main content. Search, Explorer, reader mode and the graph return the reader to a useful control when dismissed.

## Graph and motion

The Quartz V5 graph draws into a transparent Pixi canvas and reads theme colors from the document root. Each visible graph container owns its renderer and simulation. The [graph controller](quartz/components/scripts/graph.inline.ts) manages their lifetime across navigation, refresh, theme changes and dialog dismissal. The [drawing code](quartz/components/scripts/graphRenderer.ts) records its upstream revision and license. At that root, `--lightgray` resolves to graph-edge ink. Below the body, the same Quartz token resolves to the quieter UI divider. The renderer uses `--secondary` for the current page, `--tertiary` for visited pages and tags, `--gray` for ordinary nodes and hovered edges, and `--dark` for labels. The dark graph uses a black surface.

The index shows Graph View on tablet and desktop. The mobile layout, including short landscape phones, omits the graph on every page. Reduced motion also suppresses the graph and its force simulation. Where available, the global graph opens directly to the canvas. Select a node to visit its page, or use Close or Escape to dismiss the dialog and return focus. Explorer, search, tags and article backlinks provide navigation across layouts. [Quartz V5 graph documentation](<docs/features/graph view.md>)

Home, archives and articles use a plain warm off-white page in light mode and a solid black page in dark mode. The open margins frame the reading column at every width. Control transitions are brief. Reduced motion disables those transitions and smooth scrolling. On hover-capable layouts, link previews appear immediately under reduced motion. Escape dismisses a preview with the pointer stationary, including when another link sits beneath it.

Following a section link places a 2px theme-accent rule beside the first line of the destination heading. The rule holds for 1.5 seconds and fades over 400ms. With reduced motion, it stays static until another destination is followed. Keyboard focus and article text keep their usual treatment. [Heading examples](design-evidence/section-cue/heading-390.webp)

## Where to make changes

Edit [quartz/styles/custom.scss](quartz/styles/custom.scss). Its sections contain the font faces, root theme and type tokens, responsive frame, controls, graph, prose, technical material, archives and reader mode. The V5 ComponentResources emitter compiles this entry after the lower-priority Quartz base layer. Use the frame breakpoints from `variables.scss` and container queries when available space depends on the component. Change an existing owner rule before adding an override. Keep canvas settings and interaction semantics in their V5 components. [Quartz layout documentation](docs/layout.md) · [Validation history](DESIGN_PROGRESS.md)


### Diagram controls

Unlinked article images share the diagram viewer. Click, Enter and Space open a fitted copy. The zoom buttons, arrow keys and pointer drag let readers inspect details. Escape returns focus to the image. Keep its [keyboard outline](design-evidence/cycle-75/ring-900-dark.webp) visible above the ordinary frame. In short viewports preserve at least 96px of drawing height and allow scrolling when controls wrap.

Visible Search previews draw static diagrams with the current theme and keep the wrapped source available if rendering fails. Article controls stay in the article.

Every standard `mermaid` fence uses the shared centering rule automatically. For a diagram in the article body, align the horizontal midpoint of its rendered SVG with the midpoint of the reading column. Inside a narrower container, use that panel’s midpoint. For drawings that fit, the two midpoints should agree within one CSS pixel at phone, tablet and desktop widths. Mermaid supplies the drawing’s width and aspect ratio.

Expand opens the drawing at its article size, centered between Close and the zoom controls. Scale it down only when necessary to show the whole diagram. Readers can zoom with the buttons and pan by dragging or using the arrow keys. Reset restores the centered opening scale for the current viewport. Opening focuses Close. Closing with the button, Escape or the backdrop returns focus to the invoking Expand button at the same reading position.

Reserve room above each embedded Mermaid drawing for Copy and Expand. Both pass beneath the sticky phone toolbar. Copy remains available while the module loads. Raw diagram source preserves indentation and wraps long lines within the reading column until the SVG exists. The Quartz plugin assigns Expand an inline right offset when it binds the action. At that point the text label and icon are visible for mouse, touch and keyboard users. The gap between controls follows the reader’s font preference, including live changes. Only the original Copy button stays visible and focusable if Quartz initializes the block again. [Phone article comparison](design-evidence/mermaid-viewer/390-light-inline.webp) · [Desktop viewer comparison](design-evidence/mermaid-scale/1440-dark-expanded.webp)
