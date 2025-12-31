import React, { useState, useEffect } from 'react';
import { X, Edit, FileText, Code, Palette, Settings, Layers, Zap } from 'lucide-react';

const categories = [
  { value: 'root', label: 'Root', icon: Layers, color: 'bg-primary-500' },
  { value: 'markup', label: 'Markup', icon: FileText, color: 'bg-orange-500' },
  { value: 'styling', label: 'Styling', icon: Palette, color: 'bg-pink-500' },
  { value: 'language', label: 'Language', icon: Code, color: 'bg-yellow-500' },
  { value: 'framework', label: 'Framework', icon: Zap, color: 'bg-purple-500' },
  { value: 'tool', label: 'Tool', icon: Settings, color: 'bg-gray-500' },
  { value: 'concept', label: 'Concept', icon: FileText, color: 'bg-blue-500' },
  { value: 'feature', label: 'Feature', icon: Zap, color: 'bg-green-500' },
  { value: 'technique', label: 'Technique', icon: Code, color: 'bg-cyan-500' },
  { value: 'default', label: 'Default', icon: FileText, color: 'bg-primary-500' },
];

export default function EditNodeModal({ 
  isOpen, 
  onClose, 
  onSave, 
  node,
  isDark 
}) {
  const [formData, setFormData] = useState({
    label: '',
    description: '',
    summary: '',
    category: 'concept',
  });
  const [errors, setErrors] = useState({});

  // Initialize form with node data when modal opens
  useEffect(() => {
    if (isOpen && node) {
      setFormData({
        label: node.data?.label || '',
        description: node.data?.description || '',
        summary: node.data?.summary || '',
        category: node.data?.category || 'concept',
      });
      setErrors({});
    }
  }, [isOpen, node]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    const newErrors = {};
    if (!formData.label.trim()) {
      newErrors.label = 'Label is required';
    }
    if (!formData.summary.trim()) {
      newErrors.summary = 'Summary is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Create updated node data
    const updatedNodeData = {
      ...node,
      data: {
        ...node.data,
        label: formData.label.trim(),
        description: formData.description.trim() || '',
        summary: formData.summary.trim(),
        category: formData.category,
      },
    };

    onSave(updatedNodeData);
    onClose();
  };

  if (!isOpen || !node) return null;

  const bgClass = isDark ? 'bg-gray-800' : 'bg-white';
  const textClass = isDark ? 'text-gray-100' : 'text-gray-900';
  const inputClass = isDark 
    ? 'bg-gray-700 border-gray-600 text-gray-100' 
    : 'bg-white border-gray-300 text-gray-900';
  const overlayClass = isDark ? 'bg-black/70' : 'bg-black/50';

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
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Edit className="w-5 h-5" />
            Edit Node
          </h2>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div className={`p-3 rounded-lg ${isDark ? 'bg-gray-700/50' : 'bg-gray-50'}`}>
            <p className="text-sm text-gray-500 mb-1">Node ID:</p>
            <p className="font-mono text-xs">{node.id}</p>
          </div>

          <div>
            <label htmlFor="label" className="block text-sm font-medium mb-1">
              Label <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="label"
              name="label"
              value={formData.label}
              onChange={handleChange}
              className={`w-full px-3 py-2 rounded-lg border ${inputClass} focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                errors.label ? 'border-red-500' : ''
              }`}
              placeholder="Enter node label"
            />
            {errors.label && (
              <p className="text-red-500 text-xs mt-1">{errors.label}</p>
            )}
          </div>

          <div>
            <label htmlFor="summary" className="block text-sm font-medium mb-1">
              Summary <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="summary"
              name="summary"
              value={formData.summary}
              onChange={handleChange}
              className={`w-full px-3 py-2 rounded-lg border ${inputClass} focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                errors.summary ? 'border-red-500' : ''
              }`}
              placeholder="Quick summary (shown on hover)"
            />
            {errors.summary && (
              <p className="text-red-500 text-xs mt-1">{errors.summary}</p>
            )}
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium mb-1">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={4}
              className={`w-full px-3 py-2 rounded-lg border ${inputClass} focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none`}
              placeholder="Detailed description (shown in side panel)"
            />
          </div>

          <div>
            <label htmlFor="category" className="block text-sm font-medium mb-1">
              Category
            </label>
            <div className="grid grid-cols-2 gap-2">
              {categories.map((cat) => {
                const Icon = cat.icon;
                const isSelected = formData.category === cat.value;
                return (
                  <button
                    key={cat.value}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, category: cat.value }))}
                    className={`
                      flex items-center gap-2 px-3 py-2 rounded-lg border-2 transition-all
                      ${isSelected 
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' 
                        : `border-gray-200 dark:border-gray-700 ${inputClass}`
                      }
                      hover:border-primary-400
                    `}
                  >
                    <Icon className={`w-4 h-4 ${isSelected ? 'text-primary-600 dark:text-primary-400' : ''}`} />
                    <span className="text-sm">{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className={`flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors`}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 rounded-lg bg-primary-500 text-white hover:bg-primary-600 transition-colors font-medium"
            >
              <span className="flex items-center justify-center gap-2">
                <Edit className="w-4 h-4" />
                Save Changes
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

