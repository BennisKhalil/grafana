# Panel Menu Visibility in External Share - Implementation Guide

## Overview

This feature allows control over the visibility of the 3-dot panel menu (visualization menu) when dashboards are shared externally or viewed as public dashboards.

**Feature Flag:** `FEATURE_SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY`

## What Was Implemented

### 1. Centralized Feature Flag Constants

**File:** `public/app/core/constants/featureFlags.ts`

All feature flag identifiers are now centralized in a single file for easy management and consistency.

**Constant:**
```typescript
SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY: 'FEATURE_SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY'
```

### 2. Modified Files

#### Old Dashboard Architecture

**File:** `public/app/features/dashboard/containers/PublicDashboardPage.tsx`

**Changes:**
- Added import for feature flag constant and hook
- Added feature flag check in component
- Made `hidePanelMenus` prop conditional based on feature flag

**Before:**
```typescript
<DashboardGrid
  dashboard={dashboard}
  isEditable={false}
  viewPanel={null}
  editPanel={null}
  hidePanelMenus
/>
```

**After:**
```typescript
const showPanelMenusInExternalShare = useFeatureFlag(SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY);

<DashboardGrid
  dashboard={dashboard}
  isEditable={false}
  viewPanel={null}
  editPanel={null}
  hidePanelMenus={!showPanelMenusInExternalShare}
/>
```

#### New Dashboard Architecture (Scenes)

**File:** `public/app/features/dashboard-scene/serialization/layoutSerializers/utils.ts`

**Changes:**
- Added imports for feature flag constant and utility function
- Modified menu creation logic in both `buildVizPanel()` and `buildLibraryPanel()` functions
- Menu is now shown if either NOT in public mode OR feature is enabled

**Before:**
```typescript
if (!config.publicDashboardAccessToken) {
  vizPanelState.menu = new VizPanelMenu({
    $behaviors: [panelMenuBehavior],
  });
}
```

**After:**
```typescript
// Show panel menu if:
// 1. NOT a public dashboard, OR
// 2. It IS a public dashboard AND the feature flag is enabled
if (!config.publicDashboardAccessToken || isFeatureEnabled(SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY)) {
  vizPanelState.menu = new VizPanelMenu({
    $behaviors: [panelMenuBehavior],
  });
}
```

## How It Works

### Architecture Detection

The system automatically detects if a dashboard is being viewed in public/external mode:

**Old Architecture:**
- Uses `hidePanelMenus` prop passed through component hierarchy
- Controlled at the page level (PublicDashboardPage.tsx)

**New Architecture (Scenes):**
- Uses `config.publicDashboardAccessToken` to detect public mode
- Controlled at serialization level when building panel state

### Feature Flag Logic

**When feature is ENABLED (`true`):**
- ✅ Panel menus (3 dots) ARE visible in externally shared/public dashboards
- ✅ Users can access panel actions like View, Edit, Inspect, etc.

**When feature is DISABLED (`false`) - Default:**
- ❌ Panel menus (3 dots) are HIDDEN in externally shared/public dashboards
- ✅ Normal dashboard view still shows menus
- ✅ Original Grafana behavior is maintained

### Decision Flow

```
Is dashboard public/external?
├─ NO → Always show panel menus (normal behavior)
└─ YES → Check feature flag
    ├─ Feature ENABLED → Show panel menus
    └─ Feature DISABLED → Hide panel menus (default)
```

## Configuration

### Step 1: Configure Feature in Backend

Add the feature to your feature flipping backend:

```json
{
  "id": "FEATURE_SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY",
  "feature": "Show Panel Menus in External Share",
  "parent": "Public Dashboard Features",
  "enabled": false
}
```

### Step 2: Enable/Disable via Feature Flipping Manager

1. Navigate to the Feature Flipping Manager plugin
2. Find "Show Panel Menus in External Share"
3. Toggle the feature on/off
4. Changes are reflected immediately after page refresh

## Usage Examples

### Example 1: Enable for All External Shares

```json
{
  "id": "FEATURE_SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY",
  "enabled": true
}
```

**Result:** All public/external dashboards will show the 3-dot panel menus.

### Example 2: Disable for Security (Default)

```json
{
  "id": "FEATURE_SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY",
  "enabled": false
}
```

**Result:** Public/external dashboards will NOT show panel menus, hiding actions from external viewers.

### Example 3: Category Organization

```json
{
  "id": "FEATURE_SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY",
  "feature": "Show Panel Menus in External Share",
  "parent": "Public Dashboard Features",
  "enabled": false
}
```

**Result:** Feature is organized under "Public Dashboard Features" category in the feature manager.

## Testing

### Test Scenario 1: Feature Disabled (Default Behavior)

1. Create a public dashboard link
2. Ensure feature flag is disabled
3. Open public dashboard link
4. **Expected:** Panel 3-dot menus are hidden
5. **Verify:** No menu buttons visible on panels

### Test Scenario 2: Feature Enabled

1. Enable the feature flag in Feature Flipping Manager
2. Create or refresh a public dashboard link
3. Open public dashboard link
4. **Expected:** Panel 3-dot menus are visible
5. **Verify:** Menu buttons appear on hover/always visible

### Test Scenario 3: Normal Dashboard (Non-Public)

