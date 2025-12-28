import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Product } from '../types';
import { api } from '../services/api';
import { useStore } from '../store';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart, isDarkMode } = useStore();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      try {
        const data = await api.getProduct(parseInt(id));
        setProduct(data);
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <div className="loading">Loading...</div>;
  if (!product) return <div className="error">Product not found</div>;

  return (
    <div className={`product-detail ${isDarkMode ? 'dark' : ''}`}>
      <div className="container">
        <button onClick={() => navigate(-1)} className="back-btn">
          ← Back
        </button>
        
        <div className="product-detail-content">
          <div className="product-image">
            <img src={product.image} alt={product.title} />
          </div>
          
          <div className="product-info">
            <h1>{product.title}</h1>
            <p className="category">{product.category}</p>
            <div className="rating">
              ⭐ {product.rating.rate} ({product.rating.count} reviews)
            </div>
            <p className="price">${product.price}</p>
            <p className="description">{product.description}</p>
            
            <button 
              onClick={() => addToCart(product)}
              className="add-to-cart-btn large"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;