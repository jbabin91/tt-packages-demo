# @jbabin91/mui-theme

## 2.0.0

### Major Changes

- [#148](https://github.com/jbabin91/tt-packages-demo/pull/148) [`4c96f62`](https://github.com/jbabin91/tt-packages-demo/commit/4c96f62f0279f7909d51a8b9b2b00c21f35708df) Thanks [@jbabin91](https://github.com/jbabin91)! - Move to React 19, MUI 9 and MUI X 9; apps using the theme need React 19.

  - React, MUI, MUI X and Emotion are peer dependencies: install them in the app, so it and the theme share one copy of each.
  - `dayjs` is no longer a dependency: an app using the date pickers' `AdapterDayjs` installs `dayjs` itself.
  - `Button` is Material's `Button`, which has `loading`, `loadingPosition` and `loadingIndicator` built in; `ButtonProps` is Material's `ButtonProps`. The lab `LoadingButton` it wrapped warned on every render.
  - `Grid` is MUI's current `Grid` (formerly `Grid2`).
  - MUI X removed or renamed exports this package re-exports, among them `TreeView` (use `SimpleTreeView` or `RichTreeView`), `ChartContainer` and `ResponsiveChartContainer` (now `ChartsContainer`), `PickersDay` (now `PickerDay`), and data grid selectors such as `selectedGridRowsSelector`. See MUI X's v8 and v9 migration guides for the full list.
  - Where charts and the data grid export the same name (`Toolbar`, `ToolbarButton` and their props), the data grid's is the one exported.
  - The built package now loads in Node without a bundler.

### Patch Changes

- [#148](https://github.com/jbabin91/tt-packages-demo/pull/148) [`4c96f62`](https://github.com/jbabin91/tt-packages-demo/commit/4c96f62f0279f7909d51a8b9b2b00c21f35708df) Thanks [@jbabin91](https://github.com/jbabin91)! - Point the `types` export at the built `dist/index.d.ts`; it named `src/index.ts`, which the published package does not include.

## 1.4.3

### Patch Changes

- [`fa4fc10`](https://github.com/jbabin91/tt-packages-demo/commit/fa4fc10320d352aefd2fe49ddf7bc266b2501ccb) Thanks [@jbabin91](https://github.com/jbabin91)! - chore(repo): :hammer: bump dependencies

## 1.4.2

### Patch Changes

- [`6e37767`](https://github.com/jbabin91/tt-packages-demo/commit/6e377679c1fad85fbf8f7450e0898f8250046fa2) Thanks [@jbabin91](https://github.com/jbabin91)! - fix(deps): update material-ui monorepo

- [`6e37767`](https://github.com/jbabin91/tt-packages-demo/commit/6e377679c1fad85fbf8f7450e0898f8250046fa2) Thanks [@jbabin91](https://github.com/jbabin91)! - fix(deps): update material-ui monorepo to ^7.22.2 (#14)

  Co-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>

## 1.4.1

### Patch Changes

- [`e27a5a0`](https://github.com/jbabin91/tt-packages-demo/commit/e27a5a03077fa59caebe7fb78cae9542301dcb58) Thanks [@jbabin91](https://github.com/jbabin91)! - chore(repo): :hammer: bump dependencies

- [`e27a5a0`](https://github.com/jbabin91/tt-packages-demo/commit/e27a5a03077fa59caebe7fb78cae9542301dcb58) Thanks [@jbabin91](https://github.com/jbabin91)! - chore(theme): :hammer: ignore typescript error

## 1.4.0

### Minor Changes

- [`232dba5`](https://github.com/jbabin91/tt-packages-demo/commit/232dba5e7c48ee25a6813dcb30e25bf79488860b) Thanks [@jbabin91](https://github.com/jbabin91)! - feat(theme): :sparkles: update package.json and tsconfig.json, also made updates to mui inputs

## 1.3.2

### Patch Changes

- chore(repo): :hammer: bump dependencies

## 1.3.1

### Patch Changes

- build(theme): :package: updated package.json for exports

## 1.3.0

### Minor Changes

- feat(theme): :sparkles: update mui theme and exports

### Patch Changes

- chore(repo): :hammer: bump dependencies

## 1.2.0

### Minor Changes

- feat(theme): :sparkles: update mui theme

### Patch Changes

- chore(theme): :hammer: update eslint rules

## 1.1.0

### Minor Changes

- feat(theme): :sparkles: add more hooks from mui

## 1.0.0

### Major Changes

- feat(theme): :sparkles: add more mui components to package

  BREAKING CHANGE: Major changes to export new components

### Patch Changes

- chore(repo): :hammer: bump dependencies

## 0.2.0

### Minor Changes

- feat(theme): :sparkles: add more components and fix export issue
- feat(typescript): :sparkles: update tsconfigs
- feat(theme): :sparkles: remove design-tokens package and migrate those files to mui-theme package

### Patch Changes

- docs(theme): :memo: update readme
- fix(repo): :bug: fix ci script

## 0.1.0

### Minor Changes

- feat(theme): :sparkles: add mui theme package
