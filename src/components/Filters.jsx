const Filters = ({ filters, setFilters, categories }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
      page: 1 // Reset to first page on filter change
    }));
  };

  const handleReset = () => {
    setFilters({
      search: '',
      category: '',
      size: '',
      minPrice: '',
      maxPrice: '',
      page: 1,
      limit: 10
    });
  };

  return (
    <div style={styles.container}>
      <h3>Filters</h3>

      <div style={styles.filterGroup}>
        <label style={styles.label}>Search:</label>
        <input
          type="text"
          name="search"
          value={filters.search}
          onChange={handleChange}
          placeholder="Search products..."
          style={styles.input}
        />
      </div>

      <div style={styles.filterGroup}>
        <label style={styles.label}>Category:</label>
        <select
          name="category"
          value={filters.category}
          onChange={handleChange}
          style={styles.select}
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div style={styles.filterGroup}>
        <label style={styles.label}>Size:</label>
        <select
          name="size"
          value={filters.size}
          onChange={handleChange}
          style={styles.select}
        >
          <option value="">All Sizes</option>
          <option value="S">S</option>
          <option value="M">M</option>
          <option value="L">L</option>
          <option value="XL">XL</option>
        </select>
      </div>

      <div style={styles.filterGroup}>
        <label style={styles.label}>Min Price:</label>
        <input
          type="number"
          name="minPrice"
          value={filters.minPrice}
          onChange={handleChange}
          placeholder="0"
          style={styles.input}
        />
      </div>

      <div style={styles.filterGroup}>
        <label style={styles.label}>Max Price:</label>
        <input
          type="number"
          name="maxPrice"
          value={filters.maxPrice}
          onChange={handleChange}
          placeholder="1000"
          style={styles.input}
        />
      </div>

      <button onClick={handleReset} style={styles.resetButton}>
        Reset Filters
      </button>
    </div>
  );
};

const styles = {
  container: {
    padding: '1rem',
    border: '1px solid #ddd',
    borderRadius: '8px',
    backgroundColor: '#f9f9f9'
  },
  filterGroup: {
    marginBottom: '1rem'
  },
  label: {
    display: 'block',
    marginBottom: '0.5rem',
    fontWeight: 'bold',
    fontSize: '0.9rem'
  },
  input: {
    width: '100%',
    padding: '0.5rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '1rem'
  },
  select: {
    width: '100%',
    padding: '0.5rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '1rem'
  },
  resetButton: {
    width: '100%',
    backgroundColor: '#f44336',
    color: 'white',
    border: 'none',
    padding: '0.7rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
    marginTop: '1rem'
  }
};

export default Filters;