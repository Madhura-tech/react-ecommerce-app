import React, { useEffect, useMemo } from 'react';
import { useStore } from '../store';
import { api } from '../services/api';
import ProductCard from '../components/ProductCard';
import SearchAndFilter from '../components/SearchAndFilter';

const Home: React.FC = () => {
  const { 
    products, 
    setProducts, 
    searchTerm, 
    selectedCategory, 
    sortBy,
    isDarkMode 
  } = useStore();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await api.getProducts();
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };
    fetchProducts();
  }, [setProducts]);

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products.filter(product => {
      const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = !selectedCategory || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    switch (sortBy) {
      case 'price-low':
        return filtered.sort((a, b) => a.price - b.price);
      case 'price-high':
        return filtered.sort((a, b) => b.price - a.price);
      case 'rating':
        return filtered.sort((a, b) => b.rating.rate - a.rating.rate);
      case 'name':
        return filtered.sort((a, b) => a.title.localeCompare(b.title));
      default:
        return filtered;
    }
  }, [products, searchTerm, selectedCategory, sortBy]);

  return (
    <div className={`home ${isDarkMode ? 'dark' : ''}`}>
      <div className="container">
        <SearchAndFilter />
        <div className="products-grid">
          {filteredAndSortedProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;