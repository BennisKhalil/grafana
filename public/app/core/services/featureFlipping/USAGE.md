# Feature Flipping Usage Guide

This guide explains how to use feature flags from the feature flipping plugin throughout the Grafana application.

## Overview

Feature flags are automatically fetched after user authentication and stored in Redux. They can be accessed in both React components (using hooks) and non-React code (using utility functions).

## Configuration

The feature flipping plugin backend URL must be configured via:
1. Grafana UI: Configuration → Plugins → Feature Flipping Manager → Configuration
2. Provisioning file: `provisioning/plugins/feature-flipping-app.yaml`
3. Environment variable: `FEATURE_BACKEND_URL`

## Usage in React Components

### Using Hooks

Import the hooks from `app/core/hooks/useFeatureFlags`:

```typescript
import { useFeatureFlag, useFeature, useAllFeatures } from 'app/core/hooks/useFeatureFlags';

// Example 1: Check if a feature is enabled
function MyComponent() {
  const isDarkModeEnabled = useFeatureFlag('dark-mode');

  return (
    <div>
      {isDarkModeEnabled && <DarkModeToggle />}
    </div>
  );
}

// Example 2: Get feature details
function FeatureInfo() {
  const feature = useFeature('new-dashboard');

  if (!feature) {
    return null;
  }

  return (
    <div>
      <h3>{feature.feature}</h3>
      <p>Category: {feature.parent}</p>
      <p>Status: {feature.enabled ? 'Enabled' : 'Disabled'}</p>
    </div>
  );
}

// Example 3: Conditional rendering based on multiple features
function AdvancedComponent() {
  const feature1 = useFeatureFlag('feature-1');
  const feature2 = useFeatureFlag('feature-2');

  if (feature1 && feature2) {
    return <AdvancedView />;
  }

  return <BasicView />;
}

// Example 4: Display all features
function FeatureList() {
  const features = useAllFeatures();

  return (
    <ul>
      {features.map(feature => (
        <li key={feature.id}>
          {feature.feature}: {feature.enabled ? '✓' : '✗'}
        </li>
      ))}
    </ul>
  );
}

// Example 5: Get enabled features only
function EnabledFeaturesList() {
  const enabledFeatures = useEnabledFeatures();

  return (
    <div>
      <h3>Active Features ({enabledFeatures.length})</h3>
      <ul>
        {enabledFeatures.map(feature => (
          <li key={feature.id}>{feature.feature}</li>
        ))}
      </ul>
    </div>
  );
}

// Example 6: Group features by category
function FeaturesByCategory() {
  const featuresByParent = useFeaturesByParent();

  return (
    <div>
      {Array.from(featuresByParent.entries()).map(([parent, features]) => (
        <div key={parent || 'uncategorized'}>
          <h4>{parent || 'Uncategorized'}</h4>
          <ul>
            {features.map(feature => (
              <li key={feature.id}>{feature.feature}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

// Example 7: Handle loading and error states
function FeatureAwareComponent() {
  const { features, loading, initialized, error } = useFeaturesState();

  if (!initialized || loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  return <FeaturesList features={features} />;
}
```

## Usage in Non-React Code

For non-React code (services, utilities, etc.), use the utility functions:

```typescript
import { isFeatureEnabled, getFeature, getAllFeatures } from 'app/core/utils/featureFlags';

// Example 1: Check feature in a service
class DashboardService {
  async loadDashboard(uid: string) {
    const data = await this.fetchDashboard(uid);

    // Apply feature-specific transformations
    if (isFeatureEnabled('enhanced-dashboard-loading')) {
      return this.enhancedTransform(data);
    }

    return this.standardTransform(data);
  }
}

// Example 2: Conditional logic in utility functions
export function formatData(data: any) {
  if (isFeatureEnabled('new-data-format')) {
    return newFormatter(data);
  }
  return legacyFormatter(data);
}

// Example 3: Get feature details
export function initializeFeature() {
  const feature = getFeature('advanced-analytics');

  if (feature && feature.enabled) {
    console.log(`Initializing ${feature.feature} (${feature.parent})`);
    // Initialize feature...
  }
}

// Example 4: Process all features
export function logEnabledFeatures() {
  const allFeatures = getAllFeatures();
  const enabled = allFeatures.filter(f => f.enabled);

  console.log('Enabled features:', enabled.map(f => f.feature).join(', '));
}
```

## Usage in Redux Actions

```typescript
import { ThunkAction } from 'redux-thunk';
import { isFeatureEnabled } from 'app/core/utils/featureFlags';
import { StoreState } from 'app/types';

export function loadData(): ThunkAction<void, StoreState, unknown, any> {
  return async (dispatch) => {
    // Check feature flag in thunk
    if (isFeatureEnabled('optimized-loading')) {
      await dispatch(loadDataOptimized());
    } else {
      await dispatch(loadDataStandard());
    }
  };
}
```

## Feature Flag Structure

Each feature flag has the following structure:

```typescript
interface FeatureFlag {
  id: string;           // Unique identifier (e.g., 'dark-mode')
  feature: string;      // Display name (e.g., 'Dark Mode Toggle')
  parent: string | null; // Category/group (e.g., 'UI Features')
  enabled: boolean;     // Current state
}
```

## Best Practices

1. **Use descriptive feature IDs**: Use kebab-case (e.g., 'new-dashboard-ui', 'enhanced-search')

2. **Handle missing features gracefully**: Always provide fallback behavior
   ```typescript
   const isEnabled = useFeatureFlag('new-feature') ?? false;
   ```

3. **Check initialization state**: Ensure features are loaded before using them
   ```typescript
   const initialized = useFeaturesInitialized();
   if (!initialized) return null;
   ```

4. **Use hooks in components, utilities elsewhere**:
   - React components: Use `useFeatureFlag()` and other hooks
   - Services/utilities: Use `isFeatureEnabled()` and other utility functions

5. **Group related features**: Use the `parent` field to organize features by category

6. **Handle errors**: Check for errors when features fail to load
   ```typescript
   const error = useFeaturesError();
   if (error) {
     console.error('Failed to load features:', error);
   }
   ```

## Refreshing Features

To refresh features from the backend (e.g., after configuration changes):

```typescript
import { useDispatch } from 'react-redux';
import { refreshFeatureFlags } from 'app/core/actions/featureFlipping';

function RefreshButton() {
  const dispatch = useDispatch();

  const handleRefresh = () => {
    dispatch(refreshFeatureFlags());
  };

  return <button onClick={handleRefresh}>Refresh Features</button>;
}
```

## Troubleshooting

### Features not loading
1. Check that the plugin backend URL is configured correctly
2. Verify the backend API is accessible
3. Check browser console for errors
4. Ensure user is authenticated (features only load after authentication)

### Features undefined
1. Wait for initialization: `useFeaturesInitialized()`
2. Check for errors: `useFeaturesError()`
3. Verify the feature ID exists in the backend

### State not updating
1. Ensure Redux store is properly configured
2. Check that the feature flags reducer is registered
3. Verify actions are being dispatched correctly

## Example Backend Response

The backend should return features in this format:

```json
{
  "data": [
    {
      "id": "dark-mode",
      "feature": "Dark Mode Toggle",
      "parent": "UI Features",
      "enabled": true
    },
    {
      "id": "new-dashboard",
      "feature": "New Dashboard UI",
      "parent": "Dashboard Features",
      "enabled": false
    }
  ],
  "total": 2
}
```
