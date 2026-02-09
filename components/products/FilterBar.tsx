
import React from 'react';
import { TagType } from '../../types';

interface FilterBarProps {
  search: string;
  setSearch: (val: string) => void;
  activeTag: string;
  setActiveTag: (val: string) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ search, setSearch, activeTag, setActiveTag }) => {
  const tags = ['الكل', ...Object.values(TagType)];

  return (
    <div className="flex flex-col gap-6 mb-10">
      {/* Search Input */}
      <div className="relative group">
        <input
          type="text"
          placeholder="ابحث عن منتج..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-white border border-gray-200 rounded-2xl px-12 py-4 focus:ring-2 focus:ring-[#145D31] focus:border-transparent outline-none transition-all shadow-sm"
        />
        <svg 
          className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#145D31]" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>

      {/* Tag Filters */}
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag)}
            className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
              activeTag === tag
                ? 'bg-[#145D31] text-white shadow-md scale-105'
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-100 shadow-sm'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterBar;
