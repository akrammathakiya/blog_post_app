function Header({ search, setSearch }) {
  return (
    <header>
      <h1>Blog App</h1>
      <input
        type="text"
        placeholder="Search posts..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </header>
  );
}

export default Header;
