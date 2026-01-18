# Project Structure Reference

## 📂 Directory Overview

```
website-builder/
│
├── 📁 src/
│   ├── 📁 app/                      # Next.js App Router pages
│   │   ├── 📄 layout.tsx            # Root layout (Navbar, Footer, SEO)
│   │   ├── 📄 page.tsx              # Home page
│   │   ├── 📄 globals.css           # Global styles & theme
│   │   │
│   │   ├── 📁 about/
│   │   │   └── 📄 page.tsx          # About page
│   │   │
│   │   ├── 📁 contact/
│   │   │   └── 📄 page.tsx          # Contact form page
│   │   │
│   │   ├── 📁 portfolio/
│   │   │   └── 📄 page.tsx          # Portfolio showcase
│   │   │
│   │   ├── 📁 pricing/
│   │   │   └── 📄 page.tsx          # Pricing packages
│   │   │
│   │   └── 📁 services/
│   │       └── 📄 page.tsx          # Services page
│   │
│   └── 📁 components/               # React components
│       ├── 📄 Navbar.tsx            # Navigation bar
│       ├── 📄 Footer.tsx            # Site footer
│       │
│       └── 📁 ui/                   # Reusable UI components
│           ├── 📄 Button.tsx        # Button component
│           ├── 📄 Card.tsx          # Card component
│           ├── 📄 Section.tsx       # Section wrapper
│           └── 📄 Container.tsx     # Container wrapper
│
├── 📁 public/                       # Static assets
│   ├── favicon.ico
│   ├── next.svg
│   └── vercel.svg
│
├── 📄 package.json                  # Dependencies
├── 📄 tsconfig.json                 # TypeScript config
├── 📄 next.config.ts                # Next.js config
├── 📄 postcss.config.mjs            # PostCSS config
├── 📄 eslint.config.mjs             # ESLint config
├── 📄 README.md                     # Main documentation
└── 📄 GETTING_STARTED.md            # Quick start guide
```

## 📄 File Descriptions

### Core Files

**src/app/layout.tsx**
- Root layout wrapping all pages
- Contains Navbar and Footer
- SEO metadata configuration
- Font setup (Geist Sans & Mono)

**src/app/globals.css**
- Tailwind CSS imports
- CSS variables for theming
- Dark mode styles
- Custom utility classes (gradient-text, glass-card)

**src/app/page.tsx** (Home Page)
- Hero section with CTA
- Services overview (3 cards)
- Why choose us (6 benefits)
- Pricing teaser
- Process (4 steps)
- Portfolio preview
- Final CTA section

### Page Components

**src/app/services/page.tsx**
- 8 detailed service cards
- 4-step process explanation
- Technology stack showcase
- CTA section

**src/app/pricing/page.tsx**
- 3 pricing tiers (Starter, Professional, Enterprise)
- Add-ons section
- FAQ section
- CTA

**src/app/portfolio/page.tsx**
- 9 project placeholders
- Category filters (static)
- Stats section
- Testimonials (3 examples)
- CTA

**src/app/about/page.tsx**
- Company story
- 6 core values
- Team section (4 members)
- Statistics
- Why choose us
- CTA

**src/app/contact/page.tsx**
- Contact form (name, email, phone, service, budget, message)
- Success message animation
- Contact information cards (email, phone, location)
- Office hours
- FAQ section

### Layout Components

**src/components/Navbar.tsx**
- Sticky navigation
- Mobile menu toggle
- Scroll-based background change
- Links to all pages
- CTA button

**src/components/Footer.tsx**
- 4-column layout
- Company info & social links
- Quick links
- Services list
- Contact information
- Bottom bar with copyright

### UI Components

**src/components/ui/Button.tsx**
- Variants: primary, secondary, outline, ghost
- Sizes: sm, md, lg
- Hover effects and animations

**src/components/ui/Card.tsx**
- Base card component
- Optional hover effect
- Optional glassmorphism
- Rounded corners and shadow

**src/components/ui/Section.tsx**
- Consistent spacing wrapper
- Responsive padding
- Optional ID for anchor links

**src/components/ui/Container.tsx**
- Max-width container
- Responsive padding
- Centered content

## 🎨 Styling System

### Color Variables (globals.css)

**Light Mode:**
- Background: `#ffffff`
- Foreground: `#0a0a0a`
- Primary: `#6366f1` (Indigo)
- Accent: `#8b5cf6` (Purple)
- Secondary: `#f1f5f9`
- Muted: `#64748b`

**Dark Mode:**
- Background: `#0a0a0a`
- Foreground: `#ededed`
- Primary: `#818cf8`
- Accent: `#a78bfa`
- Card: `#171717`

### Custom Classes

- `.gradient-text` - Gradient text effect
- `.glass-card` - Glassmorphism effect

### Tailwind Utilities

Common patterns used:
- Spacing: `py-16 md:py-24` (responsive padding)
- Grid: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
- Shadows: `shadow-lg`, `shadow-2xl`
- Rounded: `rounded-lg`, `rounded-2xl`, `rounded-full`
- Gradients: `bg-gradient-to-r from-indigo-600 to-purple-600`

## 🔗 Navigation Structure

```
Home (/)
├── Services (/services)
├── Pricing (/pricing)
├── Portfolio (/portfolio)
├── About (/about)
└── Contact (/contact)
```

All pages include:
- SEO metadata
- Responsive design
- Dark mode support
- Consistent header/footer

## 📦 Dependencies

**Production:**
- next: ^16.1.3
- react: ^19.0.0
- react-dom: ^19.0.0
- lucide-react: ^0.468.0

**Development:**
- typescript: ^5
- @types/node: ^20
- @types/react: ^19
- @types/react-dom: ^19
- eslint: ^9
- eslint-config-next: ^16.1.3
- tailwindcss: ^4.0.0
- @tailwindcss/postcss: ^4.0.0

## 🚀 Scripts

```json
{
  "dev": "next dev",           // Development server
  "build": "next build",       // Production build
  "start": "next start",       // Production server
  "lint": "next lint"          // Run ESLint
}
```

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: ≥ 1024px

Tailwind breakpoints used:
- `sm:` - 640px
- `md:` - 768px
- `lg:` - 1024px
- `xl:` - 1280px

## ✨ Key Features

1. **Dark Mode**: Automatic based on system preference
2. **SEO**: Metadata on all pages
3. **Responsive**: Mobile-first design
4. **Animations**: Smooth transitions and hover effects
5. **Type-Safe**: Full TypeScript coverage
6. **Modern Stack**: Latest Next.js, React, Tailwind
7. **Accessible**: Semantic HTML and ARIA labels
8. **Performance**: Optimized builds and lazy loading

## 🔄 Data Flow

**Static Pages** (All current pages)
- Pre-rendered at build time
- Fast loading
- SEO-friendly
- No server required

**Form Submission** (Contact page)
- Client-side validation
- Currently logs to console
- Ready for API integration

## 🎯 Customization Points

**High Priority:**
1. Company name (Navbar, Footer)
2. Contact info (Footer, Contact page)
3. Pricing (amounts, features)
4. Services (descriptions)

**Medium Priority:**
5. About content (story, team)
6. Portfolio (projects, images)
7. Colors (globals.css)
8. Logo (public folder)

**Low Priority:**
9. Icons (lucide-react)
10. Fonts (layout.tsx)
11. Animations (component classes)

---

This structure is designed for easy customization and scalability!
