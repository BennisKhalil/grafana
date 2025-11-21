import { ENABLE_SHORTCUTS_IN_KIOSK } from '../../public/app/core/constants/featureFlags';
import { getKioskMode } from '../../public/app/core/navigation/kiosk';
import { isFeatureEnabled } from '../../public/app/core/utils/featureFlags';

export const shouldBlockShortcuts = (locationService: any): boolean => {
    try {
      const queryParams = locationService.getSearchObject();
      const kioskMode = getKioskMode(queryParams);
      const isKioskMode = kioskMode !== null;

      // If not in kiosk mode, shortcuts are always allowed
      if (!isKioskMode) {
        return false;
      }

      // In kiosk mode, check if the feature flag allows shortcuts
      const shortcutsEnabledInKiosk = isFeatureEnabled(ENABLE_SHORTCUTS_IN_KIOSK);
      const shouldBlock = !shortcutsEnabledInKiosk;

      if (shouldBlock) {
        console.log('[KeybindingSrv] Keyboard shortcut blocked - kiosk mode active and feature flag disabled');
      }

      return shouldBlock;
    } catch (error) {
      console.error('[KeybindingSrv] Error checking shortcut block status:', error);
      // Default to allowing shortcuts if there's an error
      return false;
    }
  }
