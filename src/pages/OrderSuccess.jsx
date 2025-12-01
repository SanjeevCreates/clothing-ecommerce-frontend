import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { orderAPI } from '../services/api';

const OrderSuccess = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const orderId = location.state?.orderId;

  useEffect(() => {
    if (!orderId) {
      navigate('/');
      return;
    }

    fetchOrder();
  }, [orderId]);

  const fetchOrder = async () => {
    try {
      const response = await orderAPI.getOrderById(orderId);
      setOrder(response.data.data);
    } catch (error) {
      console.error('Error fetching order:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={styles.loading}>Loading order details...</div>;
  }

  if (!order) {
    return <div style={styles.error}>Order not found</div>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.successBox}>
        <div style={styles.checkmark}>✓</div>
        <h1 style={styles.title}>Order Placed Successfully!</h1>
        <p style={styles.subtitle}>
          Thank you for your purchase. Your order has been confirmed.
        </p>

        <div style={styles.orderInfo}>
          <p><strong>Order ID:</strong> {order._id}</p>
          <p><strong>Order Date:</strong> {new Date(order.orderDate).toLocaleDateString()}</p>
          <p><strong>Total:</strong> ${order.totalPrice.toFixed(2)}</p>
        </div>

        <div style={styles.itemsSection}>
          <h2>Items Ordered:</h2>
          {order.items.map((item) => (
            <div key={item._id} style={styles.item}>
              <div>
                <p style={styles.itemName}>{item.name}</p>
                <p style={styles.itemDetails}>
                  Size: {item.size} | Quantity: {item.quantity}
                </p>
              </div>
              <p style={styles.itemPrice}>
                ${(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
          ))}
        </div>

        <div style={styles.shippingSection}>
          <h2>Shipping Address:</h2>
          <p>{order.shippingAddress.address}</p>
          <p>{order.shippingAddress.city}, {order.shippingAddress.postalCode}</p>
          <p>{order.shippingAddress.country}</p>
        </div>

        <div style={styles.emailNote}>
          <p>📧 A confirmation email has been sent to your registered email address.</p>
        </div>

        <div style={styles.actions}>
          <button 
            onClick={() => navigate('/products')} 
            style={styles.continueButton}
          >
            Continue Shopping
          </button>
          <button 
            onClick={() => navigate('/')} 
            style={styles.homeButton}
          >
            Go to Home
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '800px',
    margin: '2rem auto',
    padding: '0 1rem'
  },
  loading: {
    textAlign: 'center',
    fontSize: '1.2rem',
    padding: '3rem'
  },
  error: {
    textAlign: 'center',
    fontSize: '1.2rem',
    padding: '3rem',
    color: '#f44336'
  },
  successBox: {
    backgroundColor: 'white',
    padding: '3rem',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    textAlign: 'center'
  },
  checkmark: {
    width: '80px',
    height: '80px',
    backgroundColor: '#4CAF50',
    color: 'white',
    fontSize: '3rem',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 2rem auto'
  },
  title: {
    fontSize: '2rem',
    color: '#333',
    marginBottom: '1rem'
  },
  subtitle: {
    fontSize: '1.1rem',
    color: '#666',
    marginBottom: '2rem'
  },
  orderInfo: {
    backgroundColor: '#f9f9f9',
    padding: '1.5rem',
    borderRadius: '4px',
    marginBottom: '2rem',
    textAlign: 'left'
  },
  itemsSection: {
    textAlign: 'left',
    marginBottom: '2rem',
    paddingTop: '1rem',
    borderTop: '1px solid #eee'
  },
  item: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '1rem',
    backgroundColor: '#f9f9f9',
    borderRadius: '4px',
    marginBottom: '0.5rem'
  },
  itemName: {
    fontWeight: 'bold',
    margin: '0 0 0.5rem 0'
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
  shippingSection: {
    textAlign: 'left',
    marginBottom: '2rem',
    paddingTop: '1rem',
    borderTop: '1px solid #eee'
  },
  emailNote: {
    backgroundColor: '#e7f3ff',
    padding: '1rem',
    borderRadius: '4px',
    marginBottom: '2rem',
    color: '#0066cc'
  },
  actions: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center'
  },
  continueButton: {
    padding: '1rem 2rem',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: 'bold'
  },
  homeButton: {
    padding: '1rem 2rem',
    backgroundColor: '#fff',
    color: '#333',
    border: '1px solid #ddd',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem'
  }
};

export default OrderSuccess;