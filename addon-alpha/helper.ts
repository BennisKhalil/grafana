export function shouldDoFeature(featureName: string): boolean {
  try {
    // Check kiosk mode from URL
    const urlParams = new URLSearchParams(window.location.search);
    const kioskParam = urlParams.get('kiosk');
    const isKioskMode = kioskParam === '1' || kioskParam === 'true' || kioskParam === 'tv';

    // Check feature flag from window.grafanaBootData
    // Since we're in @grafana/ui, we can't import from app/, so we check window object
    const store = (window as any).__grafanaStore__;
    let isFeatureFlagEnabled = true; // Default to enabled if we can't check

    if (store && store.getState) {
      const state = store.getState();
      const featureFlags = state?.featureFlags;
      const feature = featureFlags?.byId?.[featureName];
      if (feature !== undefined) {
        isFeatureFlagEnabled = feature.enabled === true;
      }
    }

    // Hide if kiosk mode OR feature flag disabled
    const shouldDoFeature = isKioskMode && isFeatureFlagEnabled;

    return shouldDoFeature;
  } catch (error) {
    return false;
  }
}
