import { Metadata } from 'next';
import { Code, Palette, Zap, ShoppingCart, Search, Smartphone, Globe, BarChart, Wrench, Headphones } from 'lucide-react';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'Our Services - Professional Web Design & Development | WebCraft',
  description: 'Comprehensive web design and development services including custom websites, e-commerce solutions, SEO optimization, and ongoing maintenance.',
};

export default function ServicesPage() {
  const icons = [Palette, Code, ShoppingCart, Search, Smartphone, Globe, BarChart, Wrench];
  const services = siteConfig.services.map((service, index) => ({
    icon: icons[index % icons.length],
    ...service,
  }));

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Section className="pt-32 pb-20 md:pt-40 md:pb-32 bg-gradient-to-b from-white to-gray-50 dark:from-[#0a0a0a] dark:to-gray-900">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Our <span className="gradient-text">Services</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
            Comprehensive web solutions designed to help your business thrive online. From design to deployment and beyond.
          </p>
        </div>
      </Section>

      {/* Services Grid */}
      <Section className="bg-white dark:bg-[#0a0a0a]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <Card key={index} hover className="border border-gray-200 dark:border-gray-800">
              <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6">
                <service.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                    <div className="w-1.5 h-1.5 bg-indigo-600 dark:bg-indigo-400 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>

      {/* Process Section */}
      <Section className="bg-gray-50 dark:bg-gray-900">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Our <span className="gradient-text">Process</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A proven methodology that ensures your project exceeds expectations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              number: '01',
              title: 'Discovery',
              description: 'We learn about your business, goals, target audience, and competition to create the perfect strategy.',
            },
            {
              number: '02',
              title: 'Design',
              description: 'Our designers create beautiful mockups that align with your brand and engage your audience.',
            },
            {
              number: '03',
              title: 'Development',
              description: 'We bring the design to life with clean, efficient code and rigorous testing across all devices.',
            },
            {
              number: '04',
              title: 'Launch & Support',
              description: 'We deploy your site and provide ongoing support to ensure continued success and growth.',
            },
          ].map((step, index) => (
            <div key={index} className="relative">
              <div className="text-6xl font-bold text-indigo-100 dark:text-indigo-900/30 mb-4">
                {step.number}
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Technology Stack */}
      <Section className="bg-white dark:bg-[#0a0a0a]">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Modern <span className="gradient-text">Technology Stack</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            We use cutting-edge technologies to build fast, secure, and scalable websites
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {siteConfig.technologies.map((tech, index) => (
            <Card key={index} className="text-center border border-gray-200 dark:border-gray-800">
              <div className="font-semibold text-lg">{tech}</div>
            </Card>
          ))}
        </div>
      </Section>

      {/* CTA Section */}
      <Section className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg md:text-xl text-indigo-100 mb-10 leading-relaxed">
            Let's discuss your project and create something amazing together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" variant="secondary">
                Start Your Project
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/pricing">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-indigo-600">
                View Pricing
              </Button>
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
}
