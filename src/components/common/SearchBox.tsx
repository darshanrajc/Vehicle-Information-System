import React, { useState } from 'react';
import { Search, X } from 'lucide-react';

interface SearchBoxProps {
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  onSearch?: () => void;
  className?: string;
}

const SearchBox: React.FC<SearchBoxProps> = ({
  placeholder = 'Search...',
  value,
  onChange,
  onSearch,
  className = '',
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && onSearch) {
      onSearch();
    }
  };

  const handleClear = () => {
    onChange('');
  };

  return (
    <div
      className={`flex items-center px-3 py-2 bg-white border rounded-md ${
        isFocused ? 'ring-2 ring-blue-500 border-blue-300' : 'border-gray-300'
      } ${className}`}
    >
      <Search className="w-5 h-5 text-gray-400" />
      
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className="w-full px-2 py-1 text-gray-700 bg-transparent border-none focus:outline-none focus:ring-0"
      />
      
      {value && (
        <button
          type="button"
          onClick={handleClear}
          className="p-1 transition-colors rounded-full hover:bg-gray-100"
        >
          <X className="w-4 h-4 text-gray-400" />
        </button>
      )}
    </div>
  );
};

export default SearchBox;