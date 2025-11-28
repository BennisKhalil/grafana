/**
 * Dashboard Theme Injector
 *
 * Reads theme colors from URL parameters and injects custom CSS to style the dashboard.
 * This allows users to customize dashboard appearance via URL parameters.
 *
 * URL Parameters:
 * - theme_primary: Primary/canvas background color (e.g., #0f0f1a or 0f0f1a)
 * - theme_secondary: Secondary/elevated background color (e.g., #1a1a2e or 1a1a2e)
 * - theme_text: Primary text color (e.g., #e8e8f0 or e8e8f0)
 * - theme_text_secondary: Secondary/muted text color (e.g., #8888a0 or 8888a0)
 *
 * Example URL:
 * /d/dashboard-uid?theme_primary=0f0f1a&theme_secondary=1a1a2e&theme_text=e8e8f0&theme_text_secondary=8888a0
 *
 * Feature Flag: ENABLE_URL_THEME_INJECTION
 */

import { useEffect, useCallback } from 'react';

import { ENABLE_URL_THEME_INJECTION } from '../../public/app/core/constants/featureFlags';
import { isFeatureEnabled } from '../../public/app/core/utils/featureFlags';

// Style element ID for the injected theme
const THEME_STYLE_ID = 'grafana-custom-url-theme';

// URL parameter names
const URL_PARAMS = {
  PRIMARY: 'theme_primary',
  SECONDARY: 'theme_secondary',
  TEXT_PRIMARY: 'theme_text',
  TEXT_SECONDARY: 'theme_text_secondary',
} as const;

export interface ThemeColors {
  primary: string;
  secondary: string;
  textPrimary: string;
  textSecondary: string;
}

/**
 * Parses a color value from URL parameter
 * Accepts both with and without # prefix
 */
function parseColor(value: string | null): string | null {
  if (!value) {
    return null;
  }

  // Remove any whitespace
  const cleaned = value.trim();

  // If it already starts with #, validate and return
  if (cleaned.startsWith('#')) {
    return isValidHexColor(cleaned) ? cleaned : null;
  }

  // Add # prefix and validate
  const withHash = `#${cleaned}`;
  return isValidHexColor(withHash) ? withHash : null;
}

/**
 * Validates a hex color string
 */
function isValidHexColor(color: string): boolean {
  return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color);
}

/**
 * Extracts theme colors from URL parameters
 */
export function getThemeColorsFromURL(): ThemeColors | null {
  const urlParams = new URLSearchParams(window.location.search);

  const primary = parseColor(urlParams.get(URL_PARAMS.PRIMARY));
  const secondary = parseColor(urlParams.get(URL_PARAMS.SECONDARY));
  const textPrimary = parseColor(urlParams.get(URL_PARAMS.TEXT_PRIMARY));
  const textSecondary = parseColor(urlParams.get(URL_PARAMS.TEXT_SECONDARY));

  // All 4 colors must be provided
  if (!primary || !secondary || !textPrimary || !textSecondary) {
    return null;
  }

  return {
    primary,
    secondary,
    textPrimary,
    textSecondary,
  };
}

/**
 * Generates the CSS string with the provided theme colors
 */
