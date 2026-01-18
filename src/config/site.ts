// Site Configuration
// Update this file to customize your website content

export const siteConfig = {
  // Company Information
  company: {
    name: 'WebCraft',
    email: 'hello@webcraft.com',
    phone: '+1 (234) 567-890',
    address: {
      street: '123 Web Street',
      city: 'San Francisco',
      state: 'CA',
      zip: '94102',
      country: 'United States',
    },
  },

  // Business Hours
  hours: {
    weekdays: '9:00 AM - 6:00 PM',
    saturday: '10:00 AM - 4:00 PM',
    sunday: 'Closed',
  },

  // Social Media Links
  social: {
    facebook: '#',
    twitter: '#',
    instagram: '#',
    linkedin: '#',
  },

  // Pricing Plans
  pricing: {
    starter: {
      name: 'Starter',
      price: '$299',
      description: 'Perfect for small businesses and personal projects',
      features: [
        'Up to 5 pages',
        'Responsive design',
        'Basic SEO setup',
        'Contact form',
        'Social media links',
        '1 month support',
        'Mobile optimized',
        '7-day delivery',
      ],
      highlighted: false,
      badge: 'Best for Small Business',
      cta: 'Get Started',
    },
    professional: {
      name: 'Professional',
      price: '$799',
      description: 'Ideal for growing businesses that need more features',
      features: [
        'Up to 10 pages',
        'Custom design',
        'Advanced SEO',
        'Content management',
        'Blog integration',
        'Analytics setup',
        '3 months support',
        'Priority delivery',
        'Email integration',
        'Social media integration',
      ],
      highlighted: false,
      badge: 'Most Popular',
      cta: 'Get Started',
    },
    custom: {
      name: 'Custom Solution',
      price: null,
      description: 'Tailored solutions for unique business requirements',
      features: [
        'Unlimited pages',
        'Premium custom design',
        'E-commerce functionality',
        'Advanced integrations',
        'Custom features',
        'API development',
        'Dedicated support',
        'Dedicated project manager',
        'Priority support',
        'Training included',
        'Performance optimization',
        'Security hardening',
      ],
      highlighted: false,
      badge: 'Enterprise',
      cta: 'Chat with us',
    },
  },

  // Add-on Services
  addons: [
    { name: 'Logo Design', price: '$199' },
    { name: 'Content Writing', price: '$99/page' },
    { name: 'Additional Revisions', price: '$49/revision' },
    { name: 'Monthly Maintenance', price: 'Starting at $29.99/month' },
  ],

  // Services Offered
  services: [
    {
      title: 'Custom Web Design',
      description: 'Unique, visually stunning designs tailored to your brand identity. We create memorable first impressions that convert visitors into customers.',
      features: ['Brand-focused design', 'User-centric layouts', 'Modern UI/UX', 'Responsive across all devices'],
    },
    {
      title: 'Web Development',
      description: 'Clean, efficient, and scalable code built with the latest technologies. We ensure your website performs flawlessly and loads lightning-fast.',
      features: ['React & Next.js', 'TypeScript', 'API Integration', 'Database Design'],
    },
    {
      title: 'E-commerce Solutions',
      description: 'Complete online store development with secure payment processing, inventory management, and an intuitive shopping experience.',
      features: ['Shopping cart', 'Payment gateway', 'Product management', 'Order tracking'],
    },
    {
      title: 'SEO Optimization',
      description: 'Boost your online visibility with comprehensive SEO strategies. We optimize your site to rank higher in search engine results.',
      features: ['On-page SEO', 'Technical SEO', 'Keyword research', 'Performance optimization'],
    },
    {
      title: 'Mobile-First Design',
      description: 'Your website will look and perform perfectly on all devices. We prioritize mobile experience without compromising desktop functionality.',
      features: ['Responsive layouts', 'Touch-optimized', 'Fast mobile loading', 'Progressive Web Apps'],
    },
    {
      title: 'Website Redesign',
      description: 'Breathe new life into your existing website. We modernize outdated sites while preserving your brand identity and improving performance.',
      features: ['Modern design refresh', 'Performance upgrades', 'UX improvements', 'Content migration'],
    },
    {
      title: 'Analytics & Tracking',
      description: 'Understand your visitors with comprehensive analytics integration. Make data-driven decisions to improve your online presence.',
      features: ['Google Analytics', 'Conversion tracking', 'Heat mapping', 'A/B testing setup'],
    },
    {
      title: 'Maintenance & Support',
      description: 'Keep your website running smoothly with ongoing maintenance and support. We handle updates, backups, and security patches.',
      features: ['Regular updates', 'Security monitoring', 'Bug fixes', 'Performance tuning'],
    },
  ],

  // Company Values
  values: [
    {
      title: 'Client-Focused',
      description: 'Your success is our success. We put your needs first and build lasting relationships.',
    },
    {
      title: 'Goal-Oriented',
      description: 'Every design decision is made with your business objectives in mind.',
    },
    {
      title: 'Innovation',
      description: 'We stay ahead of trends and use cutting-edge technologies.',
    },
    {
      title: 'Collaboration',
      description: 'We work closely with you throughout the entire process.',
    },
    {
      title: 'Quality First',
      description: 'We never compromise on quality. Every pixel matters.',
    },
    {
      title: 'Growth Mindset',
      description: 'We help your business grow with websites that deliver results.',
    },
  ],

  // Why Choose Us Benefits
  benefits: [
    { title: 'Modern Design', description: 'Clean, contemporary designs that stand out' },
    { title: 'Mobile-First', description: 'Perfect on every device, every screen size' },
    { title: 'SEO Optimized', description: 'Built to rank well in search engines' },
    { title: 'Lightning Fast', description: 'Optimized for speed and performance' },
    { title: 'Quality Assured', description: 'Rigorous testing for flawless results' },
    { title: 'Modern Tech Stack', description: 'Built with cutting-edge technologies' },
  ],

  // Process Steps
  process: [
    {
      step: '01',
      title: 'Consultation',
      description: 'We discuss your vision, goals, and requirements in detail',
    },
    {
      step: '02',
      title: 'Design',
      description: 'We create stunning mockups tailored to your brand identity',
    },
    {
      step: '03',
      title: 'Development',
      description: 'We build your website with clean, efficient code',
    },
    {
      step: '04',
      title: 'Launch',
      description: 'We deploy your site and provide ongoing support',
    },
  ],

  // Technology Stack
  technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Vercel', 'AWS'],

  // Statistics (displayed on homepage and about page)
  stats: {
    satisfaction: '100%',
    delivery: '7 Day',
    support: '24/7',
  },
};
