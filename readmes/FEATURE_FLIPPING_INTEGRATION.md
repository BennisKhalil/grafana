# Feature Flipping Plugin Integration - Summary

## Overview

Successfully integrated the Feature Flipping Manager plugin with Grafana's frontend. After user authentication, features are automatically fetched from the plugin backend and stored in Redux for use throughout the application.

## What Was Changed

### 1. Files Created

#### Service Layer
- **`public/app/core/services/featureFlipping/featureFlippingService.ts`**
  - Main service to fetch and manage features
  - Handles plugin settings retrieval
  - Fetches features from configured backend
  - Provides in-memory caching

#### Redux State Management
- **`public/app/core/reducers/featureFlipping.ts`**
  - Redux slice for feature flags state
  - Actions: `loadFeaturesStart`, `loadFeaturesSuccess`, `loadFeaturesFailure`, `updateFeature`, `clearFeatures`
  - Selectors for accessing features in various ways
  - State: `{ byId, loading, initialized, error }`

- **`public/app/core/actions/featureFlipping.ts`**
  - Thunk actions for async operations
  - `initializeFeatureFlags()` - Initializes features after auth
  - `refreshFeatureFlags()` - Manually refreshes features

#### React Hooks
- **`public/app/core/hooks/useFeatureFlags.ts`**
  - `useFeatureFlag(id)` - Check if feature is enabled
  - `useFeature(id)` - Get feature details
  - `useAllFeatures()` - Get all features
  - `useEnabledFeatures()` - Get only enabled features
  - `useFeaturesByParent()` - Get features grouped by category
  - `useFeaturesState()` - Get complete state (features, loading, error)

#### Utility Functions (Non-React)
- **`public/app/core/utils/featureFlags.ts`**
  - `isFeatureEnabled(id)` - Check if feature is enabled
  - `getFeature(id)` - Get feature details
  - `getAllFeatures()` - Get all features

#### Documentation
- **`public/app/core/services/featureFlipping/README.md`** - Architecture and technical overview
- **`public/app/core/services/featureFlipping/USAGE.md`** - Comprehensive usage guide
- **`public/app/core/services/featureFlipping/ExampleUsage.tsx`** - Example components

### 2. Files Modified

#### `public/app/core/reducers/index.ts`
```typescript
// Added feature flags reducer to core reducers
import { featureFlagsReducer as featureFlags } from './featureFlipping';

export default {
  navBarTree,
  navIndex,
  appNotifications,
  featureFlags,  // NEW
};
```

#### `public/app/app.ts`
```typescript
// Added imports
import { initializeFeatureFlags } from './core/actions/featureFlipping';
import { dispatch } from './store/store';

// Added initialization after store configuration (line ~208)
if (contextSrv.user.isSignedIn) {
  dispatch(initializeFeatureFlags());
}
```

## How It Works

### Initialization Flow

1. **User Authentication** - User logs into Grafana
2. **Store Configuration** - Redux store is configured with feature flags reducer
3. **Feature Initialization** - `initializeFeatureFlags()` thunk is dispatched
4. **Plugin Settings Fetch** - GET `/api/plugins/feature-flipping-app/settings` to get backend URL
5. **Features Fetch** - GET `{backendUrl}/features` to get all features
6. **Redux Update** - Features stored in Redux state
7. **Ready for Use** - Features accessible via hooks/utils throughout the app

### Data Flow

```
Plugin Backend (configured via settings)
           ↓
    GET /api/features
           ↓
  FeatureFlippingService
           ↓
   Redux Store (featureFlags)
           ↓
    ┌──────┴──────┐
    ↓             ↓
React Hooks   Utility Functions
(Components)  (Services/Utils)
```

## Usage Examples

### Example 1: Simple Feature Check in Component

```typescript
import { useFeatureFlag } from 'app/core/hooks/useFeatureFlags';

function DashboardView() {
  const useNewDashboard = useFeatureFlag('new-dashboard-ui');

  return useNewDashboard ? <NewDashboard /> : <LegacyDashboard />;
}
```

### Example 2: Feature Check in Service

```typescript
import { isFeatureEnabled } from 'app/core/utils/featureFlags';

class DataService {
  fetchData() {
    if (isFeatureEnabled('optimized-fetch')) {
      return this.optimizedFetch();
    }
    return this.standardFetch();
  }
}
```

### Example 3: Multiple Features

```typescript
import { useAllFeatures, useFeaturesState } from 'app/core/hooks/useFeatureFlags';

function FeaturePanel() {
  const { features, loading, error } = useFeaturesState();

  if (loading) return <Spinner />;
  if (error) return <Alert severity="error">{error}</Alert>;

  const enabled = features.filter(f => f.enabled);

  return (
    <div>
      <h3>{enabled.length} Features Enabled</h3>
      {enabled.map(f => <div key={f.id}>{f.feature}</div>)}
    </div>
  );
}
```

### Example 4: Conditional UI Elements

```typescript
import { useFeatureFlag } from 'app/core/hooks/useFeatureFlags';

function Toolbar() {
  const showExport = useFeatureFlag('export-button');
  const showAnalytics = useFeatureFlag('analytics-panel');
  const showShare = useFeatureFlag('share-feature');

  return (
    <div>
      <button>Save</button>
      {showExport && <button>Export</button>}
      {showAnalytics && <button>Analytics</button>}
      {showShare && <button>Share</button>}
    </div>
  );
}
```

## Configuration

The plugin backend URL must be configured before features can be fetched.

### Option 1: Via Grafana UI
1. Navigate to **Configuration** → **Plugins** → **Feature Flipping Manager**
2. Click **Configuration** tab
3. Enter backend URL (e.g., `http://localhost:3000/api`)
4. Click **Save**

