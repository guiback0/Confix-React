import './SearchBar.css';

const SearchBar = ({ 
  searchTerm, 
  onSearchChange, 
  placeholder = "Rechercher..." 
}) => {
  return (
    <div className="search-container">
      <div className="search-input-wrapper">
        <span className="search-icon">⌕</span>
        <input
          type="text"
          placeholder={placeholder}
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="search-input"
        />
        {searchTerm && (
          <button
            onClick={() => onSearchChange('')}
            className="clear-button"
            title="Effacer la recherche"
          >
            ×
          </button>
        )}
      </div>
      {searchTerm && (
        <div className="search-results-info">
          Recherche : "{searchTerm}"
        </div>
      )}
    </div>
  );
};

export default SearchBar;