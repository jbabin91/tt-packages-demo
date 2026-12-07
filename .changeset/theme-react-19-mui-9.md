---
'@jbabin91/mui-theme': major
---

Move to React 19, MUI 9 and MUI X 9; apps using the theme need React 19.

- React, MUI, MUI X and Emotion are peer dependencies: install them in the app, so it and the theme share one copy of each.
- `dayjs` is no longer a dependency: an app using the date pickers' `AdapterDayjs` installs `dayjs` itself.
- `Button` is Material's `Button`, which has `loading`, `loadingPosition` and `loadingIndicator` built in; `ButtonProps` is Material's `ButtonProps`. The lab `LoadingButton` it wrapped warned on every render.
- `Grid` is MUI's current `Grid` (formerly `Grid2`).
- MUI X removed or renamed exports this package re-exports, among them `TreeView` (use `SimpleTreeView` or `RichTreeView`), `ChartContainer` and `ResponsiveChartContainer` (now `ChartsContainer`), `PickersDay` (now `PickerDay`), and data grid selectors such as `selectedGridRowsSelector`. See MUI X's v8 and v9 migration guides for the full list.
- Where charts and the data grid export the same name (`Toolbar`, `ToolbarButton` and their props), the data grid's is the one exported.
- The built package now loads in Node without a bundler.
