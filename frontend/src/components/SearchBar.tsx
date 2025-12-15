import { useState, useEffect } from 'react';
import { Search, X, Plus } from 'lucide-react';
import { useUserStore } from '../store/userStore';
import './SearchBar.css';

export const SearchBar = () => {
  const { searchQuery, setSearchQuery, resetFilters, openCreateModal } = useUserStore();
  const [localSearch, setLocalSearch] = useState(searchQuery);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (localSearch !== searchQuery) {
        setSearchQuery(localSearch);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [localSearch, searchQuery, setSearchQuery]);

  useEffect(() => {
    setLocalSearch(searchQuery);
  }, [searchQuery]);

  return (
    <div className="search-bar">
      <div className="search-input-wrapper">
        <Search className="search-icon" size={18} />
        <input
          type="text"
          placeholder="Search users by name or email..."
          value={localSearch}
          onChange={(e) => setLocalSearch(e.target.value)}
          className="search-input"
        />
        {localSearch && (
          <button
            className="clear-btn"
            onClick={() => {
              setLocalSearch('');
              setSearchQuery('');
            }}
            aria-label="Clear search"
          >
            <X size={16} />
          </button>
        )}
      </div>

      <div className="search-actions">
        {(searchQuery || localSearch) && (
          <button className="reset-btn" onClick={resetFilters}>
            Reset Filters
          </button>
        )}
        <button className="create-btn" onClick={openCreateModal}>
          <Plus size={18} />
          Add User
        </button>
      </div>
    </div>
  );
};
