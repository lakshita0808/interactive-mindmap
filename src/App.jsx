import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ReactFlowProvider, useReactFlow } from 'reactflow';
import { loadMindmapData, addNodeToData, removeNodeFromData, updateNodeInData, findNodeById, countChildren } from './utils/mindmapUtils';
import { exportMindmapAsImage } from './utils/imageExport';
import Mindmap from './components/Mindmap';
import NodePanel from './components/NodePanel';
import Controls from './components/Controls';
import AddNodeModal from './components/AddNodeModal';
import DeleteNodeModal from './components/DeleteNodeModal';
import EditNodeModal from './components/EditNodeModal';

function AppContent() {
  const [data, setData] = useState(null);
  const [selectedNode, setSelectedNode] = useState(null);
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('darkMode') === 'true' || 
           (localStorage.getItem('darkMode') === null && 
            window.matchMedia('(prefers-color-scheme: dark)').matches);
  });
  const [isEditing, setIsEditing] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showAddNodeModal, setShowAddNodeModal] = useState(false);
  const [showDeleteNodeModal, setShowDeleteNodeModal] = useState(false);
  const [showEditNodeModal, setShowEditNodeModal] = useState(false);
  const [nodeToDelete, setNodeToDelete] = useState(null);
  const [nodeToEdit, setNodeToEdit] = useState(null);
  const [forceExpandNode, setForceExpandNode] = useState(null);
  const mindmapContainerRef = useRef(null);
  const { fitView, zoomIn, zoomOut, setCenter } = useReactFlow();

  // Load data on mount
  useEffect(() => {
    loadMindmapData().then(setData);
  }, []);

  // Apply dark mode class
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', isDark.toString());
  }, [isDark]);

  const handleNodeSelect = useCallback((node) => {
    setSelectedNode(node);
  }, []);

  const handleNodeDeselect = useCallback(() => {
    setSelectedNode(null);
  }, []);

  const handleZoomIn = useCallback(() => {
    zoomIn();
  }, [zoomIn]);

  const handleZoomOut = useCallback(() => {
    zoomOut();
  }, [zoomOut]);

  const handleFitView = useCallback(() => {
    fitView({ padding: 0.2, duration: 800 });
  }, [fitView]);

  const handleResetView = useCallback(() => {
    setCenter(0, 0, { zoom: 0.8, duration: 800 });
  }, [setCenter]);

  const handleToggleDark = useCallback(() => {
    setIsDark(prev => !prev);
  }, []);

  const handleExport = useCallback(() => {
    if (!data) return;
    
    const dataStr = JSON.stringify({ root: data }, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'mindmap-data.json';
    link.click();
    URL.revokeObjectURL(url);
  }, [data]);

  const handleDownloadImage = useCallback(async () => {
    if (!mindmapContainerRef.current) {
      console.error('Mindmap container not found');
      return;
    }

    try {
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
      const filename = `mindmap-${timestamp}.png`;
      
      await exportMindmapAsImage(mindmapContainerRef.current, filename, {
        isDark,
        scale: 2, // High quality
      });
    } catch (error) {
      console.error('Error downloading image:', error);
      alert('Failed to download mindmap image. Please try again.');
    }
  }, [isDark]);

  const handleToggleEdit = useCallback(() => {
    setIsEditing(prev => !prev);
  }, []);

  const handleToggleMenu = useCallback(() => {
    setShowMenu(prev => !prev);
  }, []);

  const handleAddNode = useCallback(() => {
    setShowAddNodeModal(true);
  }, []);

  const handleCloseAddNodeModal = useCallback(() => {
    setShowAddNodeModal(false);
  }, []);

  const handleNodeAdded = useCallback((newNode, parentNode) => {
    if (!data) return;
    
    const updatedData = addNodeToData(data, newNode, parentNode);
    setData(updatedData);
    
    // Auto-expand parent node so the new child is visible
    if (parentNode) {
      setForceExpandNode(parentNode.id);
      // Reset after a short delay
      setTimeout(() => setForceExpandNode(null), 100);
    }
  }, [data]);

  const handleDeleteNode = useCallback((node) => {
    if (!node || !data) return;
    
    // Check if it's the root node
    if (node.id === data.id) {
      alert('Cannot delete the root node!');
      return;
    }
    
    // Get the full node data to show children count
    const fullNodeData = findNodeById(data, node.id);
    const directChildCount = fullNodeData?.children?.length || 0;
    const totalChildCount = fullNodeData ? countChildren(fullNodeData) : 0;
    
    // Create a node object with children count for the modal
    const nodeWithChildrenInfo = {
      ...node,
      data: {
        ...node.data,
        childrenCount: totalChildCount,
        directChildCount,
        hasChildren: directChildCount > 0,
      }
    };
    
    setNodeToDelete(nodeWithChildrenInfo);
    setShowDeleteNodeModal(true);
  }, [data]);

  const handleConfirmDelete = useCallback(() => {
    if (!nodeToDelete || !data) return;
    
    const updatedData = removeNodeFromData(data, nodeToDelete.id);
    
    if (updatedData) {
      setData(updatedData);
      // Deselect the deleted node
      setSelectedNode(null);
    } else {
      alert('Error: Cannot delete this node.');
    }
    
    setNodeToDelete(null);
  }, [nodeToDelete, data]);

  const handleCloseDeleteModal = useCallback(() => {
    setShowDeleteNodeModal(false);
    setNodeToDelete(null);
  }, []);

  const handleEditNode = useCallback((node) => {
    if (!node) return;
    setNodeToEdit(node);
    setShowEditNodeModal(true);
  }, []);

  const handleCloseEditModal = useCallback(() => {
    setShowEditNodeModal(false);
    setNodeToEdit(null);
  }, []);

  const handleNodeUpdated = useCallback((updatedNode) => {
    if (!data || !updatedNode) return;

    // Extract the updates from the node data
    const updates = {
      label: updatedNode.data.label,
      description: updatedNode.data.description,
      summary: updatedNode.data.summary,
      category: updatedNode.data.category,
    };

    const updatedData = updateNodeInData(data, updatedNode.id, updates);
    
    if (updatedData) {
      setData(updatedData);
      
      // Update selected node if it's the one being edited
      if (selectedNode && selectedNode.id === updatedNode.id) {
        setSelectedNode(updatedNode);
      }
    }
  }, [data, selectedNode]);

  // Check if selected node is root
  const isRootNode = selectedNode && data && selectedNode.id === data.id;

  if (!data) {
    return (
      <div className={`w-screen h-screen flex items-center justify-center ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p className={isDark ? 'text-gray-300' : 'text-gray-600'}>Loading mindmap...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`app ${isDark ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
      <Controls
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onFitView={handleFitView}
        onResetView={handleResetView}
        isDark={isDark}
        onToggleDark={handleToggleDark}
        onExport={handleExport}
        onDownloadImage={handleDownloadImage}
        onToggleEdit={handleToggleEdit}
        isEditing={isEditing}
        onToggleMenu={handleToggleMenu}
        showMenu={showMenu}
        onAddNode={handleAddNode}
      />
      <div className="flex" style={{ height: 'calc(100vh - 60px)' }}>
        <div className="flex-1 relative" ref={mindmapContainerRef}>
          <Mindmap
            data={data}
            selectedNode={selectedNode}
            onNodeSelect={handleNodeSelect}
            onNodeDeselect={handleNodeDeselect}
            isDark={isDark}
            forceExpandNode={forceExpandNode}
          />
        </div>
        {selectedNode && (
          <div className="w-80">
            <NodePanel
              selectedNode={selectedNode}
              onClose={handleNodeDeselect}
              isDark={isDark}
              onAddChildNode={handleAddNode}
              onEditNode={handleEditNode}
              onDeleteNode={handleDeleteNode}
              isRootNode={isRootNode}
            />
          </div>
        )}
      </div>
      <AddNodeModal
        isOpen={showAddNodeModal}
        onClose={handleCloseAddNodeModal}
        onAdd={handleNodeAdded}
        parentNode={selectedNode}
        isDark={isDark}
      />
      <DeleteNodeModal
        isOpen={showDeleteNodeModal}
        onClose={handleCloseDeleteModal}
        onConfirm={handleConfirmDelete}
        nodeToDelete={nodeToDelete}
        isDark={isDark}
      />
      <EditNodeModal
        isOpen={showEditNodeModal}
        onClose={handleCloseEditModal}
        onSave={handleNodeUpdated}
        node={nodeToEdit}
        isDark={isDark}
      />
    </div>
  );
}

export default function App() {
  return (
    <ReactFlowProvider>
      <AppContent />
    </ReactFlowProvider>
  );
}

