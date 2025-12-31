/**
 * Converts hierarchical JSON data to ReactFlow nodes and edges
 */
export function convertDataToNodes(data, position = { x: 0, y: 0 }, level = 0, parentId = null, expandedNodes = new Set()) {
  const nodes = [];
  const edges = [];
  
  if (!data) return { nodes, edges };
  
  const isExpanded = expandedNodes.has(data.id) || level < 2; // Auto-expand first 2 levels
  
  const node = {
    id: data.id,
    type: 'custom',
    position,
    data: {
      label: data.label,
      description: data.description || '',
      summary: data.summary || '',
      category: data.category || 'default',
      level,
      isExpanded,
      hasChildren: data.children && data.children.length > 0,
    },
  };
  
  nodes.push(node);
  
  // Add edge from parent if exists
  if (parentId) {
    edges.push({
      id: `e${parentId}-${data.id}`,
      source: parentId,
      target: data.id,
      type: 'smoothstep',
      animated: false,
      style: { strokeWidth: 2 },
    });
  }
  
  // Process children if node is expanded
  if (data.children && data.children.length > 0 && isExpanded) {
    const childCount = data.children.length;
    const spacing = 250;
    const startX = position.x - ((childCount - 1) * spacing) / 2;
    const yOffset = 180;
    
    data.children.forEach((child, index) => {
      const childPosition = {
        x: startX + (index * spacing),
        y: position.y + yOffset,
      };
      
      const childResult = convertDataToNodes(
        child,
        childPosition,
        level + 1,
        data.id,
        expandedNodes
      );
      
      nodes.push(...childResult.nodes);
      edges.push(...childResult.edges);
    });
  }
  
  return { nodes, edges };
}

/**
 * Loads and processes mindmap data from JSON
 * Vite supports direct JSON imports
 */
import mindmapData from '../data/mindmapData.json';

export function loadMindmapData() {
  try {
    return Promise.resolve(mindmapData.root);
  } catch (error) {
    console.error('Error loading mindmap data:', error);
    return Promise.resolve(null);
  }
}

/**
 * Finds a node in the data structure by ID
 */
export function findNodeById(data, id) {
  if (!data) return null;
  if (data.id === id) return data;
  
  if (data.children) {
    for (const child of data.children) {
      const found = findNodeById(child, id);
      if (found) return found;
    }
  }
  
  return null;
}

/**
 * Gets all related node IDs (parent and children)
 */
export function getRelatedNodeIds(data, nodeId) {
  const related = new Set([nodeId]);
  const node = findNodeById(data, nodeId);
  
  if (!node) return Array.from(related);
  
  // Add parent
  const parent = findParent(data, nodeId);
  if (parent) related.add(parent.id);
  
  // Add children
  if (node.children) {
    node.children.forEach(child => related.add(child.id));
  }
  
  return Array.from(related);
}

/**
 * Finds parent of a node
 */
function findParent(data, targetId, parent = null) {
  if (!data) return null;
  if (data.id === targetId) return parent;
  
  if (data.children) {
    for (const child of data.children) {
      const found = findParent(child, targetId, data);
      if (found) return found;
    }
  }
  
  return null;
}

/**
 * Toggles node expansion state
 */
export function toggleNodeExpansion(data, nodeId) {
  const node = findNodeById(data, nodeId);
  if (node) {
    return node;
  }
  return null;
}

/**
 * Adds a new node to the data structure
 * @param {Object} data - The root data object
 * @param {Object} newNode - The new node to add
 * @param {Object|null} parentNode - The parent node (null for root)
 * @returns {Object} - Updated data structure
 */
export function addNodeToData(data, newNode, parentNode) {
  if (!data) return null;

  // Create a deep copy to avoid mutating the original
  const newData = JSON.parse(JSON.stringify(data));

  if (!parentNode) {
    // Add to root's children
    if (!newData.children) {
      newData.children = [];
    }
    newData.children.push(newNode);
  } else {
    // Find parent in the data structure and add child
    const parent = findNodeById(newData, parentNode.id);
    if (parent) {
      if (!parent.children) {
        parent.children = [];
      }
      parent.children.push(newNode);
    } else {
      // If parent not found, add to root
      if (!newData.children) {
        newData.children = [];
      }
      newData.children.push(newNode);
    }
  }

  return newData;
}

/**
 * Counts the number of children (including nested) for a node
 * @param {Object} node - The node to count children for
 * @returns {number} - Total count of children
 */
export function countChildren(node) {
  if (!node || !node.children || node.children.length === 0) {
    return 0;
  }
  
  let count = node.children.length;
  node.children.forEach(child => {
    count += countChildren(child);
  });
  
  return count;
}

/**
 * Removes a node from the data structure
 * @param {Object} data - The root data object
 * @param {string} nodeId - The ID of the node to remove
 * @returns {Object} - Updated data structure
 */
export function removeNodeFromData(data, nodeId) {
  if (!data) return null;
  if (data.id === nodeId) return null; // Can't remove root

  const newData = JSON.parse(JSON.stringify(data));

  function removeFromChildren(parent, targetId) {
    if (parent.children) {
      parent.children = parent.children.filter(child => child.id !== targetId);
      parent.children.forEach(child => {
        removeFromChildren(child, targetId);
      });
    }
  }

  removeFromChildren(newData, nodeId);
  return newData;
}

/**
 * Updates a node in the data structure
 * @param {Object} data - The root data object
 * @param {string} nodeId - The ID of the node to update
 * @param {Object} updates - The properties to update (label, description, summary, category)
 * @returns {Object} - Updated data structure
 */
export function updateNodeInData(data, nodeId, updates) {
  if (!data) return null;

  const newData = JSON.parse(JSON.stringify(data));

  function updateNode(node, targetId, newData) {
    if (node.id === targetId) {
      // Update this node
      Object.keys(newData).forEach(key => {
        if (key === 'children') {
          // Keep children as is, don't update them
          return;
        }
        node[key] = newData[key];
      });
      return true;
    }

    // Recursively search in children
    if (node.children) {
      for (const child of node.children) {
        if (updateNode(child, targetId, newData)) {
          return true;
        }
      }
    }

    return false;
  }

  updateNode(newData, nodeId, updates);
  return newData;
}

