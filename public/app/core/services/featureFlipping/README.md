# Feature Flipping Integration

This directory contains the integration of the Feature Flipping Manager plugin with Grafana's frontend.

## Overview

The feature flipping system automatically fetches feature flags from the plugin backend after user authentication and stores them in Redux for use throughout the application.

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Grafana Frontend                      │
├─────────────────────────────────────────────────────────┤
│  1. User Authentication (contextSrv.user.isSignedIn)    │
│                          ↓                               │
│  2. Fetch Plugin Settings (/api/plugins/...)            │
│                          ↓                               │
│  3. Get Backend URL from Plugin Settings                │
│                          ↓                               │
│  4. Fetch Features (GET {backendUrl}/features)          │
│                          ↓                               │
│  5. Store in Redux (featureFlags state)                 │
│                          ↓                               │
│  6. Access via Hooks or Utils                           │
└─────────────────────────────────────────────────────────┘
```

## Files Structure

```
core/
├── services/
│   └── featureFlipping/
│       ├── featureFlippingService.ts   # Service to fetch features
│       ├── README.md                    # This file
│       ├── USAGE.md                     # Usage guide
│       └── ExampleUsage.tsx             # Example components
├── reducers/
│   ├── featureFlipping.ts               # Redux slice
│   └── index.ts                         # Exports (modified)
├── actions/
│   └── featureFlipping.ts               # Thunk actions
├── hooks/
│   └── useFeatureFlags.ts               # React hooks
└── utils/
    └── featureFlags.ts                  # Non-React utilities
```

## Integration Points

### 1. Service Layer (`featureFlippingService.ts`)

The `FeatureFlippingService` class handles:
- Fetching plugin settings to get the backend URL
- Fetching features from the backend
- Caching features in memory
- Providing utility methods for feature lookup

**Key Methods:**
- `initialize()` - Fetches plugin settings and features
- `isEnabled(featureId)` - Checks if a feature is enabled
- `getFeature(featureId)` - Gets a specific feature
- `getAllFeatures()` - Gets all features
- `refresh()` - Refreshes features from backend

### 2. Redux Integration

**Slice:** `core/reducers/featureFlipping.ts`
- State structure: `{ byId, loading, initialized, error }`
- Actions: `loadFeaturesStart`, `loadFeaturesSuccess`, `loadFeaturesFailure`, `updateFeature`, `clearFeatures`
- Selectors: Various selectors for accessing features

**Store Registration:** `core/reducers/index.ts`
```typescript
import { featureFlagsReducer as featureFlags } from './featureFlipping';

export default {
  // ...other reducers
  featureFlags,
};
```

### 3. Actions (`core/actions/featureFlipping.ts`)

**Thunk Actions:**
- `initializeFeatureFlags()` - Called after authentication
- `refreshFeatureFlags()` - Manually refresh features

### 4. App Initialization (`app.ts`)

Features are initialized in the GrafanaApp.init() method:

```typescript
// Line ~208 in app.ts
if (contextSrv.user.isSignedIn) {
  dispatch(initializeFeatureFlags());
}
```

This ensures features are loaded:
- Only for authenticated users
- After the Redux store is configured
- Before the React app renders

## Usage

### In React Components

```typescript
import { useFeatureFlag } from 'app/core/hooks/useFeatureFlags';

function MyComponent() {
  const isEnabled = useFeatureFlag('my-feature');

  if (isEnabled) {
    return <NewFeature />;
  }

  return <OldFeature />;
}
```

### In Services/Utilities

```typescript
import { isFeatureEnabled } from 'app/core/utils/featureFlags';

class MyService {
  doSomething() {
    if (isFeatureEnabled('my-feature')) {
      // New behavior
    } else {
      // Old behavior
    }
  }
}
```

See [USAGE.md](./USAGE.md) for comprehensive usage examples.

## Feature Flag Structure

```typescript
interface FeatureFlag {
  id: string;           // Unique identifier
  feature: string;      // Display name
  parent: string | null; // Category/group
  enabled: boolean;     // Current state
}
```

## Backend API Contract

### Get Plugin Settings
**Endpoint:** `GET /api/plugins/feature-flipping-app/settings`

**Response:**
```json
{
  "jsonData": {
    "backendUrl": "http://localhost:3000/api"
  }
}
```

### Get Features
**Endpoint:** `GET {backendUrl}/features`

**Response:**
```json
{
  "data": [
    {
      "id": "feature-1",
      "feature": "Feature Name",
      "parent": "Category",
      "enabled": true
    }
  ],
  "total": 1
}
```

## Configuration

The plugin backend URL must be configured via:

1. **Grafana UI:**
   - Navigate to: Configuration → Plugins → Feature Flipping Manager
   - Enter the backend URL in the configuration form
   - Save

2. **Provisioning File:**
   ```yaml
   # provisioning/plugins/feature-flipping-app.yaml
   apiVersion: 1
   apps:
     - type: feature-flipping-app
       jsonData:
         backendUrl: ${FEATURE_BACKEND_URL}
   ```

3. **Environment Variable:**
   ```bash
   export FEATURE_BACKEND_URL=http://localhost:3000/api
   ```

## Error Handling

The integration handles errors gracefully:

1. **Plugin not configured:** Features array will be empty, all checks return `false`
2. **Backend unreachable:** Error is logged, features array is empty
3. **Invalid response:** Error is logged, features array is empty

All errors are captured in the Redux state and can be accessed via:
```typescript
const error = useFeaturesError();
```

## Performance Considerations

1. **Single fetch:** Features are fetched once after authentication
2. **In-memory cache:** Service caches features for fast access
3. **Redux storage:** Features stored in Redux for reactive updates
4. **No polling:** Features are static unless manually refreshed

## Debugging

Enable debug logging by checking the browser console:

```
Feature flipping initialized with X features
```

Or check for errors:
```
Failed to fetch feature flipping plugin settings: ...
Failed to fetch features from backend: ...
```

## Testing

Example test setup:

```typescript
import { configureStore } from '@reduxjs/toolkit';
import { featureFlagsReducer } from 'app/core/reducers/featureFlipping';

const mockStore = configureStore({
  reducer: {
    featureFlags: featureFlagsReducer,
  },
  preloadedState: {
    featureFlags: {
      byId: {
        'test-feature': {
          id: 'test-feature',
          feature: 'Test Feature',
          parent: null,
          enabled: true,
        },
      },
      loading: false,
      initialized: true,
      error: null,
    },
  },
});
```

## Migration Guide

If you're adding new feature-gated functionality:

1. **Add feature to backend** with a unique ID
2. **Use in component:**
   ```typescript
   const isEnabled = useFeatureFlag('my-new-feature');
   ```
3. **Use in service:**
   ```typescript
   if (isFeatureEnabled('my-new-feature')) { ... }
   ```
4. **Test both enabled and disabled states**

## Future Enhancements

Potential improvements:

1. Real-time updates via WebSockets
2. User-specific feature flags
3. A/B testing integration
4. Feature flag analytics
5. Gradual rollout support
6. Time-based feature activation

## Support

For issues or questions:
- Check [USAGE.md](./USAGE.md) for usage examples
- Review browser console for errors
- Verify plugin configuration
- Ensure backend API is accessible
