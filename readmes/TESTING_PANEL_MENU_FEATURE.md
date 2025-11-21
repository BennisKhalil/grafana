# Testing Guide: Panel Menu Visibility in External Share

## Feature Under Test

**Feature Flag:** `FEATURE_SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY`

**Purpose:** Control visibility of 3-dot panel menus when dashboards are shared externally.

## Pre-requisites

1. ✅ Feature Flipping Manager plugin installed and configured
2. ✅ Backend URL configured in plugin settings
3. ✅ Feature added to backend with correct ID
4. ✅ Grafana running locally or in test environment
5. ✅ Test user account with dashboard creation permissions

## Test Setup

### Step 1: Configure Backend

Add the feature to your feature flipping backend:

```bash
# Using the example backend from the plugin
cd C:\Users\khali\Desktop\alfa\graf\graf-c
node example-backend.js
```

Or configure your production backend to include:

```json
{
  "id": "FEATURE_SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY",
  "feature": "Show Panel Menus in External Share",
  "parent": "Public Dashboard Features",
  "enabled": false
}
```

### Step 2: Configure Plugin

1. Navigate to **Configuration** → **Plugins** → **Feature Flipping Manager**
2. Enter backend URL: `http://localhost:3000/api`
3. Save configuration

### Step 3: Verify Feature Loads

1. Open browser developer console
2. Check Redux state:
```javascript
// Check if features are loaded
const state = window.__grafana_app_store__.getState();
console.log(state.featureFlags);

// Check specific feature
console.log(state.featureFlags.byId['FEATURE_SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY']);
```

Expected output:
```json
{
  "id": "FEATURE_SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY",
  "feature": "Show Panel Menus in External Share",
  "parent": "Public Dashboard Features",
  "enabled": false
}
```

## Test Cases

### Test Case 1: Feature Disabled - Default Behavior

**Objective:** Verify panel menus are hidden in public dashboards when feature is disabled.

**Steps:**

1. **Setup:**
   - Ensure feature is disabled in backend
   - Create a test dashboard with 2-3 panels
   - Add various visualizations (time series, gauge, table)

2. **Create Public Dashboard:**
   - Go to Dashboard Settings (gear icon)
   - Navigate to "Public Dashboard" tab
   - Enable public dashboard
   - Copy the public dashboard URL

3. **Test in Normal Mode:**
   - View dashboard normally (not public)
   - Hover over each panel
   - **Expected:** 3-dot menu visible in top-right corner ✅

4. **Test in Public Mode:**
   - Open public dashboard URL in incognito/private window
   - Hover over each panel
   - **Expected:** 3-dot menu NOT visible ❌
   - **Expected:** No menu button appears on hover ❌

5. **Verification:**
   - Check browser console for errors (should be none)
   - Inspect panel HTML (menu element should not exist)
   - Try accessing panel menu via keyboard (should not work)

**Expected Results:**
- ✅ Normal dashboard: Menus visible
- ❌ Public dashboard: Menus hidden
- ✅ No console errors
- ✅ Clean UI without menu artifacts

---

### Test Case 2: Feature Enabled - Menus Visible

**Objective:** Verify panel menus are visible in public dashboards when feature is enabled.

**Steps:**

1. **Setup:**
   - Enable feature in Feature Flipping Manager plugin
   - Or update backend to set `enabled: true`
   - Use the same dashboard from Test Case 1

2. **Refresh Configuration:**
   - Reload Grafana page to fetch updated features
   - Verify feature is enabled in Redux state

3. **Test in Public Mode:**
   - Open public dashboard URL in incognito/private window
   - Hover over each panel
   - **Expected:** 3-dot menu IS visible ✅
   - **Expected:** Menu button appears in panel header ✅

4. **Test Menu Functionality:**
   - Click the 3-dot menu
   - **Expected:** Menu opens with options ✅
   - Verify available actions:
     - View
     - Inspect
     - More... (depending on permissions)

5. **Verification:**
   - Menu should be functional
   - Options should be appropriate for public context
   - No console errors

**Expected Results:**
- ✅ Public dashboard: Menus visible
- ✅ Menu opens and functions correctly
- ✅ No console errors
- ✅ Appropriate menu options displayed

---

### Test Case 3: Toggle Feature - Dynamic Update

**Objective:** Verify feature can be toggled and takes effect.

**Steps:**

1. **Start with Feature Disabled:**
   - Feature disabled in backend
   - Public dashboard open in browser
   - Menus hidden

2. **Enable Feature:**
   - Go to Feature Flipping Manager plugin
   - Toggle feature ON
   - (Or update backend and refresh)

3. **Verify Update:**
   - Refresh public dashboard page
   - **Expected:** Menus now visible ✅

4. **Disable Feature:**
   - Toggle feature OFF in plugin
   - (Or update backend)

5. **Verify Update:**
   - Refresh public dashboard page
   - **Expected:** Menus now hidden ❌

