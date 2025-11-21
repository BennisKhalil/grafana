# Core Constants

This directory contains centralized constants used throughout the Grafana application.

## Files

### `featureFlags.ts`

Centralized repository for all feature flag identifiers managed by the Feature Flipping Manager plugin.

**Purpose:**
- Single source of truth for feature flag names
- Type-safe feature flag identifiers
- Easy maintenance and refactoring
- Prevents typos and inconsistencies

**Usage:**

```typescript
// Import specific constants
import { SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY } from 'app/core/constants/featureFlags';

// Or import all constants
import { FEATURE_FLAG_CONSTANTS } from 'app/core/constants/featureFlags';

// Use in React components
import { useFeatureFlag } from 'app/core/hooks/useFeatureFlags';

function MyComponent() {
  const isEnabled = useFeatureFlag(SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY);
  // ...
}

// Use in services/utilities
import { isFeatureEnabled } from 'app/core/utils/featureFlags';

function myService() {
  if (isFeatureEnabled(SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY)) {
    // ...
  }
}
```

**Adding New Feature Flags:**

1. Add the constant to `FEATURE_FLAG_CONSTANTS` object:
```typescript
export const FEATURE_FLAG_CONSTANTS = {
  SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY: 'FEATURE_SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY',
  YOUR_NEW_FEATURE: 'FEATURE_YOUR_NEW_FEATURE', // Add here
} as const;
```

2. Export it individually for convenience:
```typescript
export const {
  SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY,
  YOUR_NEW_FEATURE, // Add here
} = FEATURE_FLAG_CONSTANTS;
```

3. Document the feature with a JSDoc comment describing:
   - What the feature controls
   - When enabled vs disabled behavior
   - Which files/components are affected

**Current Feature Flags:**

| Constant | Feature ID | Description |
|----------|-----------|-------------|
| `SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY` | `FEATURE_SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY` | Controls visibility of panel menus in externally shared/public dashboards |

## Best Practices

### Naming Conventions

**Feature Flag Constants (TypeScript):**
- Use `UPPER_SNAKE_CASE`
- Be descriptive and specific
- Example: `SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY`

**Feature Flag IDs (Backend):**
- Prefix with `FEATURE_`
- Use `UPPER_SNAKE_CASE`
- Match the constant name
- Example: `FEATURE_SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY`

### Documentation

Each feature flag should include:
1. **Description:** What it controls
2. **Behavior:** What happens when enabled/disabled
3. **Affected Files:** Where it's used
4. **Related Features:** Other flags it interacts with

### Type Safety

The constants file provides TypeScript types:

```typescript
// Type for all feature flag identifiers
type FeatureFlagConstant = typeof FEATURE_FLAG_CONSTANTS[keyof typeof FEATURE_FLAG_CONSTANTS];

// Helper to check if a string is a known feature flag
function isKnownFeatureFlag(flag: string): flag is FeatureFlagConstant;

// Get all feature flag identifiers as array
function getAllFeatureFlagConstants(): FeatureFlagConstant[];
```

### Migration Guide

**Before (Hardcoded Strings):**
```typescript
// ❌ Bad - hardcoded, error-prone
if (isFeatureEnabled('FEATURE_SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY')) {
  // ...
}
```

**After (Using Constants):**
```typescript
// ✅ Good - type-safe, refactorable
import { SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY } from 'app/core/constants/featureFlags';

if (isFeatureEnabled(SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY)) {
  // ...
}
```

## Benefits

1. **Single Source of Truth:** All feature flags defined in one place
2. **Type Safety:** TypeScript prevents typos and provides autocomplete
3. **Easy Refactoring:** Rename once, update everywhere via IDE
4. **Documentation:** Clear description of each feature flag
5. **Discoverability:** All flags visible in one file
6. **Consistency:** Enforced naming conventions

## Related Documentation

- **Feature Flipping Integration:** `/FEATURE_FLIPPING_INTEGRATION.md`
- **Usage Guide:** `/public/app/core/services/featureFlipping/USAGE.md`
- **Panel Menu Feature:** `/PANEL_MENU_EXTERNAL_SHARE.md`
