import React, { 
  useCallback, 
  useMemo, 
  useState, 
  useEffect, 
  useRef 
} from 'react';
import ReactFlow, {
  Background,
  Controls as ReactFlowControls,
  MiniMap,
  useNodesState,
  useEdgesState,
  addEdge,
  useReactFlow,
  Panel,
} from 'reactflow';
import 'reactflow/dist/style.css';
import CustomNode from './CustomNode';
import { convertDataToNodes, findNodeById, getRelatedNodeIds } from '../utils/mindmapUtils';

const nodeTypes = {
  custom: CustomNode,
};

export default function Mindmap({ 
  data, 
  selectedNode, 
  onNodeSelect, 
  onNodeDeselect,
  isDark,
  forceExpandNode
}) {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [expandedNodes, setExpandedNodes] = useState(new Set());
  const [highlightedNodes, setHighlightedNodes] = useState(new Set());
  const [highlightedEdges, setHighlightedEdges] = useState(new Set());
  const dataRef = useRef(data);

  const { fitView, zoomIn, zoomOut, setCenter } = useReactFlow();

  // Update data ref when data changes
  useEffect(() => {
    dataRef.current = data;
  }, [data]);

  // Handle forced node expansion (when a child is added)
  useEffect(() => {
    if (forceExpandNode) {
      setExpandedNodes(prev => new Set([...prev, forceExpandNode]));
    }
  }, [forceExpandNode]);

  // Convert data to nodes and edges
  useEffect(() => {
    if (data) {
      const result = convertDataToNodes(data, { x: 0, y: 0 }, 0, null, expandedNodes);
      setNodes(result.nodes);
      setEdges(result.edges);
    }
  }, [data, expandedNodes, setNodes, setEdges]);

  // Handle node click
  const onNodeClick = useCallback((event, node) => {
    onNodeSelect(node);
    
    // Highlight related nodes
    if (dataRef.current) {
      const relatedIds = getRelatedNodeIds(dataRef.current, node.id);
      setHighlightedNodes(new Set(relatedIds));
      
      // Highlight edges
      const relatedEdges = edges
        .filter(edge => 
          relatedIds.includes(edge.source) || relatedIds.includes(edge.target)
        )
        .map(edge => edge.id);
      setHighlightedEdges(new Set(relatedEdges));
    }
  }, [onNodeSelect, edges]);

  // Handle pane click to deselect
  const onPaneClick = useCallback(() => {
    onNodeDeselect();
    setHighlightedNodes(new Set());
    setHighlightedEdges(new Set());
  }, [onNodeDeselect]);

  // Handle node double click to expand/collapse
  const onNodeDoubleClick = useCallback((event, node) => {
    const nodeData = findNodeById(dataRef.current, node.id);
    if (nodeData?.children && nodeData.children.length > 0) {
      setExpandedNodes(prev => {
        const next = new Set(prev);
        if (next.has(node.id)) {
          next.delete(node.id);
        } else {
          next.add(node.id);
        }
        return next;
      });
    }
  }, []);

  // Handle edge click
  const onEdgeClick = useCallback((event, edge) => {
    setHighlightedEdges(new Set([edge.id]));
  }, []);

  // Update edge styles based on highlighting
  const styledEdges = useMemo(() => {
    return edges.map(edge => ({
      ...edge,
      style: {
        ...edge.style,
        stroke: highlightedEdges.has(edge.id) 
          ? '#0ea5e9' 
          : (isDark ? '#64748b' : '#94a3b8'),
        strokeWidth: highlightedEdges.has(edge.id) ? 3 : 2,
      },
      animated: highlightedEdges.has(edge.id),
    }));
  }, [edges, highlightedEdges, isDark]);

  // Update node styles based on highlighting
  const styledNodes = useMemo(() => {
    return nodes.map(node => ({
      ...node,
      selected: selectedNode?.id === node.id,
      style: {
        ...node.style,
        opacity: highlightedNodes.size === 0 || highlightedNodes.has(node.id) ? 1 : 0.3,
      },
    }));
  }, [nodes, highlightedNodes, selectedNode]);

  return (
    <div className="mindmap-container" style={{ width: '100%', height: '100%' }}>
      <ReactFlow
        nodes={styledNodes}
        edges={styledEdges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        onNodeDoubleClick={onNodeDoubleClick}
        onEdgeClick={onEdgeClick}
        nodeTypes={nodeTypes}
        fitView
        minZoom={0.1}
        maxZoom={2}
        defaultViewport={{ x: 0, y: 0, zoom: 0.8 }}
        attributionPosition="bottom-left"
      >
        <Background 
          color={isDark ? '#374151' : '#e5e7eb'} 
          gap={20} 
          size={1}
        />
        <MiniMap
          nodeColor={isDark ? '#1f2937' : '#f3f4f6'}
          maskColor={isDark ? 'rgba(0, 0, 0, 0.5)' : 'rgba(255, 255, 255, 0.5)'}
          style={{
            backgroundColor: isDark ? '#111827' : '#ffffff',
            border: `1px solid ${isDark ? '#374151' : '#e5e7eb'}`,
          }}
        />
      </ReactFlow>
    </div>
  );
}

