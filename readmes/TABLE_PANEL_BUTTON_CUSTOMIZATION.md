# Adding a Button to the Table Panel in Grafana 12

This document explains where to make changes to add a button to the Table panel and provides approaches that don't require modifying Grafana core code.

## Table Panel Code Structure

The Table panel implementation is located in:

### Core Panel Plugin Files
| File | Purpose |
|------|---------|
| `public/app/plugins/panel/table/TablePanel.tsx` | Main panel component that renders the table |
| `public/app/plugins/panel/table/module.tsx` | Plugin registration and configuration |
| `public/app/plugins/panel/table/panelcfg.gen.ts` | Auto-generated type definitions for panel options |
| `public/app/plugins/panel/table/plugin.json` | Plugin metadata |

### Reusable Table Components (grafana-ui)
| File | Purpose |
|------|---------|
| `packages/grafana-ui/src/components/Table/TableNG/TableNG.tsx` | Modern table renderer using react-data-grid |
| `packages/grafana-ui/src/components/Table/TableNG/Cells/renderers.tsx` | Cell renderer registry |
| `packages/grafana-ui/src/components/Table/TableNG/components/HeaderCell.tsx` | Column header component |
| `packages/grafana-ui/src/components/Table/TableNG/components/TableCellActions.tsx` | Cell action buttons |

---

## Approaches to Add a Button (Without Modifying Grafana Core)

### Option 1: Create a Custom Panel Plugin (Recommended)

Create your own panel plugin that extends or wraps the Table panel functionality.

**Steps:**

1. **Create plugin directory structure:**
   ```
   public/app/plugins/panel/custom-table/
   ├── plugin.json
   ├── module.tsx
   ├── CustomTablePanel.tsx
   └── img/
       └── icon.svg
   ```

2. **plugin.json example:**
   ```json
   {
     "type": "panel",
     "name": "Custom Table",
     "id": "custom-table-panel",
     "info": {
       "description": "Table panel with custom button",
       "author": {
         "name": "Your Name"
       },
       "version": "1.0.0"
     }
   }
   ```

3. **CustomTablePanel.tsx:**
   ```tsx
   import React from 'react';
   import { PanelProps } from '@grafana/data';
   import { Button } from '@grafana/ui';
   import { TableNG } from '@grafana/ui';

   export const CustomTablePanel: React.FC<PanelProps> = (props) => {
     const { data, width, height } = props;

     const handleButtonClick = () => {
       // Your custom logic here
       console.log('Button clicked!');
     };

     return (
       <div style={{ width, height, display: 'flex', flexDirection: 'column' }}>
         {/* Custom button */}
         <div style={{ padding: '8px', borderBottom: '1px solid #333' }}>
           <Button onClick={handleButtonClick} size="sm">
             My Custom Action
           </Button>
         </div>

         {/* Table content */}
         <div style={{ flex: 1, overflow: 'hidden' }}>
           <TableNG
             data={data.series[0]}
             width={width}
             height={height - 50}
           />
         </div>
       </div>
     );
   };
   ```

4. **module.tsx:**
   ```tsx
   import { PanelPlugin } from '@grafana/data';
   import { CustomTablePanel } from './CustomTablePanel';

   export const plugin = new PanelPlugin(CustomTablePanel);
   ```

---

### Option 2: Use Data Links with Custom Actions

Grafana supports Data Links which can add clickable actions to cells without code changes.

**Configuration via UI:**
1. Edit your Table panel
2. Go to **Field overrides** or **All fields**
3. Add **Data links** configuration
4. Configure URL or onClick behavior

---

### Option 3: Use Cell Actions (Built-in Feature)

The Table panel already has cell actions support via `TableCellActions.tsx`. You can leverage:

- **Inspect cell value** - Built-in
- **Filter by value** - Built-in
- **Data links** - Configurable

---

### Option 4: Create an External Plugin (Standalone)

For production use, create a standalone Grafana plugin:

```bash
# Use Grafana plugin scaffolding
npx @grafana/create-plugin@latest

# Select "panel" type
# Follow the prompts
```

This creates a plugin in `grafana-plugins/` directory that can be:
- Installed separately
- Distributed via Grafana plugin marketplace
- Version controlled independently

---

## Where to Add Button in TablePanel.tsx (If Modifying Core)

If you need to modify the core Table panel, here are the key locations:

