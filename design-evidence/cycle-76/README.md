# Cycle 76 · Code block scroll shadow

The left side shows the previous build and the right side shows the change. Both use the PowerShell example under “Predefined Variables” in *Setting Up Azure Machine Configuration*, with the same local fonts and Chrome viewport. Each scroll comparison shows the start, middle and end from top to bottom.

| Viewport | Article in dark mode | Dark scroll positions | Article in light mode | Light scroll positions |
| --- | --- | --- | --- | --- |
| 390 × 844 | [Article](390-dark.webp) | [0, 185, 370px](390-dark-scroll.webp) | [Article](390-light.webp) | [0, 185, 370px](390-light-scroll.webp) |
| 900 × 900 | [Article](900-dark.webp) | [0, 35, 71px](900-dark-scroll.webp) | [Article](900-light.webp) | [0, 35, 71px](900-light-scroll.webp) |
| 1440 × 900 | [Article](1440-dark.webp) | [0, 20, 41px](1440-dark-scroll.webp) | [Article](1440-light.webp) | [0, 20, 41px](1440-light-scroll.webp) |

Nine pixels above the bottom of the block, the last interior pixel went from `#3f3f3f` to `#010101` while code remained offscreen. At the last column it matched the `#101010` panel. The light block matched pixel for pixel at all nine positions.
