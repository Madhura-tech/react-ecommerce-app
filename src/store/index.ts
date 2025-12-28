import { create } from 'zustand';
import { Product, CartItem } from '../types';

interface Store {
  products: Product[];
  cart: CartItem[];
  isDarkMode: boolean;
  searchTerm: string;
  selectedCategory: string;
  sortBy: string;
  setProducts: (products: Product[]) => void;
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  toggleTheme: () => void;
  setSearchTerm: (term: string) => void;
  setSelectedCategory: (category: string) => void;
  setSortBy: (sort: string) => void;
}

export const useStore = create<Store>((set, get) => ({
  products: [],
  cart: [],
  isDarkMode: false,
  searchTerm: '',
  selectedCategory: '',
  sortBy: 'default',
  
  setProducts: (products) => set({ products }),
  
  addToCart: (product) => set((state) => {
    const existing = state.cart.find(item => item.id === product.id);
    if (existing) {
      return {
        cart: state.cart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      };
    }
    return { cart: [...state.cart, { ...product, quantity: 1 }] };
  }),
  
  removeFromCart: (id) => set((state) => ({
    cart: state.cart.filter(item => item.id !== id)
  })),
  
  updateQuantity: (id, quantity) => set((state) => ({
    cart: quantity <= 0 
      ? state.cart.filter(item => item.id !== id)
      : state.cart.map(item => item.id === id ? { ...item, quantity } : item)
  })),
  
  clearCart: () => set({ cart: [] }),
  
  toggleTheme: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
  
  setSearchTerm: (term) => set({ searchTerm: term }),
  
  setSelectedCategory: (category) => set({ selectedCategory: category }),
  
  setSortBy: (sort) => set({ sortBy: sort })
}));