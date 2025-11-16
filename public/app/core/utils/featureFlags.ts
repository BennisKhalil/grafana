import { getState } from 'app/store/store';

import { FeatureFlag, selectIsFeatureEnabled, selectFeatureById, selectAllFeatures } from '../reducers/featureFlipping';

/**
 * Check if a feature flag is enabled (non-React utility)
 * @param featureId - The ID of the feature to check
 * @returns true if the feature is enabled, false otherwise
 */
export function isFeatureEnabled(featureId: string): boolean {
  const state = getState();
  return selectIsFeatureEnabled(state.featureFlags, featureId);
}

/**
 * Get a specific feature by ID (non-React utility)
 * @param featureId - The ID of the feature to retrieve
 * @returns The feature object or undefined if not found
 */
export function getFeature(featureId: string): FeatureFlag | undefined {
  const state = getState();
  return selectFeatureById(state.featureFlags, featureId);
}

/**
 * Get all feature flags (non-React utility)
 * @returns Array of all feature flags
 */
export function getAllFeatures(): FeatureFlag[] {
  const state = getState();
  return selectAllFeatures(state.featureFlags);
}
