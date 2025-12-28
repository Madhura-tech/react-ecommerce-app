# E-Commerce React App

A complete React e-commerce application built with TypeScript, featuring product listing, search/filter functionality, shopping cart, checkout process, and dark/light mode toggle.

## Features

- **Product Listing**: Displays products from FakeStore API
- **Search & Filter**: Search by name, filter by category, sort by price/rating/name
- **Product Details**: Detailed view of individual products
- **Shopping Cart**: Add/remove/update quantities
- **Checkout**: Form validation and order processing
- **Theme Toggle**: Light/Dark mode using Zustand
- **Responsive Design**: Mobile-friendly layout
- **TypeScript**: Full type safety

## Technologies Used

- React 18 with TypeScript
- Zustand for state management
- React Router for navigation
- Axios for API calls
- FakeStore API for product data
- CSS3 with responsive design

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ecommerce-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Build for Production

```bash
npm run build
```

## Deployment

### Netlify Deployment

1. Build the project:
```bash
npm run build
```

2. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

3. Deploy to Netlify:
```bash
netlify deploy --prod --dir=build
```

### Vercel Deployment

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel --prod
```

## Project Structure

```
src/
├── components/
│   ├── Header.tsx
│   ├── ProductCard.tsx
│   └── SearchAndFilter.tsx
├── pages/
│   ├── Home.tsx
│   ├── ProductDetail.tsx
│   ├── Cart.tsx
│   └── Checkout.tsx
├── store/
│   └── index.ts
├── services/
│   └── api.ts
├── types/
│   └── index.ts
├── App.tsx
├── App.css
└── index.tsx
```

## Key Features Implementation

### State Management (Zustand)
- Global state for products, cart, theme, and filters
- Persistent cart functionality
- Theme toggle with system preference detection

### API Integration
- FakeStore API for product data
- Error handling and loading states
- Async data fetching with proper TypeScript types

### Form Validation
- Real-time validation for checkout form
- Email format validation
- Credit card number validation
- Required field validation

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly interface
- Optimized for all screen sizes

## Screenshots

### Home Page (Light Mode)
- Product grid with search and filter options
- Category filtering and sorting functionality

### Home Page (Dark Mode)
- Dark theme implementation
- Consistent styling across all components

### Product Detail Page
- Detailed product information
- Add to cart functionality
- Responsive image display

### Shopping Cart
- Cart item management
- Quantity controls
- Order summary

### Checkout Page
- Form validation
- Order summary
- Payment information form

## API Endpoints Used

- `GET /products` - Fetch all products
- `GET /products/{id}` - Fetch single product
- `GET /products/categories` - Fetch categories

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License