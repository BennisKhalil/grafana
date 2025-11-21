import { ThunkAction } from 'redux-thunk';

import { StoreState } from 'app/types/store';

import {
  loadFeaturesStart,
  loadFeaturesSuccess,
  loadFeaturesFailure,
  FeatureFlag,
} from '../reducers/featureFlipping';
import { featureFlippingService } from '../services/featureFlipping/featureFlippingService';

/**
 * Thunk action to initialize and load feature flags from the feature flipping plugin
 */
export function initializeFeatureFlags(): ThunkAction<void, StoreState, unknown, any> {
  return async (dispatch) => {
    try {
      console.log('[initializeFeatureFlags] Starting...');
      dispatch(loadFeaturesStart());

      // Initialize the service (fetches plugin settings and features)
      await featureFlippingService.initialize();

      // Get all features from the service
      const features: FeatureFlag[] = featureFlippingService.getAllFeatures();

      console.log('[initializeFeatureFlags] Loaded features:', features);
      console.log('[initializeFeatureFlags] Total features count:', features.length);

      dispatch(loadFeaturesSuccess(features));
      console.log('[initializeFeatureFlags] Successfully dispatched features to Redux');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to load feature flags';
      console.error('[initializeFeatureFlags] Error:', error);
      dispatch(loadFeaturesFailure(errorMessage));
    }
  };
}

/**
 * Thunk action to refresh feature flags from the backend
 */
export function refreshFeatureFlags(): ThunkAction<void, StoreState, unknown, any> {
  return async (dispatch) => {
    try {
      dispatch(loadFeaturesStart());

      // Refresh features from backend
      await featureFlippingService.refresh();

      // Get all features from the service
      const features: FeatureFlag[] = featureFlippingService.getAllFeatures();

      dispatch(loadFeaturesSuccess(features));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to refresh feature flags';
      console.error('Error refreshing feature flags:', error);
      dispatch(loadFeaturesFailure(errorMessage));
    }
  };
}
