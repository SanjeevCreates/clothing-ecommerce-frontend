import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { updateCartItem, removeFromCart } = useCart();

  const handleQuantityChange = async (newQuantity) => {
    if (newQuantity < 1) return;
    await updateCartItem(item._id, newQuantity);
  };

  const handleRemove = async () => {
    await removeFromCart(item._id);
  };

  return (
    <div style={styles.item}>
      <img
        src={item.product.imageUrl}
        alt={item.product.name}
        style={styles.image}
      />
      <div style={styles.details}>
        <h3 style={styles.name}>{item.product.name}</h3>
        <p style={styles.info}>Size: {item.size}</p>
        <p style={styles.price}>${item.price.toFixed(2)}</p>
      </div>
      <div style={styles.actions}>
        <div style={styles.quantity}>
          <button
            onClick={() => handleQuantityChange(item.quantity - 1)}
            style={styles.quantityButton}
          >
            -
          </button>
          <span style={styles.quantityText}>{item.quantity}</span>
          <button
            onClick={() => handleQuantityChange(item.quantity + 1)}
            style={styles.quantityButton}
          >
            +
          </button>
        </div>
        <p style={styles.subtotal}>
          Subtotal: ${(item.price * item.quantity).toFixed(2)}
        </p>
        <button onClick={handleRemove} style={styles.removeButton}>
          Remove
        </button>
      </div>
    </div>
  );
};

const styles = {
  item: {
    display: 'flex',
    gap: '1rem',
    padding: '1rem',
    border: '1px solid #ddd',
    borderRadius: '8px',
    marginBottom: '1rem'
  },
  image: {
    width: '100px',
    height: '100px',
    objectFit: 'cover',
    borderRadius: '4px'
  },
  details: {
    flex: 1
  },
  name: {
    margin: '0 0 0.5rem 0',
    fontSize: '1.1rem'
  },
  info: {
    color: '#666',
    margin: '0.25rem 0'
  },
  price: {
    fontWeight: 'bold',
    color: '#4CAF50',
    margin: '0.25rem 0'
  },
  actions: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    alignItems: 'flex-end'
  },
  quantity: {
    display: 'flex',
    gap: '0.5rem',
    alignItems: 'center'
  },
  quantityButton: {
    width: '30px',
    height: '30px',
    border: '1px solid #ddd',
    backgroundColor: 'white',
    cursor: 'pointer',
    borderRadius: '4px'
  },
  quantityText: {
    minWidth: '30px',
    textAlign: 'center'
  },
  subtotal: {
    fontWeight: 'bold',
    fontSize: '1.1rem'
  },
  removeButton: {
    backgroundColor: '#f44336',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer'
  }
};

export default CartItem;