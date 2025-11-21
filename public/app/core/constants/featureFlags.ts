/**
 * Centralized Feature Flag Constants
 *
 * This file contains all feature flag identifiers used throughout the Grafana application.
 * These constants reference features managed by the Feature Flipping Manager plugin.
 *
 * Usage:
 * - In React components: useFeatureFlag(FEATURE_FLAG_CONSTANTS.FEATURE_NAME)
 * - In services/utils: isFeatureEnabled(FEATURE_FLAG_CONSTANTS.FEATURE_NAME)
 *
 * @see public/app/core/services/featureFlipping/USAGE.md
 */

export const FEATURE_FLAG_CONSTANTS = {
  /**
   * Controls visibility of the 3-dot panel menu when sharing dashboards externally.
   *
   * IMPORTANT: Panel menus are ALWAYS hidden in kiosk mode (?kiosk=1 or ?kiosk=true),
   * regardless of this feature flag setting. This feature only affects non-kiosk views.
   *
   * When enabled: Panel menus are visible in externally shared/public dashboards (not in kiosk mode)
   * When disabled: Panel menus are hidden in externally shared/public dashboards (default behavior)
   *
   * Priority:
   * 1. Kiosk mode → ALWAYS hide menus (highest priority)
   * 2. Public dashboard + this feature flag → Controls visibility
   * 3. Normal dashboard → Always show menus (unless kiosk)
   *
   * Affects:
   * - Public dashboards (accessed via public link)
   * - Externally shared dashboards
   * - Solo panel views with external access
   * - Does NOT affect kiosk mode (always hidden)
   *
   * Files affected:
   * - PublicDashboardPage.tsx (old architecture)
   * - layoutSerializers/utils.ts (scene serialization)
   */
  SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY: 'FEATURE_SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY',

  /**
   * Panel Menu Item Feature Flags
   * Control visibility of individual items in panel menu
   */
  PANEL_MENU_ITEM_VIEW: 'FEATURE_PANEL_MENU_ITEM_VIEW',
  PANEL_MENU_ITEM_EDIT: 'FEATURE_PANEL_MENU_ITEM_EDIT',
  PANEL_MENU_ITEM_SHARE: 'FEATURE_PANEL_MENU_ITEM_SHARE',
  PANEL_MENU_ITEM_EXPLORE: 'FEATURE_PANEL_MENU_ITEM_EXPLORE',
  PANEL_MENU_ITEM_INSPECT: 'FEATURE_PANEL_MENU_ITEM_INSPECT',
  PANEL_MENU_ITEM_MORE: 'FEATURE_PANEL_MENU_ITEM_MORE',
  PANEL_MENU_ITEM_REMOVE: 'FEATURE_PANEL_MENU_ITEM_REMOVE',

  /**
   * Enable keyboard shortcuts in kiosk mode
   *
   * When disabled: All keyboard shortcuts are blocked when kiosk mode is active
   * When enabled: Keyboard shortcuts work normally even in kiosk mode
   *
   * Use case: Disable shortcuts for public displays/kiosks to prevent accidental interactions
   */
  ENABLE_SHORTCUTS_IN_KIOSK: 'FEATURE_ENABLE_SHORTCUTS_IN_KIOSK',

  // Add more feature flags here as needed
  // Example:
  // NEW_DASHBOARD_UI: 'new-dashboard-ui',
  // ENHANCED_SEARCH: 'enhanced-search',
} as const;

/**
 * Type representing all possible feature flag identifiers
 */
export type FeatureFlagConstant = typeof FEATURE_FLAG_CONSTANTS[keyof typeof FEATURE_FLAG_CONSTANTS];

/**
 * Helper function to validate if a string is a known feature flag
 */
export function isKnownFeatureFlag(flag: string): flag is FeatureFlagConstant {
  return Object.values(FEATURE_FLAG_CONSTANTS).includes(flag as FeatureFlagConstant);
}

/**
 * Get all feature flag identifiers as an array
 */
export function getAllFeatureFlagConstants(): FeatureFlagConstant[] {
  return Object.values(FEATURE_FLAG_CONSTANTS);
}

/**
 * Export individual constants for convenience
 * This allows both:
 * - import { FEATURE_FLAG_CONSTANTS } from '...'
 * - import { SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY } from '...'
 */
export const {
  SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY,
  PANEL_MENU_ITEM_VIEW,
  PANEL_MENU_ITEM_EDIT,
  PANEL_MENU_ITEM_SHARE,
  PANEL_MENU_ITEM_EXPLORE,
  PANEL_MENU_ITEM_INSPECT,
  PANEL_MENU_ITEM_MORE,
  PANEL_MENU_ITEM_REMOVE,
  ENABLE_SHORTCUTS_IN_KIOSK,
} = FEATURE_FLAG_CONSTANTS;