### 1. Panel Header Area
**File:** `public/app/plugins/panel/table/TablePanel.tsx`
**Location:** Inside the `render()` or return statement, before `<TableNG>` component

```tsx
// Around line 100-150 in TablePanel.tsx
return (
  <div>
    {/* Add button here for panel-level action */}
    <Button onClick={handleAction}>Action</Button>

    <TableNG ... />
  </div>
);
```

### 2. Per-Row Actions
**File:** `packages/grafana-ui/src/components/Table/TableNG/components/TableCellActions.tsx`
**Purpose:** Add action buttons that appear on cell hover

### 3. Column Header
**File:** `packages/grafana-ui/src/components/Table/TableNG/components/HeaderCell.tsx`
**Purpose:** Add button in column headers

### 4. Custom Cell Renderer
**File:** `packages/grafana-ui/src/components/Table/TableNG/Cells/renderers.tsx`
**Purpose:** Create a new cell type with embedded button

---

## Architecture Flow

```
TablePanel.tsx (Plugin Entry)
    │
    ├── Formats data
    ├── Handles frame selection
    │
    └── TableNG.tsx (Core Renderer)
            │
            ├── HeaderCell.tsx (Column headers)
            ├── renderers.tsx (Cell rendering)
            │       │
            │       └── AutoCell, ImageCell, ActionsCell, etc.
            │
            └── TableCellActions.tsx (Row actions)
```

---

## Recommended Approach Summary

| Approach | Pros | Cons |
|----------|------|------|
| **Custom Panel Plugin** | No core changes, maintainable, upgradeable | Requires plugin development |
| **Data Links** | Zero code, built-in | Limited to URL/link actions |
| **External Plugin** | Distributable, version controlled | More setup required |
| **Modify Core** | Direct access | Merge conflicts on upgrades |

**Recommendation:** Create a custom panel plugin that wraps TableNG component. This gives you full control while keeping Grafana core code untouched.

---

## Opening the Inspect Data Modal from a Button

Grafana uses the `PanelInspectDrawer` component to show the inspect modal. Here's how to trigger it from a custom button.

### Key Imports Required

```tsx
import { PanelInspectDrawer } from 'app/features/dashboard-scene/inspect/PanelInspectDrawer';
import { InspectTab } from 'app/features/inspector/types';
import { getDashboardSceneFor } from 'app/features/dashboard-scene/utils/utils';
```

### Available Inspect Tabs

The `InspectTab` enum (from `public/app/features/inspector/types.ts`) provides these options:

| Tab | Value | Description |
|-----|-------|-------------|
| `InspectTab.Data` | `'data'` | View raw data returned by queries |
| `InspectTab.Meta` | `'meta'` | Result metadata (when available) |
| `InspectTab.Error` | `'error'` | Error information |
| `InspectTab.Stats` | `'stats'` | Query statistics |
| `InspectTab.JSON` | `'json'` | Panel JSON configuration |
| `InspectTab.Query` | `'query'` | Query inspector |
| `InspectTab.Help` | `'help'` | Support and debugging info |

### How to Open the Inspect Modal

The pattern used in Grafana (see `public/app/features/dashboard-scene/scene/PanelMenuBehavior.tsx`):

```tsx
// Get the dashboard scene from the panel
const dashboard = getDashboardSceneFor(panel);

// Show the inspect drawer with Data tab
dashboard.showModal(
  new PanelInspectDrawer({
    panelRef: panel.getRef(),
    currentTab: InspectTab.Data
  })
);
```

### Complete Custom Panel Example with Inspect Button

