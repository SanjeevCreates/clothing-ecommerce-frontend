import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <h1 style={styles.title}>Welcome to Clothing Store</h1>
        <p style={styles.subtitle}>
          Discover the latest fashion trends for Men, Women, and Kids
        </p>
        <Link to="/products" style={styles.button}>
          Shop Now
        </Link>
      </div>

      <div style={styles.features}>
        <div style={styles.feature}>
          <h3>👕 Quality Products</h3>
          <p>Premium quality clothing for the whole family</p>
        </div>
        <div style={styles.feature}>
          <h3>🚚 Fast Delivery</h3>
          <p>Quick and reliable shipping to your doorstep</p>
        </div>
        <div style={styles.feature}>
          <h3>💰 Best Prices</h3>
          <p>Competitive prices with great deals</p>
        </div>
      </div>

      <div style={styles.categories}>
        <h2 style={styles.categoriesTitle}>Shop by Category</h2>
        <div style={styles.categoryGrid}>
          <Link to="/products?category=Men" style={styles.categoryCard}>
            <h3>Men's Clothing</h3>
          </Link>
          <Link to="/products?category=Women" style={styles.categoryCard}>
            <h3>Women's Clothing</h3>
          </Link>
          <Link to="/products?category=Kids" style={styles.categoryCard}>
            <h3>Kids' Clothing</h3>
          </Link>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem 1rem'
  },
  hero: {
    textAlign: 'center',
    padding: '4rem 2rem',
    backgroundColor: '#f5f5f5',
    borderRadius: '8px',
    marginBottom: '3rem'
  },
  title: {
    fontSize: '3rem',
    margin: '0 0 1rem 0',
    color: '#333'
  },
  subtitle: {
    fontSize: '1.3rem',
    color: '#666',
    margin: '0 0 2rem 0'
  },
  button: {
    display: 'inline-block',
    backgroundColor: '#4CAF50',
    color: 'white',
    padding: '1rem 3rem',
    textDecoration: 'none',
    borderRadius: '4px',
    fontSize: '1.2rem',
    fontWeight: 'bold'
  },
  features: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2rem',
    marginBottom: '3rem'
  },
  feature: {
    textAlign: 'center',
    padding: '2rem',
    backgroundColor: '#fff',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  categories: {
    marginTop: '3rem'
  },
  categoriesTitle: {
    textAlign: 'center',
    fontSize: '2rem',
    marginBottom: '2rem'
  },
  categoryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2rem'
  },
  categoryCard: {
    display: 'block',
    padding: '3rem',
    backgroundColor: '#333',
    color: 'white',
    textAlign: 'center',
    textDecoration: 'none',
    borderRadius: '8px',
    transition: 'transform 0.2s'
  }
};

export default Home;