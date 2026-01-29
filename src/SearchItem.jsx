const SearchItem = ({ search, setSearch }) => {
  return (
    <div style={{ marginTop: 10 }}>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search item"
      />
    </div>
  );
};

export default SearchItem;
