// Helper function to check if we should hide the panel menu via CSS
export function shouldHidePanelMenuViaCSS(): boolean {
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
      const feature = featureFlags?.byId?.['FEATURE_SHOW_VISUALIZATION_DOTS_SHARE_EXTERNALLY'];
      if (feature !== undefined) {
        isFeatureFlagEnabled = feature.enabled === true;
      }
    }

    // Hide if kiosk mode OR feature flag disabled
    const shouldHide = isKioskMode && !isFeatureFlagEnabled;

    return shouldHide;
  } catch (error) {
    return false;
  }
}

// Inject CSS to hide panel menu buttons
export function injectPanelMenuHideCSS() {
  const styleId = 'grafana-panel-menu-hide-css';

  // Remove existing style if present
  const existingStyle = document.getElementById(styleId);
  if (existingStyle) {
    existingStyle.remove();
  }

  // Only inject if we should hide
  if (!shouldHidePanelMenuViaCSS()) {
    return;
  }

  const style = document.createElement('style');
  style.id = styleId;
  style.textContent = `
    /* Hide panel menu buttons when feature flag is disabled or kiosk mode is active */

    /* Target panel menu button by aria-label */
    button[aria-label*="Menu for panel"] {
      display: none !important;
    }

    /* Target panel menu button by data-testid */
    [data-testid*="panel-menu"] {
      display: none !important;
    }

    /* Target button with ellipsis icon (3 dots) */
    button[data-icon="ellipsis-v"] {
      display: none !important;
    }

    /* Additional selectors for different panel states */
    .panel-menu-button {
      display: none !important;
    }
  `;
  document.head.appendChild(style);
}

export const hidePanelMenuEffect = () => {
    injectPanelMenuHideCSS();

    // Re-check on URL changes (e.g., kiosk mode toggled)
    const handleUrlChange = () => {
      injectPanelMenuHideCSS();
    };

    // Subscribe to Redux store changes to re-check when feature flags update
    const store = (window as any).__grafanaStore__;
    let unsubscribe: (() => void) | undefined;

    if (store && store.subscribe) {
      unsubscribe = store.subscribe(() => {
        injectPanelMenuHideCSS();
      });
    }

    window.addEventListener('popstate', handleUrlChange);
    window.addEventListener('hashchange', handleUrlChange);

    return () => {
      window.removeEventListener('popstate', handleUrlChange);
      window.removeEventListener('hashchange', handleUrlChange);
      if (unsubscribe) {
        unsubscribe();
      }
    };
}
