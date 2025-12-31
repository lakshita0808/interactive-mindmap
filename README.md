# Interactive Mindmap UI

A feature-rich, data-driven interactive mindmap visualization built with React, ReactFlow, and Tailwind CSS. This application allows users to create, edit, delete, and explore hierarchical mindmaps with an intuitive interface.

## Features

### Core Functionality

- **Data-Driven Rendering**: Entire mindmap is generated from JSON data - no hardcoding
- **Interactive Nodes**: Click, hover, expand/collapse functionality
- **Pan & Zoom**: Smooth navigation through large graphs with mouse and touch support
- **Node Selection**: Click nodes to view detailed information in side panel
- **Expand/Collapse**: Double-click nodes to expand or collapse branches
- **Drill Down/Up**: Navigate through hierarchical data seamlessly
- **Fit to View**: Auto-fit mindmap to viewport with one click
- **Hover Interactions**: Show summaries and contextual information on hover
- **Node Highlighting**: Related nodes and edges highlighted on selection

### Node Management

- **Add Nodes**: Create new nodes directly in the UI with a comprehensive form
- **Edit Nodes**: Update node properties (label, summary, description, category) inline
- **Delete Nodes**: Remove nodes with confirmation dialog and cascading delete warnings
- **Category-Based Styling**: Different colors and icons for different node categories

### Export & Download

- **Export JSON**: Download mindmap data as JSON file
- **Download Image**: Export mindmap as high-quality PNG image
- **Timestamped Files**: Automatic filename generation with timestamps

### UI/UX Features

- **Dark/Light Mode**: Toggle between themes with localStorage persistence
- **Responsive Design**: Works on different screen sizes
- **Mini Map**: Overview of entire mindmap for quick navigation
- **Smooth Animations**: Transitions and hover effects throughout
- **Accessible**: Keyboard navigation and ARIA labels

## Technologies Used

- **React 18**: Modern UI framework for building component-based interfaces
- **ReactFlow 11**: Powerful graph visualization library for React
- **Tailwind CSS 3**: Utility-first CSS framework for rapid UI development
- **Vite**: Fast build tool and development server
- **Lucide React**: Beautiful icon library
- **html2canvas**: Library for exporting mindmap as images

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd interactive-mindmap
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:3000`

4. Build for production:
```bash
npm run build
```

5. Preview production build:
```bash
npm run preview
```

## Project Structure

```
interactive-mindmap/
├── src/
│   ├── components/
│   │   ├── Mindmap.jsx          # Main mindmap component with ReactFlow
│   │   ├── CustomNode.jsx        # Custom node component with styling
│   │   ├── NodePanel.jsx         # Side panel for node details
│   │   ├── Controls.jsx          # Control toolbar
│   │   ├── AddNodeModal.jsx      # Modal for adding new nodes
│   │   ├── EditNodeModal.jsx     # Modal for editing nodes
│   │   └── DeleteNodeModal.jsx   # Modal for deleting nodes
│   ├── data/
│   │   └── mindmapData.json      # Mindmap data (data-driven!)
│   ├── utils/
│   │   ├── mindmapUtils.js       # Utility functions for data processing
│   │   └── imageExport.js         # Image export functionality
│   ├── App.jsx                    # Main app component
│   ├── main.jsx                   # Entry point
│   └── index.css                  # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## Data Structure

The mindmap is completely data-driven. Update `src/data/mindmapData.json` to change the visualization without modifying any UI code.

### JSON Structure

```json
{
  "root": {
    "id": "unique-id",
    "label": "Node Label",
    "description": "Detailed description shown in side panel",
    "summary": "Quick summary shown on hover",
    "category": "category-type",
    "children": [
      {
        "id": "child-id",
        "label": "Child Node",
        "description": "Child description",
        "summary": "Child summary",
        "category": "concept",
        "children": []
      }
    ]
  }
}
```

### Supported Categories

