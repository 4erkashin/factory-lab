# Design spec (Alt+Shift)

Frozen: this file records the mockups and does not change.

Source of truth: the Figma draft `WxZ2wRIiooRsDx7RlMbZTe` ("altshift"), pulled on 2026-11-22. The live file is static and nobody can answer questions about it, so do not pull it again.

- `figma.json`: the full node tree. Use it for exact values.
- `frames/*.png`: every frame at 1x.

The file has no Figma styles and no components. Every value below comes from counting the raw nodes. Systematizing them is part of the assignment.

## Frames

All frames are 1440 px wide, desktop only.

| Frame | Screen | State |
|---|---|---|
| `applications-3` | Dashboard | 3 letters, goal banner |
| `applications-6` | Dashboard | 6 letters, goal reached, no banner |
| `application-generator-empty-state` | Generator | Empty form, title "New application" |
| `application-generator-filled-focus` | Generator | Filled, textarea focused, `123/1200` |
| `application-generator-too-much-text` | Generator | `1290/1200` error, button disabled |
| `application-generator-loading-1-bonus-task` | Generator | Waiting for the first token: orb in the letter panel, spinner in the button |
| `application-generator-loading-2-bonus-task` | Generator | Waiting, second animation frame |
| `application-generator-completed` | Generator | Letter done, "Try Again", goal banner |
| `application-generator-completed-goal-achieved` | Generator | Letter done, 5/5, no banner |

Not designed, so we design them ourselves: mobile, the dashboard empty state, the streaming state, and errors.

## Layout

All sizes below come from the 1440 px frames. Other screen widths are our own design ([#44](https://github.com/4erkashin/factory-lab/issues/44)) and are not in this spec.

- Content width 1120 px, centered (160 px side padding).
- Header: logo on the left. On the right, the progress text "N/5 applications generated", 5 dots, and a home icon button (40 × 40, 1 px border).
- Dashboard: H1 "Applications" with a "Create New" primary button, a 1 px divider, a 2-column card grid with a 16–24 px gap, then the goal banner.
- Generator: 2 columns of 544 px with a 32 px gap. Left: the H2 title (Job title, Company), divider, form, action button. Right: the letter panel.

## Color

Count: the number of nodes that use the color as a fill or a stroke.

| Color | Count | Used on |
|---|---|---|
| `#101828` | 86 | headings, input text, logotype, progress dots and bars |
| `#099250` | 63 | logo shape |
| `#FFFFFF` | 62 | input and secondary button background, primary button text and icons, loading orb center |
| `#475467` | 52 | card actions ("Delete", "Copy to clipboard") and their icons, character counter |
| `#D0D5DD` | 43 | input and secondary button border, disabled button fill |
| `#344054` | 42 | field labels, "Try Again", icons |
| `#667085` | 35 | letter text, progress text, banner body, placeholders |
| `#F2F4F7` | 16 | cards, letter panel |
| `#087443` | 14 | primary button fill and border |
| `#EAECF0` | 9 | dividers |
| `#12B76A`, `#D1FADF` | 2, 2 | goal check icon and its circle |
| `#EDFCF2` | 2 | goal banner background |
| `#98A2B3` | 2 | disabled button text |
| `#73E2A3` | 1 | focused input border |
| `#FDA29B` | 1 | invalid input border |
| `#F04438` | 1 | counter above the limit |

Inactive progress dots and bars are `#101828` at 24% layer opacity.

The colors match an older version of the Untitled UI palette: the Light Gray, Green and Red scales, 11 steps each (50–950). `#12B76A` and `#D1FADF` are not in that copy. Source: https://github.com/BaselessCMS/configureight-plugin/blob/main/assets/json/palettes/untitled_colors.json (a third-party copy; the current official Untitled UI palette differs).

When the design system needs a color the mockups lack, for example a hover shade, take it from the same scale.

## Typography

Font: Fixel (https://github.com/MacPaw/Fixel). Two optical families: **Fixel Display** for headings and **Fixel Text** for everything else.

| Role | Family | Weight | Size / line height | Letter spacing |
|---|---|---|---|---|
| Display (H1 "Applications") | Display | 600 | 48 / 60 | -0.96 (-2%) |
| Heading (H2 title, "Hit your goal") | Display | 600 | 36 / 44 | -0.72 (-2%) |
| Body large (letter text, banner body, progress) | Text | 400 | 18 / 28 | 0 |
| Button large ("Try Again", "Generate Now") | Text | 600 | 18 / 28 | 0 |
| Body (inputs) | Text | 400 | 16 / 24 | 0 |
| Button (Create New, card actions) | Text | 600 | 16 / 24 | 0 |
| Label (field labels) | Text | 500 | 14 / 20 | 0 |
| Caption (counter `0/1200`) | Text | 400 | 14 / 20 | 0 |

One stray `Inter 12/14.5` node exists. Ignore it.

## Space, radius, elevation

- Spacing steps in use: 4, 6, 8, 10, 12, 16, 24, 32, 48. Base 4 with half-steps 6 and 10. Field label to input gap 6, form row gap 16, column gap 32, section gap 48.
- Paddings: input 8/12 (14/14 textarea), small button 10/18 or 8/12, large button 16/28, card 24, banner 54/64.
- Radius: 4 (inputs), 6 (buttons), 12 (cards, panel, banner). Rare: 8, 14.
- Shadow: one `xs` shadow, `0 1px 2px #101828 @ 5%`, on inputs and buttons.
- Focus ring: 4 px spread, no blur (`0 0 0 4px`), green `#D3F8DF`, or red `#FEE4E2` when invalid.
- Loading orb: radial gradient, inner shadow `0 -2px 32px #101828 @ 8%`, layer blur 80 for the glow.

## Components found

- **Button**: primary (green fill), secondary (white, gray border), ghost (card actions, icon plus text), icon-only (home). Large and medium sizes. States: hover, focus, disabled (gray fill), loading (spinner, no label).
- **Text field** and **textarea**: label, input, optional counter. States: default, placeholder, focus, invalid.
- **Letter card**: text clipped with a fade, "Delete" and "Copy to clipboard".
- **Letter panel**: placeholder, waiting orb, streamed text, copy action.
- **Goal banner**: title, body, primary button, 5-segment progress bar, "N out of 5".
- **Progress indicator** in the header: 5 dots, or a green check at 5/5.

## Mockup bugs

These frames contain bugs. Build what the "Handle" column says, not what the PNG shows.

| Frame | Bug | Handle |
|---|---|---|
| `application-generator-completed.png` | The header says 4/5 but shows 3 filled dots; the banner says "3 out of 5". | One count drives every indicator. |
| `applications-6.png` | 6 letters, and the header says 5/5. | The letter count has no limit. From the 5th letter on, the progress shows 5/5. |
| `application-generator-completed-goal-achieved.png` | An extra home button next to the logo. | Ignore it: one home button. |
| `application-generator-loading-1-bonus-task.png`, `application-generator-loading-2-bonus-task.png`, `application-generator-completed.png` | The counter shows 0/1200 while the textarea has text. | The counter follows the input. Source of truth: [#19](https://github.com/4erkashin/factory-lab/issues/19). |
| `application-generator-too-much-text.png` | "Copy to clipboard" shows with no letter. | Copy is disabled until a letter exists. |
| `application-generator-too-much-text.png` | The inputs are empty, but the title says "Product manager, Apple". | The title comes from the input values, with "New application" as the fallback. Source of truth: [#19](https://github.com/4erkashin/factory-lab/issues/19). |
