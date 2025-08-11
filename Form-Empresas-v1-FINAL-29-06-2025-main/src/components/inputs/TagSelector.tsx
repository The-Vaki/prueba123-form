import React, { useState } from 'react';
import { X, Plus } from 'lucide-react';

interface TagSelectorProps {
  label: string;
  selectedTags: string[];
  availableTags: string[];
  onChange: (tags: string[]) => void;
  error?: string;
  placeholder?: string;
}

export const TagSelector: React.FC<TagSelectorProps> = ({
  label,
  selectedTags,
  availableTags,
  onChange,
  error,
  placeholder = "Select tags...",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTags = availableTags.filter(
    tag => 
      !selectedTags.includes(tag) && 
      tag.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addTag = (tag: string) => {
    onChange([...selectedTags, tag]);
    setSearchTerm('');
    setIsOpen(false);
  };

  const removeTag = (tagToRemove: string) => {
    onChange(selectedTags.filter(tag => tag !== tagToRemove));
  };

  return (
    <div className="relative">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      
      {/* Selected Tags */}
      <div className="flex flex-wrap gap-2 mb-2">
        {selectedTags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
          >
            {tag}
            <button
              type="button"
              onClick={() => removeTag(tag)}
              className="ml-2 text-blue-600 hover:text-blue-800"
            >
              <X size={12} />
            </button>
          </span>
        ))}
      </div>

      {/* Add Tag Button */}
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full flex items-center justify-between px-3 py-2 border rounded-lg text-left focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
            error ? 'border-red-300' : 'border-gray-300'
          }`}
        >
          <span className="text-gray-500">{placeholder}</span>
          <Plus size={16} className="text-gray-400" />
        </button>

        {/* Dropdown */}
        {isOpen && (
          <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg">
            <div className="p-2">
              <input
                type="text"
                placeholder="Search tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="max-h-40 overflow-y-auto">
              {filteredTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => addTag(tag)}
                  className="w-full px-4 py-2 text-left hover:bg-gray-100 focus:outline-none focus:bg-gray-100"
                >
                  {tag}
                </button>
              ))}
              {filteredTags.length === 0 && (
                <div className="px-4 py-2 text-gray-500 text-sm">
                  No tags found
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};