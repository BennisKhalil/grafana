import React from 'react';

import { useFeatureFlag, useAllFeatures, useFeaturesState } from 'app/core/hooks/useFeatureFlags';
import { isFeatureEnabled } from 'app/core/utils/featureFlags';

/**
 * Example 1: Simple conditional rendering based on a feature flag
 */
export function SimpleFeatureExample() {
  const isNewUIEnabled = useFeatureFlag('new-ui-design');

  return (
    <div>
      {isNewUIEnabled ? (
        <div>New UI Design is enabled!</div>
      ) : (
        <div>Using legacy UI</div>
      )}
    </div>
  );
}

/**
 * Example 2: Display all features with their states
 */
export function FeaturesList() {
  const features = useAllFeatures();

  return (
    <div>
      <h3>Feature Flags</h3>
      <ul>
        {features.map((feature) => (
          <li key={feature.id}>
            <strong>{feature.feature}</strong>
            {feature.parent && <span> ({feature.parent})</span>}
            : {feature.enabled ? '✓ Enabled' : '✗ Disabled'}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Example 3: Handle loading and error states
 */
export function FeatureAwareComponent() {
  const { features, loading, initialized, error } = useFeaturesState();

  if (!initialized || loading) {
    return <div>Loading features...</div>;
  }

  if (error) {
    return <div>Error loading features: {error}</div>;
  }

  return (
    <div>
      <h3>Loaded {features.length} features</h3>
      {features.filter(f => f.enabled).map((feature) => (
        <div key={feature.id}>{feature.feature}</div>
      ))}
    </div>
  );
}

/**
 * Example 4: Using feature flags in services or utilities
 */
export class DashboardService {
  loadDashboard(uid: string) {
    // Use feature flag in non-React code
    if (isFeatureEnabled('enhanced-dashboard')) {
      return this.loadEnhancedDashboard(uid);
    }
    return this.loadStandardDashboard(uid);
  }

  private loadEnhancedDashboard(uid: string) {
    console.log('Loading enhanced dashboard', uid);
    // Enhanced loading logic
  }

  private loadStandardDashboard(uid: string) {
    console.log('Loading standard dashboard', uid);
    // Standard loading logic
  }
}

/**
 * Example 5: Multiple feature checks
 */
export function AdvancedFeatureComponent() {
  const hasAdvancedAnalytics = useFeatureFlag('advanced-analytics');
  const hasRealTimeUpdates = useFeatureFlag('real-time-updates');
  const hasExportFeature = useFeatureFlag('export-feature');

  return (
    <div>
      <h3>Available Features</h3>
      {hasAdvancedAnalytics && <button>View Analytics</button>}
      {hasRealTimeUpdates && <button>Enable Real-time</button>}
      {hasExportFeature && <button>Export Data</button>}

      {!hasAdvancedAnalytics && !hasRealTimeUpdates && !hasExportFeature && (
        <p>No advanced features available</p>
      )}
    </div>
  );
}
