import React from 'react';
import { X, AlertTriangle, Trash2 } from 'lucide-react';

export default function DeleteNodeModal({ 
  isOpen, 
  onClose, 
  onConfirm, 
  nodeToDelete,
  isDark 
}) {
  if (!isOpen || !nodeToDelete) return null;

  const overlayClass = isDark ? 'bg-black/70' : 'bg-black/50';
  const bgClass = isDark ? 'bg-gray-800' : 'bg-white';
  const textClass = isDark ? 'text-gray-100' : 'text-gray-900';
  const descClass = isDark ? 'text-gray-300' : 'text-gray-600';
  const buttonDangerClass = 'bg-red-500 hover:bg-red-600 text-white';
  const buttonCancelClass = isDark
    ? 'bg-gray-700 hover:bg-gray-600 text-gray-200'
    : 'bg-gray-200 hover:bg-gray-300 text-gray-800';

  // Get children count - check both direct children and nested
  const hasChildren = nodeToDelete.data?.hasChildren || false;
  const directChildCount = nodeToDelete.data?.directChildCount || 0;
  const totalChildCount = nodeToDelete.data?.childrenCount || directChildCount;

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center ${overlayClass}`}
      onClick={onClose}
    >
      <div 
        className={`${bgClass} ${textClass} rounded-lg shadow-2xl w-full max-w-md mx-4 transform transition-all`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold flex items-center gap-2 text-red-500">
            <AlertTriangle className="w-5 h-5" />
            Delete Node
          </h2>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-red-100 dark:bg-red-900/20 rounded-lg">
              <Trash2 className="w-6 h-6 text-red-500" />
            </div>
            <div className="flex-1">
              <p className={`${textClass} font-medium mb-1`}>
                Are you sure you want to delete this node?
              </p>
              <p className={`${descClass} text-sm`}>
                This action cannot be undone.
              </p>
            </div>
          </div>

          <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-700/50' : 'bg-gray-50'}`}>
            <div className="space-y-2">
              <div>
                <span className="text-sm font-medium text-gray-500">Node:</span>
                <p className={`${textClass} font-semibold`}>
                  {nodeToDelete.data?.label || 'Unknown'}
                </p>
              </div>
              {hasChildren && (
                <div className="mt-2 p-2 bg-yellow-100 dark:bg-yellow-900/20 rounded border border-yellow-300 dark:border-yellow-700">
                  <p className="text-sm text-yellow-800 dark:text-yellow-200 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    <span>
                      <strong>Warning:</strong> This node has {totalChildCount > 0 ? `${totalChildCount} child node${totalChildCount !== 1 ? 's' : ''}` : 'child nodes'}. 
                      Deleting it will also delete all its children.
                    </span>
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className={`flex-1 px-4 py-2 rounded-lg transition-colors font-medium ${buttonCancelClass}`}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                onConfirm();
                onClose();
              }}
              className={`flex-1 px-4 py-2 rounded-lg transition-colors font-medium ${buttonDangerClass}`}
            >
              <span className="flex items-center justify-center gap-2">
                <Trash2 className="w-4 h-4" />
                Delete Node
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