export function generateThemeCSS(colors: ThemeColors): string {
  return `
/* Grafana Custom URL Theme - Auto-generated */
/* Colors: primary=${colors.primary}, secondary=${colors.secondary}, text=${colors.textPrimary}, textSecondary=${colors.textSecondary} */

:root {
  /* Base Colors from URL */
  --theme-primary: ${colors.primary};
  --theme-secondary: ${colors.secondary};
  --theme-text-primary: ${colors.textPrimary};
  --theme-text-secondary: ${colors.textSecondary};

  /* Derived Colors */
  --theme-bg-canvas: var(--theme-primary);
  --theme-bg-elevated: var(--theme-secondary);
  --theme-bg-hover: color-mix(in srgb, var(--theme-secondary) 85%, var(--theme-text-primary) 15%);
  --theme-bg-active: color-mix(in srgb, var(--theme-secondary) 75%, var(--theme-text-primary) 25%);

  --theme-border-weak: color-mix(in srgb, var(--theme-primary) 70%, var(--theme-text-secondary) 30%);
  --theme-border-medium: color-mix(in srgb, var(--theme-primary) 55%, var(--theme-text-secondary) 45%);
  --theme-border-strong: color-mix(in srgb, var(--theme-primary) 40%, var(--theme-text-secondary) 60%);

  --theme-text-disabled: color-mix(in srgb, var(--theme-text-secondary) 60%, transparent 40%);
  --theme-text-link: color-mix(in srgb, var(--theme-text-primary) 70%, #6699ff 30%);

  --theme-accent: #6366f1;
  --theme-accent-hover: color-mix(in srgb, var(--theme-accent) 80%, black 20%);
  --theme-accent-light: color-mix(in srgb, var(--theme-accent) 20%, transparent 80%);

  --theme-success: #22c55e;
  --theme-warning: #f59e0b;
  --theme-error: #ef4444;
  --theme-info: #3b82f6;

  --theme-shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.4);
  --theme-shadow-md: 0 4px 8px rgba(0, 0, 0, 0.4);
  --theme-shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.5);

  --theme-radius: 4px;
  --theme-radius-lg: 8px;
}

/* ===== DASHBOARD SCOPE - Only affects dashboard views ===== */

/* Dashboard container and background */
.react-grid-layout,
[class*="dashboard"],
.dashboard-container,
[class*="DashboardPage"],
[class*="DashboardScene"] {
  background-color: var(--theme-bg-canvas) !important;
}

/* Dashboard controls bar */
[data-testid="Dashboard controls"],
[class*="controls"],
[class*="SubMenu"] {
  background-color: var(--theme-bg-canvas) !important;
  border-bottom: 1px solid var(--theme-border-weak) !important;
}

/* Grid items */
.react-grid-item {
  background-color: transparent !important;
}

/* Add panel/row buttons */
.dashboard-canvas-add-button,
[data-testid*="add-panel"],
[data-testid*="add-row"] {
  background-color: var(--theme-bg-hover) !important;
  border: 1px dashed var(--theme-border-medium) !important;
  color: var(--theme-text-secondary) !important;
}

.dashboard-canvas-add-button:hover {
  background-color: var(--theme-bg-active) !important;
  border-color: var(--theme-accent) !important;
  color: var(--theme-text-primary) !important;
}

/* ===== PANELS ===== */

[class*="panel-container"] {
  background-color: var(--theme-bg-elevated) !important;
  border: 1px solid var(--theme-border-weak) !important;
  border-radius: var(--theme-radius-lg) !important;
  box-shadow: var(--theme-shadow-sm) !important;
}

[class*="panel-transparent"] {
  background-color: transparent !important;
  border-color: transparent !important;
  box-shadow: none !important;
}

[class*="panel-transparent"]:hover {
  border-color: var(--theme-border-weak) !important;
}

[class*="panel-header"],
[data-testid="header-container"] {
  background-color: transparent !important;
  border-bottom: 1px solid var(--theme-border-weak) !important;
}

[class*="panel-title"],
[class*="panel-title"] h2 {
  color: var(--theme-text-primary) !important;
}

[class*="panel-content"],
[data-testid="panel content"] {
  background-color: transparent !important;
  color: var(--theme-text-primary) !important;
}

[class*="panel-menu"] {
  color: var(--theme-text-secondary) !important;
}

[class*="panel-menu"]:hover {
  color: var(--theme-text-primary) !important;
  background-color: var(--theme-bg-hover) !important;
}

[class*="panel-loading"] {
  background-color: var(--theme-accent) !important;
}

.dashboard-selected-element {
  outline: 2px solid var(--theme-accent) !important;
  outline-offset: -2px;
}

/* ===== TABLES ===== */

.rdg {
  --rdg-background-color: var(--theme-bg-elevated) !important;
  --rdg-header-background-color: var(--theme-bg-elevated) !important;
  --rdg-row-background-color: var(--theme-bg-elevated) !important;
  --rdg-row-hover-background-color: var(--theme-bg-hover) !important;
  --rdg-border-color: var(--theme-border-weak) !important;
  --rdg-color: var(--theme-text-primary) !important;
  --rdg-selection-color: var(--theme-accent-light) !important;
  --rdg-summary-border-color: var(--theme-border-medium) !important;
}

.rdg-header-row {
  background-color: var(--theme-bg-elevated) !important;
  border-bottom: 1px solid var(--theme-border-medium) !important;
}

.rdg-header-row .rdg-cell {
  color: var(--theme-text-secondary) !important;
  font-weight: 500 !important;
}

.rdg-row {
  background-color: var(--theme-bg-elevated) !important;
}

.rdg-row:hover {
  background-color: var(--theme-bg-hover) !important;
}

.rdg-cell {
  color: var(--theme-text-primary) !important;
  border-color: var(--theme-border-weak) !important;
}

.rdg-cell-frozen {
  background-color: var(--theme-bg-elevated) !important;
}

.rdg-summary-row {
  background-color: var(--theme-bg-hover) !important;
  border-top: 1px solid var(--theme-border-medium) !important;
}

[class*="pagination"] {
  background-color: var(--theme-bg-elevated) !important;
  border-top: 1px solid var(--theme-border-weak) !important;
  color: var(--theme-text-secondary) !important;
}

/* ===== FORMS & INPUTS (within dashboard) ===== */

.react-grid-layout input,
.react-grid-layout textarea,
.react-grid-layout select,
[class*="dashboard"] input,
[class*="dashboard"] textarea,
[class*="dashboard"] select {
  background-color: var(--theme-primary) !important;
  border: 1px solid var(--theme-border-medium) !important;
  border-radius: var(--theme-radius) !important;
  color: var(--theme-text-primary) !important;
}

.react-grid-layout input:focus,
.react-grid-layout textarea:focus,
.react-grid-layout select:focus,
[class*="dashboard"] input:focus,
[class*="dashboard"] textarea:focus,
[class*="dashboard"] select:focus {
  border-color: var(--theme-accent) !important;
  outline: none !important;
  box-shadow: 0 0 0 2px var(--theme-accent-light) !important;
}

.react-grid-layout input::placeholder,
[class*="dashboard"] input::placeholder {
  color: var(--theme-text-disabled) !important;
}

/* ===== BUTTONS (within dashboard) ===== */

.react-grid-layout button[class*="primary"],
[class*="dashboard"] button[class*="primary"] {
  background-color: var(--theme-accent) !important;
  border-color: var(--theme-accent) !important;
  color: white !important;
}

.react-grid-layout button[class*="primary"]:hover,
[class*="dashboard"] button[class*="primary"]:hover {
  background-color: var(--theme-accent-hover) !important;
}

.react-grid-layout button[class*="secondary"],
[class*="dashboard"] button[class*="secondary"] {
  background-color: var(--theme-bg-hover) !important;
  border: 1px solid var(--theme-border-medium) !important;
  color: var(--theme-text-primary) !important;
}

.react-grid-layout button[class*="secondary"]:hover,
[class*="dashboard"] button[class*="secondary"]:hover {
  background-color: var(--theme-bg-active) !important;
}

/* ===== DROPDOWNS & MENUS ===== */

[class*="dropdown"],
[class*="menu"]:not([class*="sidemenu"]),
[class*="Menu"]:not([class*="SideMenu"]) {
  background-color: var(--theme-bg-elevated) !important;
  border: 1px solid var(--theme-border-medium) !important;
  border-radius: var(--theme-radius) !important;
  box-shadow: var(--theme-shadow-lg) !important;
}

[class*="menu-item"],
[class*="MenuItem"] {
  color: var(--theme-text-primary) !important;
}

[class*="menu-item"]:hover,
[class*="MenuItem"]:hover {
  background-color: var(--theme-bg-hover) !important;
}

/* ===== TOOLTIPS ===== */

[class*="tooltip"],
[class*="Tooltip"] {
  background-color: var(--theme-bg-elevated) !important;
  border: 1px solid var(--theme-border-medium) !important;
  color: var(--theme-text-primary) !important;
  box-shadow: var(--theme-shadow-md) !important;
}

/* ===== TIME PICKER ===== */

[data-testid*="TimePicker"],
[class*="time-picker"],
[class*="TimePicker"] {
  background-color: var(--theme-bg-elevated) !important;
  border-color: var(--theme-border-medium) !important;
  color: var(--theme-text-primary) !important;
}

.react-calendar {
  background-color: var(--theme-bg-elevated) !important;
  border-color: var(--theme-border-medium) !important;
  color: var(--theme-text-primary) !important;
}

.react-calendar__tile {
  color: var(--theme-text-primary) !important;
}

.react-calendar__tile:hover {
  background-color: var(--theme-bg-hover) !important;
}

.react-calendar__tile--active,
.react-calendar__tile--rangeStart,
.react-calendar__tile--rangeEnd {
  background-color: var(--theme-accent) !important;
  color: white !important;
}

/* ===== VARIABLES ===== */

[class*="variable"],
[class*="submenu"],
[data-testid*="submenuItem"] {
  background-color: var(--theme-primary) !important;
  border-color: var(--theme-border-medium) !important;
  color: var(--theme-text-primary) !important;
}

/* ===== VISUALIZATIONS ===== */

[class*="VizLegend"],
[class*="legend"] {
  color: var(--theme-text-secondary) !important;
}

[class*="VizLegend"] [class*="label"] {
  color: var(--theme-text-primary) !important;
}

[class*="no-data"],
[class*="NoData"] {
  color: var(--theme-text-secondary) !important;
}

/* ===== MARKDOWN/TEXT ===== */

.markdown-html {
  color: var(--theme-text-primary) !important;
}

.markdown-html h1,
.markdown-html h2,
.markdown-html h3,
.markdown-html h4,
.markdown-html h5,
.markdown-html h6 {
  color: var(--theme-text-primary) !important;
}

.markdown-html code {
  background-color: var(--theme-primary) !important;
  color: var(--theme-accent) !important;
}

.markdown-html pre {
  background-color: var(--theme-primary) !important;
  border: 1px solid var(--theme-border-weak) !important;
}

/* ===== ALERTS ===== */

[class*="alert"][class*="success"] {
  background-color: color-mix(in srgb, var(--theme-success) 15%, var(--theme-bg-elevated) 85%) !important;
  border-color: var(--theme-success) !important;
}

[class*="alert"][class*="warning"] {
  background-color: color-mix(in srgb, var(--theme-warning) 15%, var(--theme-bg-elevated) 85%) !important;
  border-color: var(--theme-warning) !important;
}

[class*="alert"][class*="error"] {
  background-color: color-mix(in srgb, var(--theme-error) 15%, var(--theme-bg-elevated) 85%) !important;
  border-color: var(--theme-error) !important;
}

[class*="alert"][class*="info"] {
  background-color: color-mix(in srgb, var(--theme-info) 15%, var(--theme-bg-elevated) 85%) !important;
  border-color: var(--theme-info) !important;
}

/* ===== SCROLLBARS (within dashboard) ===== */

.react-grid-layout ::-webkit-scrollbar,
[class*="dashboard"] ::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

.react-grid-layout ::-webkit-scrollbar-track,
[class*="dashboard"] ::-webkit-scrollbar-track {
  background: var(--theme-primary);
  border-radius: 4px;
}

.react-grid-layout ::-webkit-scrollbar-thumb,
[class*="dashboard"] ::-webkit-scrollbar-thumb {
  background: var(--theme-border-strong);
  border-radius: 4px;
}

.react-grid-layout ::-webkit-scrollbar-thumb:hover,
[class*="dashboard"] ::-webkit-scrollbar-thumb:hover {
  background: var(--theme-text-secondary);
}

/* ===== LINKS ===== */

.react-grid-layout a,
[class*="dashboard"] a,
[class*="panel"] a {
  color: var(--theme-text-link) !important;
}

.react-grid-layout a:hover,
[class*="dashboard"] a:hover,
[class*="panel"] a:hover {
  color: var(--theme-accent) !important;
}

/* ===== SELECTION ===== */

.react-grid-layout ::selection,
[class*="dashboard"] ::selection {
  background-color: var(--theme-accent-light) !important;
  color: var(--theme-text-primary) !important;
}
`;
}