1. Feature flag can be enabled or disabled
2. View any normal (non-public) dashboard
3. **Expected:** Panel menus always visible (feature doesn't affect normal dashboards)
4. **Verify:** 3-dot menus work normally

### Test Scenario 4: Both Architectures

**Old Architecture:**
- Create dashboard using old dashboard UI
- Share publicly
- Verify feature flag behavior

**New Architecture (Scenes):**
- Create dashboard using new scene-based UI
- Share publicly
- Verify feature flag behavior

**Expected:** Both architectures respect the feature flag setting.

## Architecture Differences

### Old Architecture (v1 Dashboards)

**Flow:**
```
PublicDashboardPage
  └─ useFeatureFlag(SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY)
      └─ DashboardGrid (hidePanelMenus={!showFlag})
          └─ DashboardPanel
              └─ PanelStateWrapper
                  └─ PanelChrome (menu conditionally rendered)
```

**Detection:** React hook `useFeatureFlag()`

### New Architecture (Scene-based Dashboards)

**Flow:**
```
PublicDashboardScenePage
  └─ DashboardScene (loaded from state manager)
      └─ buildVizPanel() in utils.ts
          └─ isFeatureEnabled(SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY)
              └─ VizPanelMenu conditionally created
```

**Detection:** Utility function `isFeatureEnabled()`

## Security Considerations

**Why hide panel menus by default?**

1. **Limited Actions:** External viewers shouldn't access edit/inspect features
2. **Clean UI:** Simpler interface for public consumption
3. **Information Hiding:** Reduces exposure of panel configuration details
4. **Reduced Clutter:** Cleaner presentation for stakeholders

**When to enable:**

1. **Trusted Audiences:** Internal team members accessing via public link
2. **Power Users:** External analysts who need panel inspection
3. **Demos:** Showing full Grafana functionality
4. **Training:** Educational environments

## Troubleshooting

### Issue: Feature flag not working

**Check:**
1. ✅ Feature backend URL is configured
2. ✅ Feature exists in backend with correct ID
3. ✅ Feature flags initialized (user is authenticated)
4. ✅ Browser cache cleared after enabling feature

**Debug:**
```typescript
// In browser console
import { isFeatureEnabled } from 'app/core/utils/featureFlags';
console.log(isFeatureEnabled('FEATURE_SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY'));
```

### Issue: Menus visible when they shouldn't be

**Check:**
1. Verify you're actually viewing a public dashboard (URL contains `/public/`)
2. Check if feature is accidentally enabled in backend
3. Ensure you're not viewing in edit mode

### Issue: Menus hidden when they should be visible

**Check:**
1. Verify feature flag is enabled in Feature Flipping Manager
2. Refresh the public dashboard page
3. Check browser console for errors
4. Verify feature flags were loaded (check Redux state)

## Code Reference

### Feature Flag Constant

**Location:** `public/app/core/constants/featureFlags.ts:25`

```typescript
export const SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY = 'FEATURE_SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY';
```

### Old Architecture Implementation

**Location:** `public/app/features/dashboard/containers/PublicDashboardPage.tsx:74,124`

```typescript
const showPanelMenusInExternalShare = useFeatureFlag(SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY);
// ...
hidePanelMenus={!showPanelMenusInExternalShare}
```

### New Architecture Implementation

**Location:** `public/app/features/dashboard-scene/serialization/layoutSerializers/utils.ts:77-83,128-134`

```typescript
if (!config.publicDashboardAccessToken || isFeatureEnabled(SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY)) {
  vizPanelState.menu = new VizPanelMenu({
    $behaviors: [panelMenuBehavior],
  });
}
```

## Best Practices

### 1. Use Centralized Constants

Always import from `featureFlags.ts`:

```typescript
// ✅ Good
import { SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY } from 'app/core/constants/featureFlags';

// ❌ Bad - hardcoded string
const flag = 'FEATURE_SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY';
```

### 2. Feature Naming Convention

Follow the pattern: `FEATURE_<DESCRIPTIVE_NAME>`

```typescript
// ✅ Good
FEATURE_SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY

// ❌ Bad
showDots
panel_menu_external
```

### 3. Add to Centralized File

When adding new features, update `featureFlags.ts`:

```typescript
export const FEATURE_FLAG_CONSTANTS = {
  SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY: 'FEATURE_SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY',
  YOUR_NEW_FEATURE: 'FEATURE_YOUR_NEW_FEATURE', // Add here
} as const;
```

### 4. Document Feature Behavior

Always add comments explaining the feature:

```typescript
// Show panel menu if:
// 1. NOT a public dashboard, OR
// 2. It IS a public dashboard AND the feature flag is enabled
if (!config.publicDashboardAccessToken || isFeatureEnabled(SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY)) {
  // ...
}
```

## Summary

✅ **Feature Flag Created:** `FEATURE_SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY`

✅ **Centralized Constants:** All feature flags in `featureFlags.ts`

✅ **Both Architectures:** Old and new dashboard systems supported

✅ **Default Behavior:** Menus hidden in public dashboards (enabled = show, disabled = hide)

✅ **Easy Toggle:** Enable/disable via Feature Flipping Manager plugin

✅ **Clean Implementation:** No hardcoded strings, maintainable code

## Next Steps

1. **Configure Backend:** Add feature to feature flipping backend
2. **Test:** Verify behavior in both public and normal dashboards
3. **Document:** Update user documentation with feature availability
4. **Monitor:** Track usage and user feedback
5. **Iterate:** Adjust based on user needs

## Related Documentation

- Feature Flipping Integration: `FEATURE_FLIPPING_INTEGRATION.md`
- Feature Flag Usage Guide: `public/app/core/services/featureFlipping/USAGE.md`
- Feature Flag Constants: `public/app/core/constants/featureFlags.ts`
