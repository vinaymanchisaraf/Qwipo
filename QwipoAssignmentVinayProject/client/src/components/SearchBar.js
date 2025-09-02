import React, { useState } from 'react';

const SearchBar = ({ onSearch, onClear, placeholder = "Search..." }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(searchTerm);
  };

  const handleClear = () => {
    setSearchTerm('');
    onClear();
  };

  return (
    <div className="d-flex mb-3">
      <form onSubmit={handleSubmit} className="d-flex me-2" style={{ flex: 1 }}>
        <input
          type="text"
          className="form-control me-2"
          placeholder={placeholder}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button type="submit" className="btn btn-primary me-2">
          Search
        </button>
        <button type="button" className="btn btn-secondary" onClick={handleClear}>
          Clear
        </button>
      </form>
    </div>
  );
};

export default SearchBar;