# Tech details

## TypeScript and SWC

- TypeScript only type-checks (`noEmit`).
- Next.js ships a fixed Browserslist (Chrome, Edge and Firefox 111, Safari 16.4) and changes it only in a major version. SWC builds the JS and Lightning CSS builds the CSS for it.
- SWC rewrites syntax but adds no missing APIs.
- With `lib: esnext`, TypeScript accepts `toSorted()`, SWC ships it as is, and Firefox 111 throws a TypeError. So `target` and `lib` are ES2022, the newest level all targets run.

Checked against the Next.js 16.5 docs and MDN in December 2026.