```tsx
// CustomTablePanel.tsx
import React from 'react';
import { PanelProps } from '@grafana/data';
import { Button } from '@grafana/ui';
import { TableNG } from '@grafana/ui';
import { sceneGraph, VizPanel } from '@grafana/scenes';

// Internal Grafana imports (for custom plugins inside Grafana codebase)
import { PanelInspectDrawer } from 'app/features/dashboard-scene/inspect/PanelInspectDrawer';
import { InspectTab } from 'app/features/inspector/types';
import { getDashboardSceneFor } from 'app/features/dashboard-scene/utils/utils';

interface CustomTablePanelProps extends PanelProps {
  // If using scenes, you'll have access to the VizPanel
}

export const CustomTablePanel: React.FC<CustomTablePanelProps> = (props) => {
  const { data, width, height } = props;

  const handleInspectData = () => {
    // Method 1: If you have direct access to the VizPanel (scenes-based)
    // This is the pattern used in PanelMenuBehavior.tsx
    try {
      // Get the panel from the scene graph
      // Note: The exact method depends on how your panel is integrated
      const panel = props.panel as unknown as VizPanel; // Type depends on context

      if (panel && typeof panel.getRef === 'function') {
        const dashboard = getDashboardSceneFor(panel);
        dashboard.showModal(
          new PanelInspectDrawer({
            panelRef: panel.getRef(),
            currentTab: InspectTab.Data
          })
        );
      }
    } catch (error) {
      console.error('Could not open inspect drawer:', error);
    }
  };

  // Alternative: Open different inspect tabs
  const handleInspectQuery = () => {
    try {
      const panel = props.panel as unknown as VizPanel;
      if (panel && typeof panel.getRef === 'function') {
        const dashboard = getDashboardSceneFor(panel);
        dashboard.showModal(
          new PanelInspectDrawer({
            panelRef: panel.getRef(),
            currentTab: InspectTab.Query  // Opens Query tab instead
          })
        );
      }
    } catch (error) {
      console.error('Could not open inspect drawer:', error);
    }
  };

  const handleInspectJSON = () => {
    try {
      const panel = props.panel as unknown as VizPanel;
      if (panel && typeof panel.getRef === 'function') {
        const dashboard = getDashboardSceneFor(panel);
        dashboard.showModal(
          new PanelInspectDrawer({
            panelRef: panel.getRef(),
            currentTab: InspectTab.JSON  // Opens JSON tab
          })
        );
      }
    } catch (error) {
      console.error('Could not open inspect drawer:', error);
    }
  };

  return (
    <div style={{ width, height, display: 'flex', flexDirection: 'column' }}>
      {/* Button bar with inspect options */}
      <div style={{
        padding: '8px',
        borderBottom: '1px solid var(--border-weak)',
        display: 'flex',
        gap: '8px'
      }}>
        <Button onClick={handleInspectData} size="sm" variant="secondary">
          Inspect Data
        </Button>
        <Button onClick={handleInspectQuery} size="sm" variant="secondary">
          Inspect Query
        </Button>
        <Button onClick={handleInspectJSON} size="sm" variant="secondary">
          View JSON
        </Button>
      </div>

      {/* Table content */}
      <div style={{ flex: 1, overflow: 'hidden' }}>
        <TableNG
          data={data.series[0]}
          width={width}
          height={height - 50}
        />
      </div>
    </div>
  );
};
```

### Reference: How Grafana Does It Internally

From `public/app/features/dashboard-scene/scene/PanelMenuBehavior.tsx` (lines 437-483):

```tsx
function getInspectMenuItem(
  plugin: PanelPlugin | undefined,
  panel: VizPanel,
  dashboard: DashboardScene
): PanelMenuItem {
  const inspectSubMenu: PanelMenuItem[] = [];

  if (plugin && !plugin.meta.skipDataQuery) {
    inspectSubMenu.push({
      text: t('panel.header-menu.inspect-data', `Data`),
      onClick: (e) => {
        e.preventDefault();
        dashboard.showModal(
          new PanelInspectDrawer({
            panelRef: panel.getRef(),
            currentTab: InspectTab.Data
          })
        );
      },
    });

    if (dashboard instanceof DashboardScene && dashboard.state.meta.canEdit) {
      inspectSubMenu.push({
        text: t('panel.header-menu.query', `Query`),
        onClick: (e) => {
          e.preventDefault();
          dashboard.showModal(
            new PanelInspectDrawer({
              panelRef: panel.getRef(),
              currentTab: InspectTab.Query
            })
          );
        },
      });
    }
  }

  inspectSubMenu.push({
    text: t('panel.header-menu.inspect-json', `Panel JSON`),
    onClick: (e) => {
      e.preventDefault();
      dashboard.showModal(
        new PanelInspectDrawer({
          panelRef: panel.getRef(),
          currentTab: InspectTab.JSON
        })
      );
    },
  });

  return {
    text: t('panel.header-menu.inspect', `Inspect`),
    iconClassName: 'info-circle',
    shortcut: 'i',
    onClick: (e) => {
      if (!e.isDefaultPrevented()) {
        dashboard.showModal(
          new PanelInspectDrawer({
            panelRef: panel.getRef(),
            currentTab: InspectTab.Data
          })
        );
      }
    },
    subMenu: inspectSubMenu.length > 0 ? inspectSubMenu : undefined,
  };
}
```