- `root` - Root node (blue gradient)
- `markup` - HTML/markup (orange gradient)
- `styling` - CSS/styling (pink gradient)
- `language` - Programming languages (yellow gradient)
- `framework` - Frameworks (purple gradient)
- `tool` - Development tools (gray gradient)
- `concept` - Concepts (blue gradient)
- `feature` - Features (green gradient)
- `technique` - Techniques (cyan gradient)
- `default` - Default category (blue gradient)

## Usage

### Interactions

- **Click Node**: Select node and view details in side panel
- **Double-Click Node**: Expand/collapse node branches
- **Hover Node**: See quick summary tooltip
- **Click Pane**: Deselect current node
- **Drag**: Pan the mindmap around
- **Scroll**: Zoom in/out (or use controls)
- **Toolbar Buttons**: Use toolbar buttons for zoom, fit view, etc.

### Controls

- **Zoom In**: Increase zoom level
- **Zoom Out**: Decrease zoom level
- **Fit to View**: Auto-fit entire mindmap to viewport
- **Reset View**: Return to default position and zoom
- **Add Node**: Open modal to add new node
- **Edit Mode**: Toggle edit mode (UI ready for future implementation)
- **Export JSON**: Download current mindmap data as JSON
- **Download Image**: Export mindmap as PNG image
- **Dark Mode**: Toggle between light and dark themes

### Adding Nodes

1. Click the "Add Node" button in the toolbar (or select a node and click the "+" button in the side panel)
2. Fill in the form:
   - Label (required)
   - Summary (required)
   - Description (optional)
   - Category (select from grid)
3. Click "Add Node"
4. The new node appears immediately in the mindmap

### Editing Nodes

1. Select a node by clicking on it
2. Click the edit icon (pencil) in the side panel
3. Modify the fields in the edit modal
4. Click "Save Changes"
5. Changes are reflected immediately in the mindmap

### Deleting Nodes

1. Select a node by clicking on it
2. Click the delete icon (trash) in the side panel
3. Review the confirmation dialog
4. Click "Delete Node" to confirm
5. The node and all its children are removed

**Note**: Root node cannot be deleted.

## Customization

### Adding New Nodes via JSON

Simply add to the JSON file:

```json
{
  "id": "new-node",
  "label": "New Node",
  "description": "Description here",
  "summary": "Summary here",
  "category": "concept",
  "children": []
}
```

The node will automatically appear in the mindmap!

### Styling

- **Colors**: Edit `categoryColors` object in `src/components/CustomNode.jsx`
- **Icons**: Edit `categoryIcons` object in `src/components/CustomNode.jsx`
- **Theme**: Modify Tailwind config in `tailwind.config.js`
- **Global Styles**: Update `src/index.css`

## Architecture

### Component Hierarchy

```
App
├── Controls (Toolbar)
├── Mindmap (ReactFlow wrapper)
│   └── CustomNode (Node rendering)
├── NodePanel (Side panel)
├── AddNodeModal
├── EditNodeModal
└── DeleteNodeModal
```

### State Management

- React hooks (`useState`, `useCallback`, `useMemo`)
- ReactFlow's built-in state management
- Local storage for theme preference
- Component-level state for UI interactions

### Key Functions

- `convertDataToNodes()`: Transforms JSON to ReactFlow format
- `findNodeById()`: Searches data structure for specific node
- `getRelatedNodeIds()`: Finds parent and children of a node
- `addNodeToData()`: Adds new node to data structure
- `updateNodeInData()`: Updates node properties
- `removeNodeFromData()`: Removes node from data structure
- `loadMindmapData()`: Fetches and loads JSON data
- `exportMindmapAsImage()`: Exports mindmap as PNG image

## Development

### Available Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run preview`: Preview production build
- `npm run lint`: Run ESLint

### Code Style

- ES6+ JavaScript
- React functional components with hooks
- Tailwind CSS for styling
- ESLint for code quality
