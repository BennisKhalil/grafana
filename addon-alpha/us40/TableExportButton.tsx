import React, { useCallback } from 'react';

import { Button, Tooltip } from '@grafana/ui';

import { ENABLE_TABLE_EXPORT_BUTTON } from '../../public/app/core/constants/featureFlags';
import { isFeatureEnabled } from '../../public/app/core/utils/featureFlags';
import { getDashboardScenePageStateManager } from '../../public/app/features/dashboard-scene/pages/DashboardScenePageStateManager';

import { DataExportDrawer } from './DataExportDrawer';

interface TableExportButtonProps {
  panelId: number;
}


export function openDataExportDrawer(panelId: number): void {
  try {
    const stateManager = getDashboardScenePageStateManager();
    const dashboard = stateManager.state.dashboard;

    if (!dashboard) {
      console.warn('TableExportButton: No dashboard found');
      return;
    }

    const vizPanel = findVizPanelById(dashboard, panelId);

    if (!vizPanel) {
      console.warn(`TableExportButton: Panel with ID ${panelId} not found`);
      return;
    }

    dashboard.showModal(
      new DataExportDrawer({
        panelRef: vizPanel.getRef(),
      })
    );
  } catch (error) {
    console.error('TableExportButton: Error opening export drawer:', error);
  }
}

function findVizPanelById(dashboard: any, panelId: number): any {

  try {
    const body = dashboard.state.body;
    if (!body) {
      return undefined;
    }

    // Use recursive search through the layout
    return searchForPanel(body, panelId);
  } catch (error) {
    console.error('TableExportButton: Error finding panel:', error);
    return undefined;
  }
}

function searchForPanel(sceneObject: any, panelId: number): any {
  if (!sceneObject) {
    return undefined;
  }

  if (sceneObject.constructor?.name === 'VizPanel') {

    const key = sceneObject.state?.key;
    if (key) {
      const idMatch = key.match(/panel-(\d+)/);
      if (idMatch && parseInt(idMatch[1], 10) === panelId) {
        return sceneObject;
      }
    }
  }

  if (sceneObject.state?.children && Array.isArray(sceneObject.state.children)) {
    for (const child of sceneObject.state.children) {
      const found = searchForPanel(child, panelId);
      if (found) {
        return found;
      }
    }
  }

  if (sceneObject.state?.body) {
    const found = searchForPanel(sceneObject.state.body, panelId);
    if (found) {
      return found;
    }
  }

  if (sceneObject.state?.grid?.state?.children) {
    for (const child of sceneObject.state.grid.state.children) {
      const found = searchForPanel(child, panelId);
      if (found) {
        return found;
      }
    }
  }

  // Search in SceneGridLayout children
  const children = sceneObject.state?.children;
  if (children && Array.isArray(children)) {
    for (const child of children) {
      // GridItem wraps VizPanel
      if (child.state?.body) {
        const found = searchForPanel(child.state.body, panelId);
        if (found) {
          return found;
        }
      }
      const found = searchForPanel(child, panelId);
      if (found) {
        return found;
      }
    }
  }

  return undefined;
}

export const TableExportButton: React.FC<TableExportButtonProps> = ({ panelId }) => {
  const handleClick = useCallback(() => {
    openDataExportDrawer(panelId);
  }, [panelId]);

  return (
    <Tooltip content="Export data as CSV or Excel">
      <Button
        variant="secondary"
        size="sm"
        icon="download-alt"
        onClick={handleClick}
        aria-label="Export table data"
      >
        Export
      </Button>
    </Tooltip>
  );
};

export function isTableExportButtonEnabled(): boolean {
  try {
    return isFeatureEnabled(ENABLE_TABLE_EXPORT_BUTTON);
  } catch {
    return false;
  }
}

export default TableExportButton;
