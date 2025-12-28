# Deployment Guide

## Quick Deployment Options

### Option 1: Netlify (Recommended)

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify:**
   ```bash
   netlify login
   ```

3. **Deploy:**
   ```bash
   npm run deploy:netlify
   ```

### Option 2: Vercel

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   npm run deploy:vercel
   ```

### Option 3: Manual Netlify Deployment

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Go to [Netlify](https://netlify.com) and drag the `build` folder to deploy**

### Option 4: GitHub Pages

1. **Install gh-pages:**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add to package.json:**
   ```json
   "homepage": "https://yourusername.github.io/ecommerce-app",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d build"
   }
   ```

3. **Deploy:**
   ```bash
   npm run deploy
   ```

## Environment Variables (if needed)

Create a `.env` file in the root directory:
```
REACT_APP_API_URL=https://fakestoreapi.com
```

## Build Optimization

The app is already optimized with:
- Code splitting
- Minification
- Gzip compression
- Tree shaking
- Image optimization

## Performance Tips

1. **Enable caching** in your hosting provider
2. **Use CDN** for static assets
3. **Enable HTTPS** (most providers do this automatically)
4. **Monitor performance** with tools like Lighthouse

## Troubleshooting

### Common Issues:

1. **Routing issues on deployment:**
   - Make sure your hosting provider supports SPA routing
   - The `netlify.toml` file handles this for Netlify

2. **API CORS issues:**
   - FakeStore API supports CORS, but if you face issues, consider using a proxy

3. **Build failures:**
   - Check Node.js version compatibility
   - Clear node_modules and reinstall: `rm -rf node_modules package-lock.json && npm install`

## Post-Deployment Checklist

- [ ] Test all routes work correctly
- [ ] Verify API calls are working
- [ ] Test responsive design on mobile
- [ ] Check dark/light mode toggle
- [ ] Test cart functionality
- [ ] Verify form validation
- [ ] Test search and filter features