### Key Points

1. **Get the dashboard scene**: Use `getDashboardSceneFor(panel)` to get the parent dashboard
2. **Get panel reference**: Use `panel.getRef()` to get a reference to the panel
3. **Create the drawer**: Instantiate `new PanelInspectDrawer({ panelRef, currentTab })`
4. **Show the modal**: Call `dashboard.showModal(drawer)` to display it

### File Locations for Reference

| File | Purpose |
|------|---------|
| `public/app/features/dashboard-scene/scene/PanelMenuBehavior.tsx` | Contains menu behavior with inspect modal examples |
| `public/app/features/dashboard-scene/inspect/PanelInspectDrawer.tsx` | The drawer component itself |
| `public/app/features/inspector/types.ts` | `InspectTab` enum definition |
| `public/app/features/dashboard-scene/utils/utils.ts` | `getDashboardSceneFor` utility |

---

## Implemented: Table Export Button (US40)

A table export button feature has been implemented that adds an "Export" button to the Table panel header. When clicked, it opens the Inspect Data drawer where users can download data as CSV or Excel.

### Feature Flag

The feature is controlled by the `ENABLE_TABLE_EXPORT_BUTTON` feature flag.

**Feature Flag Constant:** `FEATURE_ENABLE_TABLE_EXPORT_BUTTON`

### Files Modified/Created

| File | Type | Purpose |
|------|------|---------|
| `addon-alpha/us40/TableExportButton.tsx` | Created | Main export button component and logic |
| `addon-alpha/us40/DataExportDrawer.tsx` | Created | Simplified drawer showing only Data tab (for kiosk mode) |
| `public/app/core/constants/featureFlags.ts` | Modified | Added `ENABLE_TABLE_EXPORT_BUTTON` constant |
| `public/app/plugins/panel/table/TablePanel.tsx` | Modified | Integrated the export button |

### How It Works

1. **Feature Flag Check**: The `isTableExportButtonEnabled()` function checks if the feature is enabled
2. **Button Rendering**: If enabled, an "Export" button appears in the Table panel header
3. **Dashboard Access**: Uses `getDashboardScenePageStateManager()` to access the current dashboard scene
4. **Panel Lookup**: Finds the VizPanel by traversing the scene graph using the panel ID
5. **Drawer Opening**: Opens the `DataExportDrawer` which shows only the Data tab (optimized for kiosk mode)

### Kiosk Mode Optimization

The `DataExportDrawer` is a simplified version of the standard `PanelInspectDrawer`:
- **No tabs bar**: Only shows the Data tab content directly
- **Clean title**: Shows "Export Data: [Panel Title]" instead of "Inspect: [Panel Title]"
- **Focused UI**: Users see only the CSV/Excel export options without other inspect features

### Code Structure

```
addon-alpha/us40/
├── TableExportButton.tsx        # Export button component
├── DataExportDrawer.tsx         # Simplified drawer with only Data tab
├── tableHelper.ts               # Existing table header centering helper
└── table-header-vertical-center.md  # Documentation
```

### Usage

The button is automatically added to all Table panels when the feature flag is enabled. Users can:
1. Click the "Export" button in the Table panel
2. The Inspect Data drawer opens
3. Click "Download CSV" to export data
4. Toggle "Excel compatibility" for Excel-formatted CSV

### Technical Implementation

```tsx
// Open inspect data drawer programmatically
import { openInspectDataDrawer } from 'addon-alpha/us40/TableExportButton';

// Call with panel ID
openInspectDataDrawer(panelId);
```

The implementation:
- Uses the `getDashboardScenePageStateManager()` to get the dashboard
- Searches the scene graph to find the VizPanel by ID
- Creates a `DataExportDrawer` instance (simplified drawer with only Data tab)
- Calls `dashboard.showModal()` to display the drawer

### DataExportDrawer vs PanelInspectDrawer

| Feature | DataExportDrawer | PanelInspectDrawer |
|---------|------------------|-------------------|
| Tabs shown | Data only | Data, Stats, Query, JSON, etc. |
| Tabs bar | Hidden | Visible |
| Title | "Export Data: ..." | "Inspect: ..." |
| Use case | Kiosk mode / Export only | Full panel inspection |
