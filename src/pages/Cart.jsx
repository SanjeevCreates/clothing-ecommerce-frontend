import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import CartItem from '../components/CartItem';

const Cart = () => {
  const navigate = useNavigate();
  const { cart, loading } = useCart();
  const { isAuthenticated } = useAuth();

  const handleCheckout = () => {
    if (!isAuthenticated) {
      alert('Please login to proceed with checkout');
      navigate('/login');
      return;
    }
    navigate('/checkout');
  };

  if (loading) {
    return <div style={styles.loading}>Loading cart...</div>;
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Shopping Cart</h1>

      {cart.items.length === 0 ? (
        <div style={styles.empty}>
          <p>Your cart is empty</p>
          <button onClick={() => navigate('/products')} style={styles.shopButton}>
            Continue Shopping
          </button>
        </div>
      ) : (
        <div style={styles.content}>
          <div style={styles.items}>
            {cart.items.map((item) => (
              <CartItem key={item._id} item={item} />
            ))}
          </div>

          <div style={styles.summary}>
            <h2>Order Summary</h2>
            <div style={styles.summaryRow}>
              <span>Subtotal:</span>
              <span>${cart.totalPrice.toFixed(2)}</span>
            </div>
            <div style={styles.summaryRow}>
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div style={styles.summaryTotal}>
              <span>Total:</span>
              <span>${cart.totalPrice.toFixed(2)}</span>
            </div>
            <button onClick={handleCheckout} style={styles.checkoutButton}>
              Proceed to Checkout
            </button>
            <button
              onClick={() => navigate('/products')}
              style={styles.continueButton}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem 1rem'
  },
  title: {
    fontSize: '2rem',
    marginBottom: '2rem'
  },
  loading: {
    textAlign: 'center',
    fontSize: '1.2rem',
    padding: '3rem'
  },
  empty: {
    textAlign: 'center',
    padding: '3rem'
  },
  shopButton: {
    marginTop: '1rem',
    padding: '1rem 2rem',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem'
  },
  content: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '2rem'
  },
  items: {
    display: 'flex',
    flexDirection: 'column'
  },
  summary: {
    padding: '1.5rem',
    border: '1px solid #ddd',
    borderRadius: '8px',
    height: 'fit-content',
    position: 'sticky',
    top: '2rem'
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '0.5rem 0',
    borderBottom: '1px solid #eee'
  },
  summaryTotal: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '1rem 0',
    fontSize: '1.3rem',
    fontWeight: 'bold',
    borderTop: '2px solid #333',
    marginTop: '1rem'
  },
  checkoutButton: {
    width: '100%',
    padding: '1rem',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1.1rem',
    fontWeight: 'bold',
    marginTop: '1rem'
  },
  continueButton: {
    width: '100%',
    padding: '1rem',
    backgroundColor: '#fff',
    color: '#333',
    border: '1px solid #ddd',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
    marginTop: '0.5rem'
  }
};

export default Cart;