**Expected Results:**
- ✅ Feature toggles work correctly
- ✅ Changes take effect after page refresh
- ✅ No cached state issues

---

### Test Case 4: Old Architecture (v1 Dashboards)

**Objective:** Verify feature works with old dashboard architecture.

**Steps:**

1. **Setup:**
   - Create dashboard using old dashboard UI
   - Ensure not using scene-based architecture
   - Add panels with visualizations

2. **Test with Feature Disabled:**
   - Create public dashboard
   - Open public URL
   - **Expected:** Menus hidden ❌

3. **Test with Feature Enabled:**
   - Enable feature flag
   - Refresh public dashboard
   - **Expected:** Menus visible ✅

**Expected Results:**
- ✅ Old architecture respects feature flag
- ✅ Behavior matches new architecture

---

### Test Case 5: New Architecture (Scene-based)

**Objective:** Verify feature works with new scene-based dashboards.

**Steps:**

1. **Setup:**
   - Create dashboard using new scene-based UI
   - Enable scenes feature toggle if needed
   - Add panels with visualizations

2. **Test with Feature Disabled:**
   - Create public dashboard
   - Open public URL
   - **Expected:** Menus hidden ❌

3. **Test with Feature Enabled:**
   - Enable feature flag
   - Refresh public dashboard
   - **Expected:** Menus visible ✅

**Expected Results:**
- ✅ Scene architecture respects feature flag
- ✅ Behavior matches old architecture

---

### Test Case 6: Normal Dashboard Unaffected

**Objective:** Verify feature ONLY affects public/external dashboards.

**Steps:**

1. **Setup:**
   - Use any dashboard
   - View in normal authenticated mode

2. **Test with Feature Disabled:**
   - Feature disabled
   - View dashboard normally (not public)
   - **Expected:** Menus visible ✅

3. **Test with Feature Enabled:**
   - Feature enabled
   - View dashboard normally (not public)
   - **Expected:** Menus visible ✅

**Expected Results:**
- ✅ Normal dashboards always show menus
- ✅ Feature flag doesn't affect authenticated views
- ✅ No side effects on normal operation

---

### Test Case 7: Multiple Panel Types

**Objective:** Verify feature works across all panel types.

**Steps:**

1. **Setup:**
   - Create dashboard with diverse panel types:
     - Time Series
     - Gauge
     - Table
     - Stat
     - Bar Chart
     - Pie Chart
     - Heatmap
     - Custom panels

2. **Test with Feature Disabled:**
   - View public dashboard
   - **Expected:** ALL panel menus hidden ❌

3. **Test with Feature Enabled:**
   - Enable feature
   - View public dashboard
   - **Expected:** ALL panel menus visible ✅

**Expected Results:**
- ✅ Feature works consistently across all panel types
- ✅ No panel type exceptions
- ✅ Uniform behavior

---

### Test Case 8: Library Panels

**Objective:** Verify feature works with library panels.

**Steps:**

1. **Setup:**
   - Create library panel
   - Add library panel to dashboard
   - Create public dashboard

2. **Test with Feature Disabled:**
   - View public dashboard
   - **Expected:** Library panel menu hidden ❌

3. **Test with Feature Enabled:**
   - Enable feature
   - View public dashboard
   - **Expected:** Library panel menu visible ✅

**Expected Results:**
- ✅ Library panels respect feature flag
- ✅ Behavior matches regular panels

---

### Test Case 9: Error Handling

**Objective:** Verify graceful degradation when feature system fails.

**Steps:**

1. **Scenario A: Backend Unavailable**
   - Stop feature flipping backend
   - Restart Grafana or clear cache
   - View public dashboard
   - **Expected:** Menus hidden (safe default) ❌

2. **Scenario B: Feature Not Found**
   - Remove feature from backend
   - Refresh features
   - View public dashboard
   - **Expected:** Menus hidden (safe default) ❌

3. **Scenario C: Invalid Feature Data**
   - Send malformed feature data
   - View public dashboard
   - **Expected:** Menus hidden (safe default) ❌
   - **Expected:** No application crash ✅

**Expected Results:**
- ✅ Graceful degradation to safe defaults
- ✅ No application crashes
- ✅ Error logged to console
- ✅ User experience preserved

---

### Test Case 10: Performance

**Objective:** Verify feature check doesn't impact performance.

**Steps:**

1. **Setup:**
   - Create dashboard with 50+ panels
   - Enable public dashboard

2. **Measure Load Time:**
   - Open public dashboard
   - Measure time to interactive
   - **Expected:** < 3 seconds for 50 panels

3. **Check Redux State:**
   - Verify features loaded once
   - **Expected:** Single fetch, cached in Redux

4. **Monitor Rendering:**
   - Check for multiple re-renders
   - **Expected:** Minimal re-renders

**Expected Results:**
- ✅ Negligible performance impact
- ✅ Features cached efficiently
- ✅ No render loops
- ✅ Fast load times

