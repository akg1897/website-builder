# Configuration Guide

All website content is now configurable through a single file: **`src/config/site.ts`**

## 📝 Quick Start

To customize your website, edit the values in `src/config/site.ts`. All changes will automatically reflect across all pages.

## 🔧 Configuration Sections

### Company Information

```typescript
company: {
  name: 'WebCraft',              // Your company name
  email: 'hello@webcraft.com',   // Contact email
  phone: '+1 (234) 567-890',     // Contact phone
  address: {
    street: '123 Web Street',
    city: 'San Francisco',
    state: 'CA',
    zip: '94102',
    country: 'United States',
  },
}
```

**Used in:**
- Navbar logo
- Footer (all sections)
- Contact page
- All page metadata

### Business Hours

```typescript
hours: {
  weekdays: '9:00 AM - 6:00 PM',
  saturday: '10:00 AM - 4:00 PM',
  sunday: 'Closed',
}
```

**Used in:**
- Contact page (office hours section)
- Footer

### Social Media Links

```typescript
social: {
  facebook: '#',
  twitter: '#',
  instagram: '#',
  linkedin: '#',
}
```

**Used in:**
- Footer (social icons)

### Pricing Plans

Three pricing tiers are fully configurable:

```typescript
pricing: {
  starter: {
    name: 'Starter',
    price: '$299',
    description: 'Perfect for small businesses...',
    features: [...],
    highlighted: false,
  },
  professional: { ... },
  enterprise: { ... },
}
```

**Used in:**
- Pricing page (full pricing cards)
- Home page (pricing teaser showing starter price)

**To update pricing:**
1. Change `price` values
2. Modify `features` arrays
3. Update `description` text
4. Set `highlighted: true` on the plan you want to emphasize

### Add-on Services

```typescript
addons: [
  { name: 'Logo Design', price: '$199' },
  { name: 'Content Writing', price: '$99/page' },
  ...
]
```

**Used in:**
- Pricing page (add-ons section)

### Services Offered

Eight services with descriptions and features:

```typescript
services: [
  {
    title: 'Custom Web Design',
    description: '...',
    features: ['...', '...'],
  },
  ...
]
```

**Used in:**
- Services page (full service cards)
- Home page (services overview - first 3 only)

**To add/remove services:**
- Add or remove objects from the `services` array
- Icons are automatically assigned based on array position

### Company Values

Six core values displayed on About page:

```typescript
values: [
  {
    title: 'Client-Focused',
    description: '...',
  },
  ...
]
```

**Used in:**
- About page (values section)

### Benefits (Why Choose Us)

Six key benefits for the home page:

```typescript
benefits: [
  { title: 'Modern Design', description: '...' },
  ...
]
```

**Used in:**
- Home page (Why Choose Us section)

### Process Steps

Four-step process workflow:

```typescript
process: [
  {
    step: '01',
    title: 'Consultation',
    description: '...',
  },
  ...
]
```

**Used in:**
- Home page (How It Works section)
- Services page (Our Process section)

### Technology Stack

Technologies you use:

```typescript
technologies: [
  'React',
  'Next.js',
  'TypeScript',
  ...
]
```

**Used in:**
- Services page (technology showcase)

### Statistics

Key stats displayed throughout the site:

```typescript
stats: {
  satisfaction: '100%',
  delivery: '7 Day',
  support: '24/7',
}
```

**Used in:**
- Home page (stats section)
- About page (by the numbers section)

## 🎯 Common Customization Tasks

### Change Company Name

1. Update `siteConfig.company.name` in `src/config/site.ts`
2. Appears automatically in Navbar, Footer, and About page

### Update Contact Information

1. Modify `siteConfig.company.email`, `phone`, and `address`
2. Changes reflect in Footer and Contact page

### Adjust Pricing

1. Edit `siteConfig.pricing.starter`, `professional`, or `enterprise`
2. Update `price`, `features`, or `description`
3. Set `highlighted: true` on your featured plan

### Add/Remove Services

1. Add or remove objects in `siteConfig.services` array
2. Each service needs `title`, `description`, and `features`
3. Icons assigned automatically

### Modify Business Hours

1. Update `siteConfig.hours` object
2. Changes apply to Contact page immediately

## 📍 Where Config is Used

| Config Property | Home | Services | Pricing | About | Contact | Navbar | Footer |
|----------------|------|----------|---------|-------|---------|--------|--------|
| company.name   | -    | -        | -       | ✓     | -       | ✓      | ✓      |
| company.email  | -    | -        | -       | -     | ✓       | -      | ✓      |
| company.phone  | -    | -        | -       | -     | ✓       | -      | ✓      |
| company.address| -    | -        | -       | -     | ✓       | -      | ✓      |
| hours          | -    | -        | -       | -     | ✓       | -      | -      |
| social         | -    | -        | -       | -     | -       | -      | ✓      |
| pricing        | ✓    | -        | ✓       | -     | -       | -      | -      |
| addons         | -    | -        | ✓       | -     | -       | -      | -      |
| services       | ✓    | ✓        | -       | -     | -       | -      | -      |
| values         | -    | -        | -       | ✓     | -       | -      | -      |
| benefits       | ✓    | -        | -       | -     | -       | -      | -      |
| process        | ✓    | ✓        | -       | -     | -       | -      | -      |
| technologies   | -    | ✓        | -       | -     | -       | -      | -      |
| stats          | ✓    | -        | -       | ✓     | -       | -      | -      |

## 💡 Tips

1. **TypeScript Safety**: The config file is typed, so your IDE will help catch errors
2. **Live Reload**: Changes to the config file trigger hot reload in development
3. **Array Order**: Services, benefits, and values display in the order defined in arrays
4. **Backup**: Keep a backup of your customized config file before major changes
5. **Testing**: After making changes, test all pages to ensure content displays correctly

## 🚫 What Was Removed

Since this is a new business:
- Portfolio page (completely removed)
- Client testimonials (removed from all pages)
- Team section (removed from About page)
- Portfolio preview (removed from Home page)
- Fake project counts (replaced with honest "New" status)

The website now focuses on:
- Services and capabilities
- Transparent pricing
- Process and approach
- Building trust through design and copy

## ✅ Next Steps

1. Open `src/config/site.ts`
2. Update company information
3. Adjust pricing as needed
4. Customize services to match your offerings
5. Test the website to see your changes
6. Deploy!

All your content is now in one place, making it easy to maintain and update as your business grows.
