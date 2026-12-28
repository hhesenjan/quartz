# Cycle 79 · Code block readability

Each pair shows the pre-edit working copy on the left and the new stylesheet on the right. Chrome used identical viewports, themes, fonts, content, pointer targets and horizontal offsets. The visual review also compared the last formally accepted build. The pre-edit working copy includes the previously reviewed right-edge fade.

In _Setting Up Azure Machine Configuration_, follow the first visible characters beside the line numbers as you move from Start to Middle to End. The phone scrolls 370px, the tablet 71px and the desktop 41px. The desktop hover example shows line 39 of a 79-line block.

In _Troubleshooting Microsoft Entra ID Devices_, the author marked lines 6–8. The number column carries the accent while the text moves. The light and dark phone examples show the same marked lines before and after scrolling.

| Viewport   | Theme | Azure configuration                                                                                                                             | Entra ID troubleshooting                                                                       |
| ---------- | ----- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 390 × 844  | Light | [Start](390-light-start.webp) · [Middle](390-light-middle.webp) · [End](390-light-end.webp)                                                     | [At rest](390-light-highlight.webp) · [Scrolled 108px](390-light-highlight-scroll.webp)        |
| 390 × 844  | Dark  | [Start](390-dark-start.webp) · [Middle](390-dark-middle.webp) · [End](390-dark-end.webp)                                                        | [At rest](390-dark-highlight.webp) · [Scrolled 108px](390-dark-highlight-scroll.webp)          |
| 900 × 900  | Light | [Start](900-light-start.webp) · [Middle](900-light-middle.webp) · [End](900-light-end.webp)                                                     | [At rest](900-light-highlight.webp)                                                            |
| 900 × 900  | Dark  | [Start](900-dark-start.webp) · [Middle](900-dark-middle.webp) · [End](900-dark-end.webp)                                                        | [At rest](900-dark-highlight.webp)                                                             |
| 1440 × 900 | Light | [Start](1440-light-start.webp) · [Middle](1440-light-middle.webp) · [End](1440-light-end.webp) · [Line 39 under pointer](1440-light-hover.webp) | [At rest](1440-light-highlight.webp) · [Line 6 under pointer](1440-light-highlight-hover.webp) |
| 1440 × 900 | Dark  | [Start](1440-dark-start.webp) · [Middle](1440-dark-middle.webp) · [End](1440-dark-end.webp) · [Line 39 under pointer](1440-dark-hover.webp)     | [At rest](1440-dark-highlight.webp) · [Line 6 under pointer](1440-dark-highlight-hover.webp)   |

## Earlier hover trial

The first [light hover](trial-light-hover.webp) and [dark highlighted hover](trial-dark-highlight-hover.webp) used the same 7% gray mix. A separate contrast check found a pink keyword on a dark highlighted line below 4.5∶1. The final pairs above use a lighter surface in light mode and a 5% mix in dark mode.

[Design review and tests](../../DESIGN_PROGRESS.md#cycle-79--code-block-readability)
