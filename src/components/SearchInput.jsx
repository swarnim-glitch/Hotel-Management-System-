function SearchInput({ searchText, setSearchText }) {
  return (
    <input
      type="text"
      placeholder="Search hotels or locations..."
      value={searchText}
      onChange={(e) => setSearchText(e.target.value)}
      className="search-input"
    />
  );
}

export default SearchInput;