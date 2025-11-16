import { appNotificationsReducer as appNotifications } from './appNotification';
import { navTreeReducer as navBarTree } from './navBarTree';
import { navIndexReducer as navIndex } from './navModel';
import { featureFlagsReducer as featureFlags } from './featureFlipping';

export default {
  navBarTree,
  navIndex,
  appNotifications,
  featureFlags,
};