---

## Debugging

### Check Feature Loading

```javascript
// Browser console
const state = window.__grafana_app_store__.getState();

// Check all features
console.log(state.featureFlags);

// Check specific feature
const feature = state.featureFlags.byId['FEATURE_SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY'];
console.log('Feature:', feature);
console.log('Enabled?', feature?.enabled);

// Check initialization
console.log('Initialized?', state.featureFlags.initialized);
console.log('Error?', state.featureFlags.error);
```

### Check Panel Menu Rendering

```javascript
// In PublicDashboardPage component (old architecture)
// Add console.log to verify feature flag value
const showPanelMenusInExternalShare = useFeatureFlag(SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY);
console.log('Show menus in external share?', showPanelMenusInExternalShare);

// In utils.ts (new architecture)
// Add console.log before menu creation
console.log('Public token?', config.publicDashboardAccessToken);
console.log('Feature enabled?', isFeatureEnabled(SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY));
```

### Verify Public Dashboard Mode

```javascript
// Check if in public mode
console.log('Public dashboard token:', config.publicDashboardAccessToken);

// Should be truthy for public dashboards
// Should be falsy/undefined for normal dashboards
```

## Common Issues

### Issue: Feature not loading

**Symptoms:**
- Feature always shows as disabled
- Feature not in Redux state

**Solutions:**
1. Check backend is running and accessible
2. Verify plugin configuration has correct URL
3. Check browser console for fetch errors
4. Verify user is authenticated (features load after auth)

### Issue: Menus always visible

**Symptoms:**
- Menus visible even when feature disabled

**Solutions:**
1. Verify you're viewing PUBLIC dashboard (not normal)
2. Clear browser cache
3. Check feature value in Redux state
4. Verify logic in modified files

### Issue: Menus always hidden

**Symptoms:**
- Menus hidden even when feature enabled

**Solutions:**
1. Verify feature is actually enabled in backend
2. Refresh page after enabling
3. Check Redux state shows `enabled: true`
4. Verify no console errors

## Test Matrix

| Architecture | Feature State | View Mode | Expected Result |
|--------------|---------------|-----------|-----------------|
| Old | Disabled | Normal | ✅ Menus visible |
| Old | Disabled | Public | ❌ Menus hidden |
| Old | Enabled | Normal | ✅ Menus visible |
| Old | Enabled | Public | ✅ Menus visible |
| New (Scenes) | Disabled | Normal | ✅ Menus visible |
| New (Scenes) | Disabled | Public | ❌ Menus hidden |
| New (Scenes) | Enabled | Normal | ✅ Menus visible |
| New (Scenes) | Enabled | Public | ✅ Menus visible |

## Automated Testing

### Unit Tests

```typescript
// Test for PublicDashboardPage
describe('PublicDashboardPage', () => {
  it('hides panel menus when feature is disabled', () => {
    // Mock feature flag as disabled
    // Render component
    // Assert hidePanelMenus={true}
  });

  it('shows panel menus when feature is enabled', () => {
    // Mock feature flag as enabled
    // Render component
    // Assert hidePanelMenus={false}
  });
});

// Test for utils.ts
describe('buildVizPanel', () => {
  it('creates menu when not public dashboard', () => {
    // Mock config.publicDashboardAccessToken = undefined
    // Build panel
    // Assert menu exists
  });

  it('hides menu in public mode when feature disabled', () => {
    // Mock config.publicDashboardAccessToken = 'token'
    // Mock feature disabled
    // Build panel
    // Assert menu is undefined
  });

  it('shows menu in public mode when feature enabled', () => {
    // Mock config.publicDashboardAccessToken = 'token'
    // Mock feature enabled
    // Build panel
    // Assert menu exists
  });
});
```

### E2E Tests

```typescript
// Cypress/Playwright test
describe('Panel Menu External Share', () => {
  it('hides menus in public dashboard by default', () => {
    cy.visit('/public/dashboards/{token}');
    cy.get('[data-testid="panel-menu-button"]').should('not.exist');
  });

  it('shows menus when feature enabled', () => {
    // Enable feature via API
    cy.enableFeature('FEATURE_SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY');
    cy.visit('/public/dashboards/{token}');
    cy.get('[data-testid="panel-menu-button"]').should('be.visible');
  });
});
```

## Sign-off Checklist

Before marking feature as complete:

- [ ] All test cases pass
- [ ] Both architectures work correctly
- [ ] Feature can be toggled dynamically
- [ ] Normal dashboards unaffected
- [ ] No console errors
- [ ] Performance is acceptable
- [ ] Documentation complete
- [ ] Code reviewed
- [ ] Unit tests added
- [ ] E2E tests added (if applicable)

## Conclusion

This feature successfully allows fine-grained control over panel menu visibility in externally shared Grafana dashboards, enhancing security and user experience flexibility.
