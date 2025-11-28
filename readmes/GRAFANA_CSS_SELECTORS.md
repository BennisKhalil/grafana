# Grafana Dashboard CSS Selectors Reference

This document provides CSS selectors for customizing Grafana dashboards. These selectors can be injected globally to create custom themes.

> **Note**: Grafana uses Emotion CSS with dynamic class names. The `label:` property creates stable CSS class patterns like `.css-{hash}-{label}`. For more reliable targeting, use `data-testid` attributes or the stable class names listed below.

---

## Table of Contents

1. [Dashboard Container](#dashboard-container)
2. [Panel Chrome](#panel-chrome)
3. [Table Panel (TableNG)](#table-panel-tableng)
4. [Stat Panel / Big Value](#stat-panel--big-value)
5. [Bar Gauge Panel](#bar-gauge-panel)
6. [Gauge Panel](#gauge-panel)
7. [Time Series Panel](#time-series-panel)
8. [Canvas Panel](#canvas-panel)
9. [Text Panel](#text-panel)
10. [Dashboard Controls](#dashboard-controls)
11. [Data Test IDs](#data-test-ids)

---

## Dashboard Container

```css
/* Main dashboard canvas/body */
[data-testid="Dashboard controls"] {
  /* Dashboard controls container at the top */
}

/* Dashboard grid layout */
.react-grid-layout {
  /* Main grid container for panels */
}

.react-grid-item {
  /* Individual panel grid item wrapper */
}

/* Selected panel highlight */
.dashboard-selected-element {
  /* Panel currently selected for editing */
}

/* Selectable panel hover state */
.dashboard-selectable-element {
  /* Panel that can be selected (shows highlight on hover) */
}
```

---

## Panel Chrome

The panel chrome is the container that wraps every visualization panel.

```css
/* ===== PANEL CONTAINER ===== */
[class*="panel-container"] {
  /* Main panel wrapper - contains background, border, border-radius */
  /* Properties: background-color, border, border-radius, position */
}

[class*="panel-transparent-container"] {
  /* Transparent panel variant */
  /* Properties: background transparent, border transparent until hover */
}

/* ===== PANEL HEADER ===== */
[class*="panel-header"] {
  /* Panel header row containing title and menu */
  /* Properties: display flex, align-items center */
}

[data-testid="header-container"] {
  /* Panel header container (stable selector) */
}

[class*="panel-title"] {
  /* Panel title text area */
  /* Properties: padding, min-width */
}

[class*="panel-title"] h2 {
  /* Panel title text element */
}

/* ===== PANEL CONTENT ===== */
[data-testid="panel content"] {
  /* Panel content area (stable selector) */
}

[class*="panel-content"] {
  /* Panel content area */
  /* Properties: flex-grow, contain (size layout) */
}

/* ===== PANEL MENU ===== */
[class*="panel-menu"] {
  /* Panel menu button (three dots) */
  /* Properties: border, background */
}

.show-on-hover {
  /* Elements that appear only on panel hover */
  /* Default: opacity 0, visibility hidden */
}

.always-show {
  /* Elements always visible (overrides show-on-hover) */
}

/* ===== PANEL STATUS/ERROR ===== */
[data-testid*="Panel status"] {
  /* Panel status indicator (error, warning) */
}

[class*="error-container"] {
  /* Floating error container */
  /* Properties: position absolute, z-index */
}

/* ===== PANEL LOADING ===== */
[class*="panel-loading-bar-container"] {
  /* Loading bar at top of panel */
  /* Properties: position absolute, top 0, width 100%, z-index */
}

[class*="panel-streaming"] {
  /* Streaming data indicator icon */
  /* Properties: color (success green) */
}

/* ===== PANEL HEADER ITEMS ===== */
[class*="panel-header-item"] {
  /* Individual header items (icons, buttons) */
  /* Properties: focus/hover styles */
}

[class*="right-aligned-container"] {
  /* Right side of panel header (actions) */
  /* Properties: margin-left auto, display flex */
}

[data-testid="title-items-container"] {
  /* Container for title items like description icon */
}
```

---

## Table Panel (TableNG)

The modern table component uses React Data Grid (RDG) with CSS custom properties.

```css
/* ===== TABLE CSS VARIABLES ===== */
/* These can be overridden to theme the table globally */

.rdg {
  --rdg-background-color: /* Table background */;
  --rdg-header-background-color: /* Header row background */;
  --rdg-border-color: /* Cell border color */;
  --rdg-color: /* Text color */;
  --rdg-summary-border-color: /* Footer border color */;
  --rdg-summary-border-width: /* Footer border width (1px) */;
  --rdg-selection-color: /* Cell selection highlight color */;
  --rdg-row-background-color: /* Row background */;
  --rdg-row-hover-background-color: /* Row hover background */;
}

/* ===== TABLE STRUCTURE ===== */
.rdg {
  /* Main table grid container */
}

.rdg-header-row {
  /* Header row */
  /* Properties: z-index for sticky header */
}

.rdg-row {
  /* Data row */
}

.rdg-summary-row {
  /* Footer/summary row with aggregations */
}

/* ===== TABLE CELLS ===== */
.rdg-cell {
  /* Individual table cell */
  /* Properties: padding, border */
}

.rdg-cell.rdg-cell-frozen {
  /* Frozen/sticky column cells */
  /* Properties: background-color, higher z-index */
}

.rdg-cell[aria-selected="true"] {
  /* Selected cell */
  /* Properties: z-index, outline */
}

.rdg-cell:hover {
  /* Hovered cell */
  /* Properties: z-index for overlap */
}

/* ===== TABLE HEADER CELLS ===== */
[class*="headerCellLabel"] {
  /* Header cell text with sort cursor */
}

[class*="headerCellIcon"] {
  /* Field type icon in header */
}

[class*="headerSortIcon"] {
  /* Sort direction indicator icon */
}

/* ===== TABLE FOOTER ===== */
[class*="footerCell"] {
  /* Footer cell container */
}

[class*="footerItem"] {
  /* Footer item (reducer + value) */
}

[class*="footerItemLabel"] {
  /* Footer label (e.g., "Sum", "Avg") */
  /* Properties: uppercase, secondary color */
}

[class*="footerItemValue"] {
  /* Footer calculated value */
}

/* ===== TABLE CELL ACTIONS ===== */
.table-cell-actions {
  /* Cell action buttons (inspect, filter) */
  /* Properties: display none by default, flex on hover */
}

/* ===== TABLE PAGINATION ===== */
[class*="paginationContainer"] {
  /* Pagination controls wrapper */
  /* Properties: display flex, justify-content center */
}

[class*="paginationSummary"] {
  /* "Showing X-Y of Z" text */
  /* Properties: color secondary, font-size small */
}

/* ===== TABLE FILTER ===== */
[data-testid="tableng header filter"] {
  /* Filter button in column header */
}

[data-testid="tablenf filter container"] {
  /* Filter dropdown container */
}

[class*="headerFilter"] {
  /* Header filter icon button */
}

[class*="filterIconEnabled"] {
  /* Filter icon when filter is active */
}

[class*="filterList"] {
  /* Filter values list */
}

[class*="filterListRow"] {
  /* Individual filter row with checkbox */
}

/* ===== TABLE NESTED/EXPANDABLE ===== */
[class*="expanderCell"] {
  /* Row expander button cell */
}

[class*="gridNested"] {
  /* Nested table container */
}

[class*="noDataNested"] {
  /* "No data" message for empty nested table */
}

/* ===== TABLE TOOLTIP ===== */
[data-testid="tableng tooltip wrapper"] {
  /* Cell tooltip wrapper */
}

[class*="tooltipWrapper"] {
  /* Tooltip content container */
  /* Properties: background, border, border-radius, box-shadow */
}

[class*="tooltipCaret"] {
  /* Tooltip expand caret/triangle */
}

/* ===== MARKDOWN IN TABLE ===== */
.markdown-container {
  /* Markdown content in table cells */
}
```

---

## Stat Panel / Big Value

```css
/* ===== STAT PANEL CONTAINER ===== */
/* Note: Stat panel uses inline styles, not CSS classes */
/* Target by panel type or data-testid */

[data-testid*="Panel header"] {
  /* Panel header - use with panel title */
}

/* ===== BIG VALUE LAYOUT ===== */
/* BigValue component uses inline CSSProperties */
/* Customize via theme or use attribute selectors */

/* Value text styling */
/* Inline style properties: fontSize, fontWeight (500), lineHeight (1.2), color */

/* Title text styling */
/* Inline style properties: fontSize, lineHeight (1.2), color */

/* Background modes */
/* BigValueColorMode.Background: linear-gradient background */
/* BigValueColorMode.BackgroundSolid: solid color background */
/* BigValueColorMode.Value: transparent background, colored value */

/* ===== SPARKLINE ===== */
/* Sparkline chart in stat panel */
/* Position: absolute, right: 0, bottom: 0 */
```

---

## Bar Gauge Panel

```css
/* ===== BAR GAUGE ===== */
[data-testid="Bar gauge value"] {
  /* Bar gauge value display */
}

/* Bar gauge uses inline styles for dynamic sizing */
/* Structure: wrapper > title + bar container */

/* Title positioning based on namePlacement option */
/* Bar fill uses gradient or solid color based on displayMode */
```

---

## Gauge Panel

```css
/* ===== GAUGE ===== */
/* Gauge panel uses ECharts canvas rendering */
/* Limited CSS customization - most styling via panel options */

/* Gauge container */
.echarts-for-react {
  /* ECharts wrapper */
}
```

---

## Time Series Panel

```css
/* ===== TIME SERIES CONTAINER ===== */
/* Uses uPlot for rendering - canvas based */

.uplot {
  /* uPlot chart container */
}

/* ===== LEGEND ===== */
[class*="VizLegend"] {
  /* Legend container */
}

/* ===== ANNOTATIONS ===== */
[data-testid="annotation-marker"] {
  /* Annotation marker on graph */
}

[class*="annoMarker"] {
  /* Annotation marker styling */
}

[class*="annoRegion"] {
  /* Annotation region (range) styling */
}

[class*="annoBox"] {
  /* Annotation box container */
}

/* ===== EXEMPLARS ===== */
[data-testid="Exemplar marker"] {
  /* Prometheus exemplar marker */
}

[class*="markerWrapper"] {
  /* Exemplar marker wrapper */
}

[class*="marker"] {
  /* Individual exemplar marker */
}

[class*="marble"] {
  /* Exemplar circle indicator */
}

[class*="activeMarble"] {
  /* Active/hovered exemplar */
}

/* ===== THRESHOLD HANDLE ===== */
[class*="handle"] {
  /* Threshold drag handle */
}

[class*="handleText"] {
  /* Threshold value text */
}

/* ===== ZOOM TO DATA ===== */
[data-testid="time-series-zoom-to-data"] {
  /* Zoom to data button */
}
```

---

## Canvas Panel

```css
/* ===== CANVAS EDITOR ===== */
[class*="inlineEditorContainer"] {
  /* Inline element editor wrapper */
}

[class*="inlineEditorHeader"] {
  /* Editor header section */
}

[class*="inlineEditorContent"] {
  /* Editor content area */
}

[class*="inlineEditorClose"] {
  /* Close button */
}

/* ===== CANVAS LAYERS ===== */
[class*="layerName"] {
  /* Layer name in tree */
}

[class*="addLayerButton"] {
  /* Add layer button */
}

[class*="actionIcon"] {
  /* Layer action icons */
}

/* ===== CANVAS CONNECTIONS ===== */
[class*="connection"] {
  /* Connection SVG container */
}

[class*="vertex"] {
  /* Connection vertex point */
}

[class*="addVertex"] {
  /* Add vertex button */
}

/* ===== CANVAS CONSTRAINTS ===== */
[class*="topConstraint"],
[class*="bottomConstraint"],
[class*="leftConstraint"],
[class*="rightConstraint"] {
  /* Element constraint handles */
}

[class*="verticalCenterConstraint"],
[class*="horizontalCenterConstraint"] {
  /* Center constraint handles */
}

[class*="constraintHover"] {
  /* Constraint hover state */
}

/* ===== CANVAS SELECTION ===== */
[class*="selectElement"] {
  /* Element selection UI */
}

[class*="box"] {
  /* Selection box */
}

[class*="draggableWrapper"] {
  /* Draggable element wrapper */
}
```

---

## Text Panel

```css
/* ===== TEXT/MARKDOWN ===== */
.markdown-html {
  /* Rendered markdown content container */
  /* This is a stable class name */
}

[data-testid="TextPanel-converted-content"] {
  /* Converted text content */
}

/* ===== CODE EDITOR ===== */
.monaco-editor {
  /* Monaco code editor */
}

.monaco-editor .margin {
  /* Editor margin/gutter */
}

.monaco-editor-background {
  /* Editor background */
}

[class*="codeEditorContainer"] {
  /* Code editor container */
}
```

---

## Dashboard Controls

```css
/* ===== DASHBOARD CONTROLS BAR ===== */
[data-testid="Dashboard controls"] {
  /* Main controls container */
}

[class*="controls"] {
  /* Controls wrapper */
}

[class*="timeControls"] {
  /* Time picker controls */
}

[class*="timeControlsWrap"] {
  /* Time controls wrapper */
}

/* ===== TIME PICKER ===== */
[data-testid="TimePicker Open Button"] {
  /* Time picker open button */
}

[data-testid="TimePicker Overlay Content"] {
  /* Time picker dropdown overlay */
}

[data-testid="Time Range from field"] {
  /* From time input */
}

[data-testid="Time Range to field"] {
  /* To time input */
}

[data-testid="TimePicker submit button"] {
  /* Apply time range button */
}

/* ===== REFRESH PICKER ===== */
/* Refresh interval dropdown */

/* ===== VARIABLES ===== */
[data-testid*="submenuItem"] {
  /* Dashboard variable dropdown */
}

[class*="labelWrapper"] {
  /* Variable label wrapper */
}

[class*="labelSelectable"] {
  /* Selectable variable label */
}

/* ===== ADD PANEL BUTTON ===== */
[data-testid="CanvasGridAddActions add-panel"] {
  /* Add panel button */
}

.dashboard-canvas-add-button {
  /* Add panel/row button (appears on hover) */
}

/* ===== TAB LAYOUT ===== */
[class*="tabLayoutContainer"] {
  /* Tab layout wrapper */
}

[class*="tabsBar"] {
  /* Tabs bar */
}

[class*="tabsContainer"] {
  /* Tabs container */
}
```

---

## Data Test IDs

These are stable selectors that won't change with CSS hash updates:

```css
/* ===== PANELS ===== */
[data-testid="Panel header ${title}"] { /* Panel by title */ }
[data-testid="panel content"] { /* Panel content area */ }
[data-testid="header-container"] { /* Panel header */ }
[data-testid="Panel status error"] { /* Panel error status */ }
[data-testid="hover-header-container"] { /* Hover header widget */ }
[data-testid="Panel data error message"] { /* Data error message */ }

/* ===== TABLE ===== */
[data-testid="table header"] { /* Table header */ }
[data-testid="table-footer"] { /* Table footer */ }
[data-testid="table body"] { /* Table body */ }
[data-testid="tableng header filter"] { /* Table filter button */ }
[data-testid="tableng tooltip wrapper"] { /* Table cell tooltip */ }

/* ===== DASHBOARD ===== */
[data-testid="Dashboard controls"] { /* Dashboard controls */ }
[data-testid="CanvasGridAddActions add-panel"] { /* Add panel */ }
[data-testid="CanvasGridAddActions add-row"] { /* Add row */ }
[data-testid="CanvasGridAddActions add-tab"] { /* Add tab */ }

/* ===== TIME PICKER ===== */
[data-testid="TimePicker Open Button"] { /* Open time picker */ }
[data-testid="TimePicker submit button"] { /* Apply time range */ }
[data-testid="TimePicker copy button"] { /* Copy time range */ }
[data-testid="TimePicker paste button"] { /* Paste time range */ }

/* ===== VISUALIZATIONS ===== */
[data-testid="Bar gauge value"] { /* Bar gauge value */ }
[data-testid="Exemplar marker"] { /* Prometheus exemplar */ }
[data-testid="annotation-marker"] { /* Annotation marker */ }
[data-testid="time-series-zoom-to-data"] { /* Zoom to data */ }
```

---

## Example: Custom Dark Theme Override

```css
/* Inject this CSS globally to customize dashboard appearance */

/* Panel styling */
[class*="panel-container"] {
  background-color: #1a1a2e !important;
  border-color: #16213e !important;
}

[class*="panel-header"] {
  border-bottom: 1px solid #16213e !important;
}

/* Table styling */
.rdg {
  --rdg-background-color: #1a1a2e !important;
  --rdg-header-background-color: #16213e !important;
  --rdg-border-color: #0f3460 !important;
  --rdg-row-hover-background-color: #0f3460 !important;
}

/* Dashboard controls */
[data-testid="Dashboard controls"] {
  background-color: #16213e !important;
}
```

---

## Notes

1. **Emotion CSS**: Grafana uses `@emotion/css` which generates hashed class names. The `label:` property adds a suffix (e.g., `.css-abc123-panel-container`). Use `[class*="label-name"]` to match.

2. **Specificity**: You may need `!important` to override Emotion-generated styles.

3. **Theme Variables**: Grafana styles reference `theme.colors`, `theme.spacing`, etc. CSS custom properties like `--rdg-*` for tables are the most reliable way to theme.

4. **Canvas-based Panels**: Time series (uPlot), Gauge (ECharts), and other canvas-based visualizations have limited CSS customization.

5. **Stability**: `data-testid` attributes are more stable than class names for targeting elements.

---

# CSS Variables Reference

Grafana uses a combination of native CSS custom properties and a TypeScript-based theme system. This section documents all available CSS variables and theme properties.

---

## Native CSS Custom Properties

These are actual CSS variables that can be overridden using standard CSS.

### Table (React Data Grid) Variables

The TableNG component uses these CSS custom properties for theming:

```css
.rdg {
  /* ===== BACKGROUND COLORS ===== */
  --rdg-background-color: #181b1f;
  /* Main table background color */

  --rdg-header-background-color: #181b1f;
  /* Header row background color */

  --rdg-row-background-color: #181b1f;
  /* Data row background color (no transparency allowed - cells overlap) */

  --rdg-row-hover-background-color: #22252b;
  /* Row background on hover */

  /* ===== TEXT & BORDERS ===== */
  --rdg-color: rgb(204, 204, 220);
  /* Default text color */

  --rdg-border-color: rgba(204, 204, 220, 0.12);
  /* Cell and row border color */

  /* ===== SELECTION ===== */
  --rdg-selection-color: rgba(61, 113, 217, 0.15);
  /* Background color for selected cells */

  /* ===== FOOTER/SUMMARY ===== */
  --rdg-summary-border-color: rgba(204, 204, 220, 0.12);
  /* Border color for footer/summary rows */

  --rdg-summary-border-width: 1px;
  /* Border width for footer rows */
}
```

### Dashboard Layout Variables

Used for responsive grid layouts and drag operations:

```css
:root {
  /* ===== PANEL SEARCH LAYOUT ===== */
  --panels-per-row: 3;
  /* Number of panels per row in search/filter view */

  /* ===== AUTO-GRID DRAG VARIABLES ===== */
  --responsive-grid-dragged-item-top: 0;
  /* Top position of dragged panel */

  --responsive-grid-dragged-item-left: 0;
  /* Left position of dragged panel */

  --responsive-grid-dragged-item-width: 0;
  /* Width of dragged panel */

  --responsive-grid-dragged-item-height: 0;
  /* Height of dragged panel */

  /* ===== TREE/OUTLINE INDENTATION ===== */
  --depth: 0;
  /* Depth level for hierarchical tree views (e.g., dashboard outline) */
  /* Used as: margin-left: calc(var(--depth) * 24px) */
}
```

---

## Grafana Theme System (TypeScript)

Grafana uses a comprehensive TypeScript theme system. While these aren't native CSS variables, they define all colors, spacing, and styling throughout the application. Understanding them helps with custom theming.

### Color Palette

#### Base Colors (Dark Theme)

```typescript
// Background Colors
theme.colors.background.canvas    // #111217 - Dashboard/body background
theme.colors.background.primary   // #181b1f - Panel backgrounds
theme.colors.background.secondary // #22252b - Cards, elevated elements
theme.colors.background.elevated  // #22252b - Popovers, menus

// Text Colors
theme.colors.text.primary         // rgb(204, 204, 220) - Main text
theme.colors.text.secondary       // rgba(204, 204, 220, 0.65) - Muted text
theme.colors.text.disabled        // rgba(204, 204, 220, 0.6) - Disabled text
theme.colors.text.link            // #6e9fff - Link text
theme.colors.text.maxContrast     // #ffffff - Maximum contrast

// Border Colors
theme.colors.border.weak          // rgba(204, 204, 220, 0.12) - Subtle borders
theme.colors.border.medium        // rgba(204, 204, 220, 0.2) - Standard borders
theme.colors.border.strong        // rgba(204, 204, 220, 0.30) - Prominent borders
```

#### Base Colors (Light Theme)

```typescript
// Background Colors
theme.colors.background.canvas    // #f4f5f5 - Dashboard/body background
theme.colors.background.primary   // #ffffff - Panel backgrounds
theme.colors.background.secondary // #f4f5f5 - Cards, elevated elements
theme.colors.background.elevated  // #ffffff - Popovers, menus

// Text Colors
theme.colors.text.primary         // rgba(36, 41, 46, 1) - Main text
theme.colors.text.secondary       // rgba(36, 41, 46, 0.75) - Muted text
theme.colors.text.disabled        // rgba(36, 41, 46, 0.65) - Disabled text
theme.colors.text.link            // #1f62e0 - Link text
theme.colors.text.maxContrast     // #000000 - Maximum contrast

// Border Colors
theme.colors.border.weak          // rgba(36, 41, 46, 0.12) - Subtle borders
theme.colors.border.medium        // rgba(36, 41, 46, 0.3) - Standard borders
theme.colors.border.strong        // rgba(36, 41, 46, 0.4) - Prominent borders
```

#### Semantic Colors

```typescript
// Primary (Blue)
theme.colors.primary.main         // Dark: #3d71d9, Light: #3871dc
theme.colors.primary.text         // Dark: #6e9fff, Light: #1f62e0
theme.colors.primary.border       // Same as text
theme.colors.primary.shade        // Darker/lighter variant
theme.colors.primary.transparent  // 15% opacity variant
theme.colors.primary.contrastText // Text color on primary background

// Secondary
theme.colors.secondary.main       // Dark: rgba(204, 204, 220, 0.10)
theme.colors.secondary.shade      // rgba(204, 204, 220, 0.14)
theme.colors.secondary.transparent// rgba(204, 204, 220, 0.08)

// Error (Red)
theme.colors.error.main           // Dark: #d10e5c, Light: #e0226e
theme.colors.error.text           // Dark: #ff5286, Light: #cf0e5B

// Success (Green)
theme.colors.success.main         // Dark: #1a7f4b, Light: #1b855e
theme.colors.success.text         // Dark: #6ccf8e, Light: #0a764e

// Warning (Orange)
theme.colors.warning.main         // Dark: #ff9900, Light: #ff9900
theme.colors.warning.text         // Dark: #fbad37, Light: #b5510d

// Info (Blue) - Same as primary
theme.colors.info.main
theme.colors.info.text
```

#### Action Colors

```typescript
theme.colors.action.hover             // Dark: rgba(204, 204, 220, 0.16)
theme.colors.action.selected          // Dark: rgba(204, 204, 220, 0.12)
theme.colors.action.selectedBorder    // Orange accent for selected items
theme.colors.action.focus             // Dark: rgba(204, 204, 220, 0.16)
theme.colors.action.hoverOpacity      // 0.08
theme.colors.action.disabledBackground// Dark: rgba(204, 204, 220, 0.04)
theme.colors.action.disabledText      // Same as text.disabled
theme.colors.action.disabledOpacity   // 0.38
```

#### Gradients

```typescript
theme.colors.gradients.brandHorizontal
// Dark: linear-gradient(270deg, #F55F3E 0%, #FF8833 100%)
// Light: linear-gradient(90deg, #FF8833 0%, #F53E4C 100%)

theme.colors.gradients.brandVertical
// Dark: linear-gradient(0.01deg, #F55F3E 0.01%, #FF8833 99.99%)
// Light: linear-gradient(0.01deg, #F53E4C -31.2%, #FF8833 113.07%)
```

---

### Spacing System

Based on 8px grid:

```typescript
theme.spacing.gridSize  // 8 (base unit)

// Spacing tokens
theme.spacing.x0        // 0px
theme.spacing.x0_25     // 2px
theme.spacing.x0_5      // 4px
theme.spacing.x1        // 8px
theme.spacing.x1_5      // 12px
theme.spacing.x2        // 16px
theme.spacing.x2_5      // 20px
theme.spacing.x3        // 24px
theme.spacing.x4        // 32px
theme.spacing.x5        // 40px
theme.spacing.x6        // 48px
theme.spacing.x8        // 64px
theme.spacing.x10       // 80px

// Function usage
theme.spacing(1)        // "8px"
theme.spacing(2)        // "16px"
theme.spacing(1, 2)     // "8px 16px"
theme.spacing(1, 2, 3)  // "8px 16px 24px"
theme.spacing(1, 2, 3, 4) // "8px 16px 24px 32px"
```

---

### Typography

```typescript
// Font Families
theme.typography.fontFamily           // 'Inter', 'Helvetica', 'Arial', sans-serif
theme.typography.fontFamilyMonospace  // 'Roboto Mono', monospace

// Font Sizes
theme.typography.fontSize             // 14 (base)
theme.typography.size.base            // '14px'
theme.typography.size.xs              // '10px'
theme.typography.size.sm              // '12px'
theme.typography.size.md              // '14px'
theme.typography.size.lg              // '18px'

// Font Weights
theme.typography.fontWeightLight      // 300
theme.typography.fontWeightRegular    // 400
theme.typography.fontWeightMedium     // 500
theme.typography.fontWeightBold       // 500

// Typography Variants (each has fontSize, fontWeight, lineHeight, fontFamily)
theme.typography.h1    // 28px, 400, 32px line-height
theme.typography.h2    // 24px, 400, 28px line-height
theme.typography.h3    // 22px, 400, 24px line-height
theme.typography.h4    // 18px, 400, 22px line-height
theme.typography.h5    // 16px, 400, 22px line-height
theme.typography.h6    // 14px, 500, 22px line-height
theme.typography.body  // 14px, 400, 22px line-height
theme.typography.bodySmall // 12px, 400, 18px line-height
theme.typography.code  // 14px, 400, 16px line-height, monospace
```

---

### Shape & Border Radius

```typescript
theme.shape.radius.default  // '2px' - Standard border radius
theme.shape.radius.pill     // '9999px' - Fully rounded (pills, badges)
theme.shape.radius.circle   // '100%' - Circular elements
```

---

### Shadows

```typescript
// Dark Theme
theme.shadows.z1  // '0px 1px 2px rgba(1, 4, 9, 0.75)' - Subtle elevation
theme.shadows.z2  // '0px 4px 8px rgba(1, 4, 9, 0.75)' - Medium elevation
theme.shadows.z3  // '0px 8px 24px rgb(1, 4, 9)' - High elevation

// Light Theme
theme.shadows.z1  // '0px 1px 2px rgba(24, 26, 27, 0.2)'
theme.shadows.z2  // '0px 4px 8px rgba(24, 26, 27, 0.2)'
theme.shadows.z3  // '0px 13px 20px 1px rgba(24, 26, 27, 0.18)'
```

---

### Z-Index Hierarchy

```typescript
theme.zIndex.activePanel    // 999 - Active/focused panel
theme.zIndex.navbarFixed    // 1000 - Fixed navigation bar
theme.zIndex.sidemenu       // 1020 - Side menu
theme.zIndex.dropdown       // 1030 - Dropdowns
theme.zIndex.typeahead      // 1030 - Typeahead/autocomplete
theme.zIndex.tooltip        // 1040 - Tooltips
theme.zIndex.modalBackdrop  // 1050 - Modal overlay
theme.zIndex.modal          // 1060 - Modal content
theme.zIndex.portal         // 1061 - React portals
```

---

### Component Heights

```typescript
theme.components.height.sm  // 3 (24px with 8px grid)
theme.components.height.md  // 4 (32px with 8px grid)
theme.components.height.lg  // 6 (48px with 8px grid)
```

---

### Component-Specific Styling

```typescript
// Input Fields
theme.components.input.background   // canvas (dark) / primary (light)
theme.components.input.borderColor  // border.medium
theme.components.input.borderHover  // border.strong
theme.components.input.text         // text.primary

// Panels
theme.components.panel.padding      // 1 (8px)
theme.components.panel.headerHeight // 4 (32px)
theme.components.panel.background   // background.primary
theme.components.panel.borderColor  // border.weak
theme.components.panel.boxShadow    // 'none'

// Tooltips
theme.components.tooltip.background // background.elevated
theme.components.tooltip.text       // text.primary

// Dropdowns
theme.components.dropdown.background // background.elevated

// Dashboard
theme.components.dashboard.background // background.canvas
theme.components.dashboard.padding    // 1 (8px)

// Drawer
theme.components.drawer.padding      // 2 (16px)

// Table
theme.components.table.rowHoverBackground // action.hover
theme.components.table.rowSelected        // action.selected

// Sidemenu
theme.components.sidemenu.width     // 57px

// Text Highlight
theme.components.textHighlight.background // warning.main
theme.components.textHighlight.text       // warning.contrastText

// Overlay
theme.components.overlay.background
// Dark: rgba(63, 62, 62, 0.5)
// Light: rgba(208, 209, 211, 0.5)
```

---

### Transitions

```typescript
// Easing Functions
theme.transitions.easing.easeInOut  // 'cubic-bezier(0.4, 0, 0.2, 1)'
theme.transitions.easing.easeOut    // 'cubic-bezier(0.0, 0, 0.2, 1)'
theme.transitions.easing.easeIn     // 'cubic-bezier(0.4, 0, 1, 1)'
theme.transitions.easing.sharp      // 'cubic-bezier(0.4, 0, 0.6, 1)'

// Duration (milliseconds)
theme.transitions.duration.shortest       // 150
theme.transitions.duration.shorter        // 200
theme.transitions.duration.short          // 250
theme.transitions.duration.standard       // 300
theme.transitions.duration.complex        // 375
theme.transitions.duration.enteringScreen // 225
theme.transitions.duration.leavingScreen  // 195

// Create transition
theme.transitions.create('opacity')
// Returns: 'opacity 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms'

theme.transitions.create(['opacity', 'transform'], { duration: 200 })
// Returns: 'opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms, transform 200ms...'
```

---

### Breakpoints

```typescript
theme.breakpoints.values.xs   // 0
theme.breakpoints.values.sm   // 544
theme.breakpoints.values.md   // 769
theme.breakpoints.values.lg   // 992
theme.breakpoints.values.xl   // 1200
theme.breakpoints.values.xxl  // 1440

// Media query helpers
theme.breakpoints.up('md')    // '@media (min-width:769px)'
theme.breakpoints.down('lg')  // '@media (max-width:991.95px)'
```

---

### Raw Color Palette

These are the base colors used to build the theme:

```typescript
// Grayscale (Dark Theme)
palette.gray05   // #111217 - Darkest
palette.gray10   // #181b1f
palette.gray15   // #22252b
palette.gray25   // #2c3235

// Grayscale (Light Theme)
palette.gray80   // #d0d1d3
palette.gray90   // #f4f5f5
palette.gray100  // #f4f5f5
palette.white    // #ffffff
palette.black    // #000000

// Dark Theme Layer Colors
palette.darkLayer0  // #18181a
palette.darkLayer1  // #212124
palette.darkLayer2  // #2a2a2f
palette.darkBorder1 // #34343b
palette.darkBorder2 // #64646b
palette.lightBorder1// #e4e7e7

// Semantic Colors - Dark
palette.blueDarkMain    // #3d71d9
palette.blueDarkText    // #6e9fff
palette.redDarkMain     // #d10e5c
palette.redDarkText     // #ff5286
palette.greenDarkMain   // #1a7f4b
palette.greenDarkText   // #6ccf8e
palette.orangeDarkMain  // #ff9900
palette.orangeDarkText  // #fbad37

// Semantic Colors - Light
palette.blueLightMain   // #3871dc
palette.blueLightText   // #1f62e0
palette.redLightMain    // #e0226e
palette.redLightText    // #cf0e5B
palette.greenLightMain  // #1b855e
palette.greenLightText  // #0a764e
palette.orangeLightMain // #ff9900
palette.orangeLightText // #b5510d
```

---

## Example: Comprehensive Theme Override

```css
/* Global CSS injection for custom Grafana theme */

/* Override Table styling */
.rdg {
  --rdg-background-color: #1a1a2e !important;
  --rdg-header-background-color: #16213e !important;
  --rdg-border-color: #0f3460 !important;
  --rdg-color: #e8e8e8 !important;
  --rdg-row-background-color: #1a1a2e !important;
  --rdg-row-hover-background-color: #0f3460 !important;
  --rdg-selection-color: rgba(94, 53, 177, 0.3) !important;
}

/* Panel styling */
[class*="panel-container"] {
  background-color: #1a1a2e !important;
  border-color: #0f3460 !important;
  border-radius: 8px !important;
}

[class*="panel-header"] {
  border-bottom: 1px solid #0f3460 !important;
}

/* Dashboard background */
body {
  background-color: #0f0f1a !important;
}

/* Buttons */
button[class*="primary"] {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
}

/* Links */
a {
  color: #64b5f6 !important;
}

/* Scrollbars */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #1a1a2e;
}

::-webkit-scrollbar-thumb {
  background: #0f3460;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #1a4a7a;
}
```
