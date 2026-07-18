export default function SearchBar({ searchInput, setSearchInput, onSearch }) {
  function handleKeyPress(e) {
    if (e.key === "Enter") onSearch();
  }

  return (
    <> 
    <div className="search-container">
      <input
        type="text" id="search"
        placeholder="Enter a Github username..."
        autoComplete="off"
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
        onKeyPress={handleKeyPress}
      />
      <button id="search-btn" onClick={onSearch}>Search</button>
    </div>
    </>
  );
}
