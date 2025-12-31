import React from 'react';
import { 
  ZoomIn, 
  ZoomOut, 
  Maximize2, 
  RotateCcw, 
  Moon, 
  Sun,
  Download,
  Edit3,
  Menu,
  Plus,
  Image as ImageIcon
} from 'lucide-react';

export default function Controls({ 
  onZoomIn, 
  onZoomOut, 
  onFitView, 
  onResetView,
  isDark,
  onToggleDark,
  onExport,
  onDownloadImage,
  onToggleEdit,
  isEditing,
  onToggleMenu,
  showMenu,
  onAddNode
}) {
  const bgClass = isDark 
    ? 'bg-gray-800 border-gray-700' 
    : 'bg-white border-gray-200';
  const buttonClass = isDark
    ? 'hover:bg-gray-700 text-gray-200'
    : 'hover:bg-gray-100 text-gray-700';

  return (
    <div className={`controls ${bgClass} border-b shadow-lg`}>
      <div className="flex items-center justify-between p-3">
        <div className="flex items-center gap-2">
          <button
            onClick={onToggleMenu}
            className={`p-2 rounded-lg transition-colors ${buttonClass}`}
            aria-label="Toggle menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-bold">Interactive Mindmap</h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onZoomIn}
            className={`p-2 rounded-lg transition-colors ${buttonClass}`}
            aria-label="Zoom in"
            title="Zoom In"
          >
            <ZoomIn className="w-5 h-5" />
          </button>
          <button
            onClick={onZoomOut}
            className={`p-2 rounded-lg transition-colors ${buttonClass}`}
            aria-label="Zoom out"
            title="Zoom Out"
          >
            <ZoomOut className="w-5 h-5" />
          </button>
          <button
            onClick={onFitView}
            className={`p-2 rounded-lg transition-colors ${buttonClass}`}
            aria-label="Fit to view"
            title="Fit to View"
          >
            <Maximize2 className="w-5 h-5" />
          </button>
          <button
            onClick={onResetView}
            className={`p-2 rounded-lg transition-colors ${buttonClass}`}
            aria-label="Reset view"
            title="Reset View"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
          <div className="w-px h-6 bg-gray-300 dark:bg-gray-600 mx-1" />
          <button
            onClick={onAddNode}
            className={`p-2 rounded-lg transition-colors bg-primary-500 text-white hover:bg-primary-600`}
            aria-label="Add node"
            title="Add New Node"
          >
            <Plus className="w-5 h-5" />
          </button>
          <button
            onClick={onToggleEdit}
            className={`p-2 rounded-lg transition-colors ${isEditing ? 'bg-primary-500 text-white' : buttonClass}`}
            aria-label="Toggle edit mode"
            title="Edit Mode"
          >
            <Edit3 className="w-5 h-5" />
          </button>
          <button
            onClick={onExport}
            className={`p-2 rounded-lg transition-colors ${buttonClass}`}
            aria-label="Export JSON"
            title="Export JSON Data"
          >
            <Download className="w-5 h-5" />
          </button>
          <button
            onClick={onDownloadImage}
            className={`p-2 rounded-lg transition-colors ${buttonClass}`}
            aria-label="Download Image"
            title="Download Mindmap as Image"
          >
            <ImageIcon className="w-5 h-5" />
          </button>
          <button
            onClick={onToggleDark}
            className={`p-2 rounded-lg transition-colors ${buttonClass}`}
            aria-label="Toggle dark mode"
            title="Dark Mode"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </div>
  );
}

