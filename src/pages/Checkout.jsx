import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { orderAPI } from '../services/api';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [shippingAddress, setShippingAddress] = useState({
    address: '',
    city: '',
    postalCode: '',
    country: ''
  });

  const handleChange = (e) => {
    setShippingAddress({
      ...shippingAddress,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await orderAPI.createOrder({ shippingAddress });
      
      if (response.data.success) {
        navigate('/order-success', { 
          state: { orderId: response.data.data._id } 
        });
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create order');
    } finally {
      setLoading(false);
    }
  };

  if (cart.items.length === 0) {
    return (
      <div style={styles.container}>
        <h1>Your cart is empty</h1>
        <button onClick={() => navigate('/products')} style={styles.button}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Checkout</h1>

      {error && <div style={styles.error}>{error}</div>}

      <div style={styles.content}>
        <div style={styles.formSection}>
          <h2>Shipping Address</h2>
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Address:</label>
              <input
                type="text"
                name="address"
                value={shippingAddress.address}
                onChange={handleChange}
                required
                style={styles.input}
                placeholder="Street address"
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>City:</label>
              <input
                type="text"
                name="city"
                value={shippingAddress.city}
                onChange={handleChange}
                required
                style={styles.input}
                placeholder="City"
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Postal Code:</label>
              <input
                type="text"
                name="postalCode"
                value={shippingAddress.postalCode}
                onChange={handleChange}
                required
                style={styles.input}
                placeholder="Postal code"
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Country:</label>
              <input
                type="text"
                name="country"
                value={shippingAddress.country}
                onChange={handleChange}
                required
                style={styles.input}
                placeholder="Country"
              />
            </div>

            <button 
              type="submit" 
              disabled={loading} 
              style={styles.submitButton}
            >
              {loading ? 'Processing...' : 'Place Order'}
            </button>
          </form>
        </div>

        <div style={styles.orderSummary}>
          <h2>Order Summary</h2>
          
          <div style={styles.items}>
            {cart.items.map((item) => (
              <div key={item._id} style={styles.summaryItem}>
                <div>
                  <p style={styles.itemName}>{item.product.name}</p>
                  <p style={styles.itemDetails}>
                    Size: {item.size} | Qty: {item.quantity}
                  </p>
                </div>
                <p style={styles.itemPrice}>
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>

          <div style={styles.summaryTotal}>
            <div style={styles.summaryRow}>
              <span>Subtotal:</span>
              <span>${cart.totalPrice.toFixed(2)}</span>
            </div>
            <div style={styles.summaryRow}>
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div style={styles.totalRow}>
              <span>Total:</span>
              <span>${cart.totalPrice.toFixed(2)}</span>
            </div>
          </div>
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
  title: {
    fontSize: '2rem',
    marginBottom: '2rem'
  },
  error: {
    backgroundColor: '#f8d7da',
    color: '#721c24',
    padding: '1rem',
    borderRadius: '4px',
    marginBottom: '1rem',
    border: '1px solid #f5c6cb'
  },
  content: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '2rem'
  },
  formSection: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem'
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column'
  },
  label: {
    marginBottom: '0.5rem',
    fontWeight: 'bold',
    color: '#333'
  },
  input: {
    padding: '0.8rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '1rem'
  },
  submitButton: {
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
  button: {
    padding: '1rem 2rem',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem'
  },
  orderSummary: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    height: 'fit-content',
    position: 'sticky',
    top: '2rem'
  },
  items: {
    borderBottom: '1px solid #eee',
    paddingBottom: '1rem',
    marginBottom: '1rem'
  },
  summaryItem: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '1rem'
  },
  itemName: {
    fontWeight: 'bold',
    margin: '0 0 0.25rem 0'
  },
  itemDetails: {
    color: '#666',
    fontSize: '0.9rem',
    margin: 0
  },
  itemPrice: {
    fontWeight: 'bold',
    margin: 0
  },
  summaryTotal: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '0.5rem 0'
  },
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '1rem 0',
    fontSize: '1.3rem',
    fontWeight: 'bold',
    borderTop: '2px solid #333',
    marginTop: '0.5rem'
  }
};

export default Checkout;