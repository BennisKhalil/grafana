import React from 'react';

import { LoadingState } from '@grafana/data';
import { t, Trans } from '@grafana/i18n';
import {
  SceneComponentProps,
  SceneDataProvider,
  SceneDataTransformer,
  sceneGraph,
  SceneObjectBase,
  SceneObjectRef,
  SceneObjectState,
  VizPanel,
} from '@grafana/scenes';
import { Alert, Drawer } from '@grafana/ui';

import { supportsDataQuery } from '../../public/app/features/dashboard/components/PanelEditor/utils';
import { getDashboardSceneFor } from '../../public/app/features/dashboard-scene/utils/utils';
import { InspectDataTab as InspectDataTabOld } from '../../public/app/features/inspector/InspectDataTab';
import { GetDataOptions } from '../../public/app/features/query/state/PanelQueryRunner';

interface DataExportDrawerState extends SceneObjectState {
  panelRef: SceneObjectRef<VizPanel>;
  options: GetDataOptions;
  pluginNotLoaded?: boolean;
  isReady?: boolean;
}

export class DataExportDrawer extends SceneObjectBase<DataExportDrawerState> {
  static Component = DataExportDrawerRenderer;

  constructor(state: Omit<DataExportDrawerState, 'options' | 'isReady'>) {
    super({
      ...state,
      options: {
        withTransforms: false,
        withFieldConfig: true,
      },
      isReady: false,
    });
    this.addActivationHandler(() => this._activationHandler());
  }

  private _activationHandler() {
    this.checkPluginLoaded(0);
  }

  private checkPluginLoaded(retry: number) {
    const panelRef = this.state.panelRef;
    const plugin = panelRef.resolve()?.getPlugin();

    if (!plugin) {
      if (retry < 2000) {
        setTimeout(() => this.checkPluginLoaded(retry + 100), 100);
      } else {
        this.setState({ pluginNotLoaded: true, isReady: true });
      }
      return;
    }

    // Check if the plugin supports data queries
    if (!supportsDataQuery(plugin)) {
      this.setState({ pluginNotLoaded: true, isReady: true });
      return;
    }

    this.setState({ isReady: true });
  }

  getDrawerTitle() {
    const panel = this.state.panelRef?.resolve();
    if (panel) {
      return sceneGraph.interpolate(panel, `Export Data: ${panel.state.title}`);
    }
    return t('addon-alpha.data-export-drawer.title', 'Export Data');
  }

  onOptionsChange = (options: GetDataOptions) => {
    this.setState({ options });
  };

  onClose = () => {
    getDashboardSceneFor(this).closeModal();
  };
}


function DataExportDrawerRenderer({ model }: SceneComponentProps<DataExportDrawer>) {
  const { panelRef, options, pluginNotLoaded, isReady } = model.useState();

  if (!isReady) {
    return null;
  }

  const panel = panelRef.resolve();

  if (pluginNotLoaded) {
    return (
      <Drawer
        title={model.getDrawerTitle()}
        onClose={model.onClose}
        size="md"
      >
        <Alert
          title={t('addon-alpha.data-export-drawer.plugin-not-loaded-title', 'Unable to export data')}
        >
          <Trans i18nKey="addon-alpha.data-export-drawer.plugin-not-loaded-body">
            The panel plugin is not loaded or does not support data export.
          </Trans>
        </Alert>
      </Drawer>
    );
  }

  const dataProvider = sceneGraph.getData(panel);
  const timeRange = sceneGraph.getTimeRange(panel);

  return (
    <Drawer
      title={model.getDrawerTitle()}
      onClose={model.onClose}
      size="md"
    >
      <DataExportContent
        panel={panel}
        dataProvider={dataProvider}
        timeRange={timeRange}
        options={options}
        onOptionsChange={model.onOptionsChange}
      />
    </Drawer>
  );
}

interface DataExportContentProps {
  panel: VizPanel;
  dataProvider: SceneDataProvider;
  timeRange: any;
  options: GetDataOptions;
  onOptionsChange: (options: GetDataOptions) => void;
}

/**
 * Inner content component that subscribes to data updates
 */
function DataExportContent({ panel, dataProvider, timeRange, options, onOptionsChange }: DataExportContentProps) {
  const dataProviderToUse = getDataProviderToSubscribeTo(dataProvider, options.withTransforms);
  const { data } = dataProviderToUse.useState();

  if (!data) {
    return (
      <div>
        <Trans i18nKey="addon-alpha.data-export-drawer.no-data">No data found</Trans>
      </div>
    );
  }

  return (
    <InspectDataTabOld
      isLoading={data?.state === LoadingState.Loading}
      data={data?.series}
      options={options}
      hasTransformations={hasTransformations(dataProvider)}
      timeZone={timeRange.getTimeZone()}
      panelPluginId={panel.state.pluginId}
      dataName={sceneGraph.interpolate(panel, panel.state.title)}
      fieldConfig={panel.state.fieldConfig}
      onOptionsChange={onOptionsChange}
    />
  );
}

/**
 * Check if the data provider has transformations
 */
function hasTransformations(dataProvider: SceneDataProvider): boolean {
  if (dataProvider instanceof SceneDataTransformer) {
    return dataProvider.state.transformations.length > 0;
  }
  return false;
}

function getDataProviderToSubscribeTo(dataProvider: SceneDataProvider, withTransforms: boolean): SceneDataProvider {
  if (!withTransforms && dataProvider instanceof SceneDataTransformer && dataProvider.state.$data) {
    return dataProvider.state.$data;
  }
  return dataProvider;
}

export default DataExportDrawer;
