import html2canvas from 'html2canvas';

/**
 * Exports the mindmap as an image (PNG)
 * @param {HTMLElement} element - The ReactFlow container element
 * @param {string} filename - The filename for the downloaded image
 * @param {Object} options - Export options
 * @returns {Promise<void>}
 */
export async function exportMindmapAsImage(element, filename = 'mindmap.png', options = {}) {
  if (!element) {
    console.error('Element not found for image export');
    return;
  }

  try {
    // Show loading indicator (optional)
    const loadingMessage = document.createElement('div');
    loadingMessage.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: rgba(0, 0, 0, 0.8);
      color: white;
      padding: 20px 40px;
      border-radius: 8px;
      z-index: 10000;
      font-family: sans-serif;
    `;
    loadingMessage.textContent = 'Generating image...';
    document.body.appendChild(loadingMessage);

    // Find the ReactFlow container - it should be the direct child with react-flow class
    const reactFlowContainer = element.querySelector('.react-flow');
    const reactFlowViewport = element.querySelector('.react-flow__viewport');
    const reactFlowPane = element.querySelector('.react-flow__pane');
    
    // Use ReactFlow container if available, otherwise use the element itself
    // ReactFlow container includes all the nodes and edges
    const targetElement = reactFlowContainer || reactFlowViewport || reactFlowPane || element;

    // Get dimensions - use client dimensions for better accuracy
    const width = targetElement.scrollWidth || targetElement.clientWidth || window.innerWidth;
    const height = targetElement.scrollHeight || targetElement.clientHeight || window.innerHeight;

    // Configure html2canvas options
    const canvasOptions = {
      backgroundColor: options.backgroundColor || (options.isDark ? '#111827' : '#f9fafb'),
      scale: options.scale || 2, // Higher scale for better quality
      useCORS: true,
      logging: false,
      width: width,
      height: height,
      windowWidth: width,
      windowHeight: height,
      allowTaint: false,
      removeContainer: false,
      ...options.canvasOptions,
    };

    // Create canvas from the element
    const canvas = await html2canvas(targetElement, canvasOptions);

    // Remove loading indicator
    document.body.removeChild(loadingMessage);

    // Convert canvas to blob
    canvas.toBlob((blob) => {
      if (!blob) {
        console.error('Failed to create image blob');
        return;
      }

      // Create download link
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.style.display = 'none';
      
      // Trigger download
      document.body.appendChild(link);
      link.click();
      
      // Cleanup
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }, 'image/png', 0.95); // 95% quality

  } catch (error) {
    console.error('Error exporting mindmap as image:', error);
    alert('Failed to export mindmap as image. Please try again.');
  }
}

/**
 * Exports the mindmap as SVG (alternative method)
 * Note: This is a placeholder - ReactFlow doesn't directly support SVG export
 * but we can use html2canvas with SVG format or convert canvas to SVG
 */
export async function exportMindmapAsSVG(element, filename = 'mindmap.svg') {
  // For now, we'll use PNG export
  // SVG export would require different approach (possibly using ReactFlow's internal SVG)
  console.warn('SVG export not yet implemented, using PNG instead');
  return exportMindmapAsImage(element, filename.replace('.svg', '.png'));
}

