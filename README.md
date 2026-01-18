# WebCraft - Modern Web Design Services Website

A modern, high-conversion website built for a web design services business. Features ultra-modern design, smooth animations, and a premium SaaS-style UI.

## 🚀 Features

- **Modern Design**: Ultra-modern, minimalist design with premium feel
- **Fully Responsive**: Mobile-first approach, perfect on all devices
- **Dark Mode**: Built-in dark mode support
- **SEO Optimized**: Comprehensive meta tags and OpenGraph support
- **Type-Safe**: Built with TypeScript for reliability
- **Fast Performance**: Optimized for speed with Next.js App Router
- **Accessible**: WCAG compliant components
- **Smooth Animations**: Beautiful hover effects and transitions

## 📁 Project Structure

```
website-builder/
├── src/
│   ├── app/
│   │   ├── about/          # About page
│   │   ├── contact/        # Contact form page
│   │   ├── portfolio/      # Portfolio showcase
│   │   ├── pricing/        # Pricing packages
│   │   ├── services/       # Services offered
│   │   ├── layout.tsx      # Root layout with navbar/footer
│   │   ├── page.tsx        # Home page
│   │   └── globals.css     # Global styles & theme
│   └── components/
│       ├── Navbar.tsx      # Sticky navigation
│       ├── Footer.tsx      # Site footer
│       └── ui/             # Reusable UI components
│           ├── Button.tsx
│           ├── Card.tsx
│           ├── Section.tsx
│           └── Container.tsx
├── public/                 # Static assets
├── package.json
└── next.config.ts
```

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Fonts**: Geist Sans & Geist Mono

## 📄 Pages

1. **Home** - Hero, services overview, benefits, pricing teaser, process, portfolio preview, CTA
2. **Services** - Complete service offerings with detailed descriptions
3. **Pricing** - Three-tier pricing (Starter $299, Professional $799, Enterprise $1,999)
4. **Portfolio** - Project showcase with placeholder examples
5. **About** - Company story, values, team, and statistics
6. **Contact** - Contact form with validation and office information

## 🎨 Design Features

- **Glassmorphism**: Modern glass-card effects
- **Gradient Text**: Eye-catching gradient typography
- **Soft Shadows**: Subtle depth with shadow effects
- **Large Typography**: Bold, readable fonts
- **Smooth Animations**: Hover effects and transitions
- **Modern Cards**: Clean, organized content presentation
- **Color Palette**: Indigo/Purple gradients with premium feel

## 🚀 Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎯 Customization

### Branding

Update the following to customize for your brand:

- **Logo**: Replace "WebCraft" in Navbar and Footer
- **Colors**: Modify color variables in `globals.css`
- **Copy**: Update text content throughout the pages
- **Images**: Replace gradient placeholders with actual images
- **Contact Info**: Update email, phone, and address in Footer and Contact page

### Theme Colors

Edit `src/app/globals.css` to customize the color scheme:

```css
:root {
  --primary: #6366f1;        /* Indigo */
  --accent: #8b5cf6;         /* Purple */
  /* ... more color variables */
}
```

## 🔍 SEO

Each page includes:
- Optimized meta titles and descriptions
- OpenGraph tags for social sharing
- Twitter Card tags
- Semantic HTML structure
- Accessible components

## 📱 Responsive Design

The site is fully responsive with breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## ⚡ Performance

- Next.js App Router for optimal performance
- Automatic code splitting
- Image optimization ready
- Font optimization with next/font
- CSS optimization with Tailwind

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
