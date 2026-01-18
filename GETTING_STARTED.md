# Getting Started Guide

## Quick Start

Your WebCraft website is ready! Follow these steps to get started:

### 1. View the Website

The development server is running at:
- **Local**: http://localhost:3000
- **Network**: http://192.168.4.84:3000

Open your browser and navigate to http://localhost:3000 to see your website!

### 2. Project Commands

```bash
# Development server (already running)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 📝 Customization Checklist

### Essential Customizations

- [ ] **Branding**
  - Update "WebCraft" to your company name in:
    - `src/components/Navbar.tsx` (lines 45-48)
    - `src/components/Footer.tsx` (lines 15-18)
    - `src/app/layout.tsx` (metadata)

- [ ] **Contact Information**
  - Update in `src/components/Footer.tsx`:
    - Email: hello@webcraft.com → your-email@domain.com
    - Phone: +1 (234) 567-890 → your phone
    - Address: Update location details
  - Update same info in `src/app/contact/page.tsx`

- [ ] **Pricing**
  - Adjust pricing tiers in `src/app/pricing/page.tsx` if needed
  - Update feature lists per package

- [ ] **Services**
  - Customize service offerings in `src/app/services/page.tsx`
  - Update descriptions to match your actual services

- [ ] **About Page**
  - Replace placeholder story with your real company story
  - Update team member information or remove section
  - Adjust statistics to match your business

- [ ] **Portfolio**
  - Replace gradient placeholders with real project images
  - Update project descriptions
  - Add actual project links (uncomment ExternalLink functionality)

### Optional Enhancements

- [ ] **Images**: Replace gradient placeholders with actual images
- [ ] **Logo**: Add a custom logo SVG or image
- [ ] **Favicon**: Replace default favicon in `src/app/favicon.ico`
- [ ] **Social Media**: Update social media links in Footer
- [ ] **Form Integration**: Connect contact form to backend/email service
- [ ] **Analytics**: Add Google Analytics or other tracking
- [ ] **Colors**: Customize color scheme in `src/app/globals.css`

## 🎨 Color Customization

To change the color scheme, edit `src/app/globals.css`:

```css
:root {
  --primary: #6366f1;     /* Change this */
  --accent: #8b5cf6;      /* And this */
}
```

Common color schemes:
- **Blue/Teal**: `#3b82f6` and `#14b8a6`
- **Green/Emerald**: `#10b981` and `#059669`
- **Orange/Red**: `#f97316` and `#ef4444`
- **Pink/Rose**: `#ec4899` and `#f43f5e`

## 📱 Testing

Test your website on:
- [ ] Desktop browsers (Chrome, Firefox, Safari, Edge)
- [ ] Mobile devices (iOS Safari, Chrome Mobile)
- [ ] Tablet devices
- [ ] Dark mode (toggle in system preferences)
- [ ] Different screen sizes

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub:
   ```bash
   git add .
   git commit -m "Initial website setup"
   git push
   ```

2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Deploy!

### Environment Variables

If you add backend services, create `.env.local`:

```bash
NEXT_PUBLIC_API_URL=your-api-url
NEXT_PUBLIC_GOOGLE_ANALYTICS=your-ga-id
# Add more as needed
```

## 📧 Form Integration

The contact form currently logs to console. To make it functional:

### Option 1: Email Service (Resend, SendGrid, etc.)

1. Install email service SDK
2. Create API route: `src/app/api/contact/route.ts`
3. Update form submission in `src/app/contact/page.tsx`

### Option 2: Form Service (Formspree, Form.io, etc.)

1. Sign up for service
2. Update form action attribute
3. Configure submission endpoint

### Option 3: Backend API

1. Create your own API endpoint
2. Update form submission handler
3. Add proper validation and error handling

## 🔧 Common Tasks

### Adding a New Page

1. Create folder: `src/app/new-page/`
2. Create file: `src/app/new-page/page.tsx`
3. Add route to navbar in `src/components/Navbar.tsx`

### Adding a Blog

1. Create `src/app/blog/page.tsx` for blog listing
2. Create `src/app/blog/[slug]/page.tsx` for individual posts
3. Choose a CMS (Sanity, Contentful, or MDX)

### Updating Metadata (SEO)

Update metadata in each page file:

```typescript
export const metadata: Metadata = {
  title: 'Your Title',
  description: 'Your description',
};
```

## 📊 Analytics Setup

### Google Analytics

1. Get GA tracking ID
2. Install `@next/third-parties`:
   ```bash
   npm install @next/third-parties
   ```
3. Add to `layout.tsx`

### Alternative: Vercel Analytics

```bash
npm install @vercel/analytics
```

Add to your root layout.

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm run dev
```

### Build Errors

```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

### Dependencies Issues

```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [Lucide Icons](https://lucide.dev/)

## 🎯 Next Steps

1. ✅ Review the website at http://localhost:3000
2. ✅ Customize branding and content
3. ✅ Test on different devices
4. ✅ Set up form integration
5. ✅ Deploy to production
6. ✅ Add analytics tracking
7. ✅ Monitor and optimize

---

Need help? Check the main README.md or Next.js documentation!
