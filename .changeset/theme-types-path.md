---
'@jbabin91/mui-theme': patch
---

Point the `types` export at the built `dist/index.d.ts`; it named `src/index.ts`, which the published package does not include.
