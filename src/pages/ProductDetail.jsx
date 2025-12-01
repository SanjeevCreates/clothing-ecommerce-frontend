import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productAPI } from '../services/api';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await productAPI.getById(id);
      setProduct(response.data.data);
      if (response.data.data.sizes.length > 0) {
        setSelectedSize(response.data.data.sizes[0]);
      }
    } catch (error) {
      console.error('Error fetching product:', error);
      setMessage({ type: 'error', text: 'Product not found' });
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!selectedSize) {
      setMessage({ type: 'error', text: 'Please select a size' });
      return;
    }

    const result = await addToCart(product._id, quantity, selectedSize);
    if (result.success) {
      setMessage({ type: 'success', text: 'Added to cart successfully!' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } else {
      setMessage({ type: 'error', text: result.error });
    }
  };

  if (loading) {
    return <div style={styles.loading}>Loading product...</div>;
  }

  if (!product) {
    return <div style={styles.error}>Product not found</div>;
  }

  return (
    <div style={styles.container}>
      <button onClick={() => navigate(-1)} style={styles.backButton}>
        ← Back to Products
      </button>

      <div style={styles.content}>
        <div style={styles.imageSection}>
          <img
            src={product.imageUrl}
            alt={product.name}
            style={styles.image}
          />
        </div>

        <div style={styles.details}>
          <h1 style={styles.name}>{product.name}</h1>
          <p style={styles.category}>Category: {product.category}</p>
          <p style={styles.price}>${product.price.toFixed(2)}</p>

          <div style={styles.description}>
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>

          <div style={styles.sizeSection}>
            <h3>Select Size:</h3>
            <div style={styles.sizes}>
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  style={{
                    ...styles.sizeButton,
                    ...(selectedSize === size ? styles.sizeButtonActive : {})
                  }}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div style={styles.quantitySection}>
            <h3>Quantity:</h3>
            <div style={styles.quantityControls}>
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                style={styles.quantityButton}
              >
                -
              </button>
              <span style={styles.quantityValue}>{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                style={styles.quantityButton}
              >
                +
              </button>
            </div>
          </div>

          {message.text && (
            <div
              style={{
                ...styles.message,
                ...(message.type === 'error'
                  ? styles.messageError
                  : styles.messageSuccess)
              }}
            >
              {message.text}
            </div>
          )}

          <button onClick={handleAddToCart} style={styles.addToCartButton}>
            Add to Cart
          </button>

          <div style={styles.stock}>
            <p>Stock: {product.stock} available</p>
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
  backButton: {
    backgroundColor: 'transparent',
    border: 'none',
    color: '#4CAF50',
    fontSize: '1rem',
    cursor: 'pointer',
    marginBottom: '1rem'
  },
  content: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '3rem'
  },
  imageSection: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start'
  },
  image: {
    width: '100%',
    maxWidth: '500px',
    height: 'auto',
    borderRadius: '8px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
  },
  details: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem'
  },
  name: {
    fontSize: '2rem',
    margin: 0
  },
  category: {
    color: '#666',
    fontSize: '1rem'
  },
  price: {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#4CAF50'
  },
  description: {
    lineHeight: '1.6'
  },
  sizeSection: {},
  sizes: {
    display: 'flex',
    gap: '0.5rem',
    marginTop: '0.5rem'
  },
  sizeButton: {
    padding: '0.7rem 1.5rem',
    border: '2px solid #ddd',
    backgroundColor: 'white',
    cursor: 'pointer',
    borderRadius: '4px',
    fontSize: '1rem',
    fontWeight: 'bold'
  },
  sizeButtonActive: {
    borderColor: '#4CAF50',
    backgroundColor: '#4CAF50',
    color: 'white'
  },
  quantitySection: {},
  quantityControls: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'center',
    marginTop: '0.5rem'
  },
  quantityButton: {
    width: '40px',
    height: '40px',
    border: '1px solid #ddd',
    backgroundColor: 'white',
    cursor: 'pointer',
    borderRadius: '4px',
    fontSize: '1.2rem'
  },
  quantityValue: {
    fontSize: '1.3rem',
    fontWeight: 'bold',
    minWidth: '40px',
    textAlign: 'center'
  },
  message: {
    padding: '1rem',
    borderRadius: '4px',
    fontSize: '1rem'
  },
  messageSuccess: {
    backgroundColor: '#d4edda',
    color: '#155724',
    border: '1px solid #c3e6cb'
  },
  messageError: {
    backgroundColor: '#f8d7da',
    color: '#721c24',
    border: '1px solid #f5c6cb'
  },
  addToCartButton: {
    padding: '1rem 2rem',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1.2rem',
    fontWeight: 'bold',
    cursor: 'pointer'
  },
  stock: {
    color: '#666'
  },
  loading: {
    textAlign: 'center',
    fontSize: '1.5rem',
    padding: '3rem'
  },
  error: {
    textAlign: 'center',
    fontSize: '1.5rem',
    padding: '3rem',
    color: '#f44336'
  }
};

export default ProductDetail;