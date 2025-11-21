import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface FeatureFlag {
  id: string;
  feature: string;
  parent: string | null;
  enabled: boolean;
}

export interface FeatureFlagsState {
  byId: Record<string, FeatureFlag>;
  loading: boolean;
  initialized: boolean;
  error: string | null;
}

export const initialState: FeatureFlagsState = {
  byId: {},
  loading: false,
  initialized: false,
  error: null,
};

/**
 * Reducer and actions for managing feature flags from the feature flipping plugin.
 * Features are fetched after authentication and stored for use throughout the application.
 */
const featureFlagsSlice = createSlice({
  name: 'featureFlags',
  initialState,
  reducers: {
    loadFeaturesStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    loadFeaturesSuccess: (state, { payload }: PayloadAction<FeatureFlag[]>) => {
      state.loading = false;
      state.initialized = true;
      state.byId = payload.reduce<Record<string, FeatureFlag>>((acc, feature) => {
        acc[feature.feature] = feature;
        return acc;
      }, {});
    },
    loadFeaturesFailure: (state, { payload }: PayloadAction<string>) => {
      state.loading = false;
      state.initialized = true;
      state.error = payload;
    },
    updateFeature: (state, { payload }: PayloadAction<FeatureFlag>) => {
      state.byId[payload.id] = payload;
    },
    clearFeatures: (state) => {
      state.byId = {};
      state.loading = false;
      state.initialized = false;
      state.error = null;
    },
  },
});

export const { loadFeaturesStart, loadFeaturesSuccess, loadFeaturesFailure, updateFeature, clearFeatures } =
  featureFlagsSlice.actions;

export const featureFlagsReducer = featureFlagsSlice.reducer;

// Selectors

/**
 * Get all features as an array
 */
export const selectAllFeatures = (state: FeatureFlagsState): FeatureFlag[] => Object.values(state.byId);

/**
 * Get a specific feature by ID
 */
export const selectFeatureById = (state: FeatureFlagsState, featureId: string): FeatureFlag | undefined =>
  state.byId[featureId];

/**
 * Check if a feature is enabled
 */
export const selectIsFeatureEnabled = (state: FeatureFlagsState, featureId: string): boolean =>
  state.byId[featureId]?.enabled ?? false;

/**
 * Get all enabled features
 */
export const selectEnabledFeatures = (state: FeatureFlagsState): FeatureFlag[] =>
  Object.values(state.byId).filter((feature) => feature.enabled);

/**
 * Get features grouped by parent category
 */
export const selectFeaturesByParent = (state: FeatureFlagsState): Map<string | null, FeatureFlag[]> => {
  const grouped = new Map<string | null, FeatureFlag[]>();
  Object.values(state.byId).forEach((feature) => {
    const parent = feature.parent;
    if (!grouped.has(parent)) {
      grouped.set(parent, []);
    }
    grouped.get(parent)!.push(feature);
  });
  return grouped;
};

/**
 * Get loading state
 */
export const selectFeaturesLoading = (state: FeatureFlagsState): boolean => state.loading;

/**
 * Get initialized state
 */
export const selectFeaturesInitialized = (state: FeatureFlagsState): boolean => state.initialized;

/**
 * Get error state
 */
export const selectFeaturesError = (state: FeatureFlagsState): string | null => state.error;