/**
 * Injects the theme CSS into the document
 */
export function injectThemeCSS(colors: ThemeColors): void {
  // Remove existing theme if present
  removeThemeCSS();

  // Create new style element
  const styleElement = document.createElement('style');
  styleElement.id = THEME_STYLE_ID;
  styleElement.textContent = generateThemeCSS(colors);

  // Append to head
  document.head.appendChild(styleElement);

  console.log('[DashboardThemeInjector] Theme injected with colors:', colors);
}

/**
 * Removes the injected theme CSS
 */
export function removeThemeCSS(): void {
  const existingStyle = document.getElementById(THEME_STYLE_ID);
  if (existingStyle) {
    existingStyle.remove();
    console.log('[DashboardThemeInjector] Theme removed');
  }
}

/**
 * Checks if URL theme injection is enabled and theme params are present
 */
export function shouldInjectTheme(): boolean {
  try {
    if (!isFeatureEnabled(ENABLE_URL_THEME_INJECTION)) {
      return false;
    }
    return getThemeColorsFromURL() !== null;
  } catch {
    return false;
  }
}

/**
 * Main function to initialize theme injection
 * Call this on dashboard load
 */
export function initializeURLTheme(): void {
  if (!shouldInjectTheme()) {
    return;
  }

  const colors = getThemeColorsFromURL();
  if (colors) {
    injectThemeCSS(colors);
  }
}

/**
 * Cleanup function to remove theme
 * Call this on dashboard unmount
 */
export function cleanupURLTheme(): void {
  removeThemeCSS();
}

/**
 * React hook for URL theme injection
 * Use this in dashboard components
 */
export function useURLThemeInjection(): void {
  const injectTheme = useCallback(() => {
    if (!shouldInjectTheme()) {
      return;
    }

    const colors = getThemeColorsFromURL();
    if (colors) {
      injectThemeCSS(colors);
    }
  }, []);

  useEffect(() => {
    injectTheme();

    // Listen for URL changes (for SPAs)
    const handlePopState = () => {
      if (shouldInjectTheme()) {
        const colors = getThemeColorsFromURL();
        if (colors) {
          injectThemeCSS(colors);
        }
      } else {
        removeThemeCSS();
      }
    };

    window.addEventListener('popstate', handlePopState);

    // Cleanup on unmount
    return () => {
      window.removeEventListener('popstate', handlePopState);
      removeThemeCSS();
    };
  }, [injectTheme]);
}

/**
 * React component that handles theme injection
 * Add this component to the dashboard tree
 */
export function DashboardThemeInjector(): null {
  useURLThemeInjection();
  return null;
}

export default DashboardThemeInjector;
