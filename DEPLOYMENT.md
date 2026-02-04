# Deployment Guide

This guide provides step-by-step instructions for deploying the Healthcare Translation Platform.

## Prerequisites

- Node.js 18+ installed
- Git installed and configured
- GitHub account (for repository)
- Deployment platform account (Vercel/Netlify/etc.)

## Local Development

1. **Install dependencies**
```bash
npm install
```

2. **Start development server**
```bash
npm run dev
```

3. **Build for production**
```bash
npm run build
```

## Deployment Options

### Option 1: Vercel (Easiest & Recommended)

Vercel is perfect for React/Vite applications and offers:
- Automatic deployments from Git
- Instant global CDN
- Free SSL certificates
- Zero configuration needed

**Steps:**

1. **Push your code to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo-url>
git push -u origin main
```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Import your GitHub repository
   - Vercel will auto-detect Vite settings
   - Click "Deploy"

3. **Your app is live!**
   - Vercel will provide a URL like: `your-app.vercel.app`
   - Every push to main branch auto-deploys

**Vercel CLI Alternative:**
```bash
npm install -g vercel
vercel
# Follow the prompts
```

### Option 2: Netlify

Similar to Vercel, great for static sites:

1. **Build the app**
```bash
npm run build
```

2. **Deploy via Netlify CLI**
```bash
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod
```

**Or use Netlify UI:**
- Go to [netlify.com](https://netlify.com)
- Drag and drop the `dist` folder
- Done!

### Option 3: GitHub Pages

Free hosting on GitHub:

1. **Update vite.config.js**
```javascript
export default defineConfig({
  base: '/healthcare-translator/', // Your repo name
  // ... rest of config
});
```

2. **Install gh-pages**
```bash
npm install --save-dev gh-pages
```

3. **Deploy**
```bash
npm run build
npx gh-pages -d dist
```

4. **Enable GitHub Pages**
   - Go to repository Settings → Pages
   - Source: gh-pages branch
   - Your site: `https://yourusername.github.io/healthcare-translator/`

### Option 4: Render

1. **Push to GitHub**

2. **Create New Web Service on Render**
   - Build Command: `npm install && npm run build`
   - Publish Directory: `dist`
   - Auto-deploy from Git

### Option 5: Railway

1. **Install Railway CLI**
```bash
npm install -g @railway/cli
```

2. **Deploy**
```bash
railway login
railway init
railway up
```

## Environment Variables

If you add backend functionality, you'll need environment variables:

**Vercel:**
- Dashboard → Settings → Environment Variables

**Netlify:**
- Dashboard → Site Settings → Build & Deploy → Environment

**GitHub Pages:**
- Not recommended for apps with secrets

## Post-Deployment Checklist

- [ ] Test all features in production
- [ ] Verify audio recording works
- [ ] Check translation functionality
- [ ] Test search feature
- [ ] Verify summary generation
- [ ] Check responsive design on mobile
- [ ] Test on different browsers
- [ ] Set up custom domain (optional)
- [ ] Add SSL certificate (usually automatic)
- [ ] Set up monitoring/analytics

## Custom Domain Setup

### Vercel
1. Dashboard → Domains
2. Add your domain
3. Update DNS records as shown

### Netlify
1. Domain Settings → Add custom domain
2. Follow DNS configuration steps

### GitHub Pages
1. Add `CNAME` file to `public/` folder with your domain
2. Update DNS A records to GitHub IPs

## Monitoring & Analytics

Consider adding:
- **Google Analytics** for usage tracking
- **Sentry** for error tracking
- **LogRocket** for session replay
- **Hotjar** for user behavior

## Troubleshooting

### Build Fails
- Check Node.js version (18+)
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check for syntax errors in files

### 404 on Routes (SPA)
- Add `_redirects` file for Netlify: `/* /index.html 200`
- Vercel handles this automatically

### Audio Recording Not Working
- Ensure HTTPS (required for microphone access)
- Check browser permissions
- Verify MediaRecorder API support

### API Calls Failing
- Check CORS settings
- Verify API endpoint URLs
- Check browser console for errors

## Performance Optimization

1. **Enable Compression**
   - Vercel/Netlify do this automatically
   
2. **Optimize Images**
   - Use WebP format
   - Compress before upload

3. **Code Splitting**
   - Vite handles this automatically

4. **Caching**
   - Set up CDN caching headers

## Security Best Practices

1. **Never commit API keys**
   - Use environment variables
   - Add `.env` to `.gitignore`

2. **Implement CSP Headers**
```
Content-Security-Policy: default-src 'self'
```

3. **Enable HTTPS**
   - Free with Vercel/Netlify

4. **Add Rate Limiting**
   - Implement on API routes

## Scaling Considerations

When traffic grows:
- Migrate to serverless functions
- Add Redis for caching
- Implement CDN for static assets
- Use database for conversation storage
- Add load balancing

## Support

If you encounter issues:
1. Check the troubleshooting section
2. Review platform-specific documentation
3. Check browser console for errors
4. Open an issue on GitHub

---

Good luck with your deployment! 🚀
