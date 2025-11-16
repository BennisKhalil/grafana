import { useSelector } from 'react-redux';

import { StoreState } from 'app/types';

import {
  FeatureFlag,
  selectAllFeatures,
  selectFeatureById,
  selectIsFeatureEnabled,
  selectEnabledFeatures,
  selectFeaturesByParent,
  selectFeaturesLoading,
  selectFeaturesInitialized,
  selectFeaturesError,
} from '../reducers/featureFlipping';

/**
 * Hook to check if a feature flag is enabled
 * @param featureId - The ID of the feature to check
 * @returns true if the feature is enabled, false otherwise
 */
export function useFeatureFlag(featureId: string): boolean {
  return useSelector((state: StoreState) => selectIsFeatureEnabled(state.featureFlags, featureId));
}

/**
 * Hook to get a specific feature by ID
 * @param featureId - The ID of the feature to retrieve
 * @returns The feature object or undefined if not found
 */
export function useFeature(featureId: string): FeatureFlag | undefined {
  return useSelector((state: StoreState) => selectFeatureById(state.featureFlags, featureId));
}

/**
 * Hook to get all feature flags
 * @returns Array of all feature flags
 */
export function useAllFeatures(): FeatureFlag[] {
  return useSelector((state: StoreState) => selectAllFeatures(state.featureFlags));
}

/**
 * Hook to get all enabled feature flags
 * @returns Array of enabled feature flags
 */
export function useEnabledFeatures(): FeatureFlag[] {
  return useSelector((state: StoreState) => selectEnabledFeatures(state.featureFlags));
}

/**
 * Hook to get features grouped by parent category
 * @returns Map of parent to array of features
 */
export function useFeaturesByParent(): Map<string | null, FeatureFlag[]> {
  return useSelector((state: StoreState) => selectFeaturesByParent(state.featureFlags));
}

/**
 * Hook to get feature flags loading state
 * @returns true if features are being loaded
 */
export function useFeaturesLoading(): boolean {
  return useSelector((state: StoreState) => selectFeaturesLoading(state.featureFlags));
}

/**
 * Hook to check if features have been initialized
 * @returns true if features have been initialized
 */
export function useFeaturesInitialized(): boolean {
  return useSelector((state: StoreState) => selectFeaturesInitialized(state.featureFlags));
}

/**
 * Hook to get feature flags error state
 * @returns Error message or null if no error
 */
export function useFeaturesError(): string | null {
  return useSelector((state: StoreState) => selectFeaturesError(state.featureFlags));
}

/**
 * Hook to get all feature flags state
 * @returns Object containing all feature flags state
 */
export function useFeaturesState() {
  const features = useAllFeatures();
  const loading = useFeaturesLoading();
  const initialized = useFeaturesInitialized();
  const error = useFeaturesError();

  return {
    features,
    loading,
    initialized,
    error,
  };
}
