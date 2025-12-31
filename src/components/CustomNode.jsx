import React, { useState } from 'react';
import { Handle, Position } from 'reactflow';
import { 
  ChevronDown, 
  ChevronRight, 
  FileText, 
  Code, 
  Palette, 
  Settings,
  Layers,
  Zap
} from 'lucide-react';

const categoryIcons = {
  root: Layers,
  markup: FileText,
  styling: Palette,
  language: Code,
  framework: Zap,
  tool: Settings,
  concept: FileText,
  feature: Zap,
  technique: Code,
  default: FileText,
};

const categoryColors = {
  root: 'bg-gradient-to-br from-primary-500 to-primary-700',
  markup: 'bg-gradient-to-br from-orange-500 to-orange-700',
  styling: 'bg-gradient-to-br from-pink-500 to-pink-700',
  language: 'bg-gradient-to-br from-yellow-500 to-yellow-700',
  framework: 'bg-gradient-to-br from-purple-500 to-purple-700',
  tool: 'bg-gradient-to-br from-gray-500 to-gray-700',
  concept: 'bg-gradient-to-br from-blue-500 to-blue-700',
  feature: 'bg-gradient-to-br from-green-500 to-green-700',
  technique: 'bg-gradient-to-br from-cyan-500 to-cyan-700',
  default: 'bg-gradient-to-br from-primary-500 to-primary-700',
};

export default function CustomNode({ data, selected }) {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = categoryIcons[data.category] || categoryIcons.default;
  const colorClass = categoryColors[data.category] || categoryColors.default;
  const hasChildren = data.hasChildren || false;
  const isExpanded = data.isExpanded || false;

  return (
    <div
      className={`custom-node ${selected ? 'selected' : ''} ${isHovered ? 'hovered' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Handle type="target" position={Position.Top} />
      
      <div
        className={`
          node-content
          ${colorClass}
          ${selected ? 'ring-4 ring-primary-400 ring-offset-2' : ''}
          ${isHovered ? 'scale-105 shadow-2xl' : ''}
        `}
      >
        <div className="flex items-center gap-2">
          <Icon className="w-5 h-5 text-white" />
          <span className="font-semibold text-white text-sm">{data.label}</span>
          {hasChildren && (
            <div className="ml-auto">
              {isExpanded ? (
                <ChevronDown className="w-4 h-4 text-white" />
              ) : (
                <ChevronRight className="w-4 h-4 text-white" />
              )}
            </div>
          )}
        </div>
        
        {isHovered && data.summary && (
          <div className="mt-2 pt-2 border-t border-white/20">
            <p className="text-xs text-white/90">{data.summary}</p>
          </div>
        )}
      </div>
      
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

