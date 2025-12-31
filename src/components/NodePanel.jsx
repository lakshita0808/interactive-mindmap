import React from 'react';
import { X, FileText, Tag, Layers, Plus, Trash2, Edit } from 'lucide-react';

export default function NodePanel({ selectedNode, onClose, isDark, onAddChildNode, onDeleteNode, onEditNode, isRootNode }) {
  if (!selectedNode) return null;

  const bgClass = isDark 
    ? 'bg-gray-800 border-gray-700' 
    : 'bg-white border-gray-200';
  const textClass = isDark ? 'text-gray-100' : 'text-gray-900';
  const descClass = isDark ? 'text-gray-300' : 'text-gray-600';
  const categoryClass = isDark ? 'bg-gray-700' : 'bg-gray-100';

  return (
    <div className={`node-panel ${bgClass} border-l shadow-2xl ${textClass}`}>
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <FileText className="w-5 h-5" />
          Node Details
        </h2>
        <div className="flex items-center gap-2">
          {onAddChildNode && (
            <button
              onClick={() => onAddChildNode(selectedNode)}
              className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              aria-label="Add child node"
              title="Add Child Node"
            >
              <Plus className="w-5 h-5" />
            </button>
          )}
          {onEditNode && (
            <button
              onClick={() => onEditNode(selectedNode)}
              className="p-1 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/20 text-blue-500 hover:text-blue-600 transition-colors"
              aria-label="Edit node"
              title="Edit Node"
            >
              <Edit className="w-5 h-5" />
            </button>
          )}
          {onDeleteNode && !isRootNode && (
            <button
              onClick={() => onDeleteNode(selectedNode)}
              className="p-1 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/20 text-red-500 hover:text-red-600 transition-colors"
              aria-label="Delete node"
              title="Delete Node"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="Close panel"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="p-4 space-y-4 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 80px)' }}>
        <div>
          <h3 className="text-2xl font-bold mb-2">{selectedNode.data.label}</h3>
          <div className="flex items-center gap-2 mb-4">
            <Tag className="w-4 h-4" />
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${categoryClass}`}>
              {selectedNode.data.category}
            </span>
            <span className="text-sm text-gray-500">
              Level {selectedNode.data.level || 0}
            </span>
          </div>
        </div>

        {selectedNode.data.summary && (
          <div>
            <h4 className="font-semibold mb-2 flex items-center gap-2">
              <Layers className="w-4 h-4" />
              Summary
            </h4>
            <p className={descClass}>{selectedNode.data.summary}</p>
          </div>
        )}

        {selectedNode.data.description && (
          <div>
            <h4 className="font-semibold mb-2">Description</h4>
            <p className={descClass}>{selectedNode.data.description}</p>
          </div>
        )}

        <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="text-sm space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-500">Node ID:</span>
              <span className="font-mono text-xs">{selectedNode.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Position:</span>
              <span className="font-mono text-xs">
                ({Math.round(selectedNode.position.x)}, {Math.round(selectedNode.position.y)})
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