### Option 2: Via Provisioning
```yaml
# provisioning/plugins/feature-flipping-app.yaml
apiVersion: 1
apps:
  - type: feature-flipping-app
    jsonData:
      backendUrl: ${FEATURE_BACKEND_URL}
```

### Option 3: Environment Variable
```bash
export FEATURE_BACKEND_URL=http://localhost:3000/api
```

## Backend API Requirements

Your feature flipping backend must implement:

### Endpoint: GET /features

**Response Format:**
```json
{
  "data": [
    {
      "id": "unique-feature-id",
      "feature": "Feature Display Name",
      "parent": "Category Name",
      "enabled": true
    }
  ],
  "total": 1
}
```

**Feature Object:**
- `id` (string, required) - Unique identifier
- `feature` (string, required) - Display name
- `parent` (string|null, optional) - Category/group name
- `enabled` (boolean, required) - Current state

## Available Hooks

| Hook | Description | Returns |
|------|-------------|---------|
| `useFeatureFlag(id)` | Check if feature is enabled | `boolean` |
| `useFeature(id)` | Get feature details | `FeatureFlag \| undefined` |
| `useAllFeatures()` | Get all features | `FeatureFlag[]` |
| `useEnabledFeatures()` | Get enabled features only | `FeatureFlag[]` |
| `useFeaturesByParent()` | Get features by category | `Map<string\|null, FeatureFlag[]>` |
| `useFeaturesLoading()` | Check if loading | `boolean` |
| `useFeaturesInitialized()` | Check if initialized | `boolean` |
| `useFeaturesError()` | Get error if any | `string \| null` |
| `useFeaturesState()` | Get complete state | `{ features, loading, initialized, error }` |

## Available Utilities (Non-React)

| Function | Description | Returns |
|----------|-------------|---------|
| `isFeatureEnabled(id)` | Check if feature is enabled | `boolean` |
| `getFeature(id)` | Get feature details | `FeatureFlag \| undefined` |
| `getAllFeatures()` | Get all features | `FeatureFlag[]` |

## Redux State Structure

```typescript
{
  featureFlags: {
    byId: {
      'feature-1': { id: 'feature-1', feature: 'Feature 1', parent: 'Category', enabled: true },
      'feature-2': { id: 'feature-2', feature: 'Feature 2', parent: null, enabled: false }
    },
    loading: false,
    initialized: true,
    error: null
  }
}
```

## Best Practices

1. **Use descriptive IDs:** `'new-dashboard-ui'` instead of `'feature1'`
2. **Check initialization:** Ensure features are loaded before critical decisions
3. **Handle loading states:** Show spinners while features load
4. **Provide fallbacks:** Always have default behavior if feature is disabled
5. **Use hooks in components:** Use `useFeatureFlag()` in React components
6. **Use utils in services:** Use `isFeatureEnabled()` in non-React code
7. **Group related features:** Use `parent` field to organize features

## Troubleshooting

### Features not loading
- **Check:** Plugin backend URL is configured
- **Check:** Backend API is accessible
- **Check:** User is authenticated (`contextSrv.user.isSignedIn`)
- **Check:** Browser console for errors

### Features always return false
- **Check:** Features are initialized (`useFeaturesInitialized()`)
- **Check:** No errors (`useFeaturesError()`)
- **Check:** Feature ID matches backend exactly

### TypeScript errors
- **Ensure:** All imports are from correct paths
- **Ensure:** Using hooks only in React components
- **Ensure:** Using utils in non-React code

## Testing

### Mock Features in Tests

```typescript
import { configureStore } from '@reduxjs/toolkit';
import { featureFlagsReducer } from 'app/core/reducers/featureFlipping';

const createMockStore = (features = {}) => {
  return configureStore({
    reducer: {
      featureFlags: featureFlagsReducer,
    },
    preloadedState: {
      featureFlags: {
        byId: features,
        loading: false,
        initialized: true,
        error: null,
      },
    },
  });
};

// Example test
it('renders new UI when feature is enabled', () => {
  const store = createMockStore({
    'new-ui': {
      id: 'new-ui',
      feature: 'New UI',
      parent: null,
      enabled: true,
    },
  });

  render(
    <Provider store={store}>
      <MyComponent />
    </Provider>
  );

  expect(screen.getByText('New UI Enabled')).toBeInTheDocument();
});
```

## Performance

- **Single fetch:** Features fetched once after authentication
- **In-memory cache:** Service caches features for fast lookups
- **Redux storage:** Features in Redux for reactive updates
- **No polling:** Static features unless manually refreshed
- **Minimal overhead:** Simple boolean checks, no API calls

## Future Enhancements

Potential improvements:
- Real-time updates via WebSockets
- User-specific feature flags
- A/B testing integration
- Feature usage analytics
- Gradual rollout percentages
- Time-based activation

## Summary

✅ **Service created** - Fetches features from plugin backend
✅ **Redux integrated** - Features stored in Redux state
✅ **Hooks provided** - Easy React component integration
✅ **Utils provided** - Easy service/utility integration
✅ **Auto-initialization** - Features load after authentication
✅ **Error handling** - Graceful degradation on errors
✅ **Documentation** - Comprehensive guides and examples

## Next Steps

1. **Configure backend URL** in plugin settings
2. **Start using features** in your components
3. **Add feature checks** to control functionality
4. **Test thoroughly** with features enabled/disabled

## Questions?

See detailed documentation:
- **Architecture:** `public/app/core/services/featureFlipping/README.md`
- **Usage Guide:** `public/app/core/services/featureFlipping/USAGE.md`
- **Examples:** `public/app/core/services/featureFlipping/ExampleUsage.tsx`
