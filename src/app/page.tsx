import Link from 'next/link';
import { ArrowRight, Code, Palette, Zap, CheckCircle, Sparkles, Layout, Search, Smartphone } from 'lucide-react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Section from '@/components/ui/Section';
import { siteConfig } from '@/config/site';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Section className="pt-32 pb-20 md:pt-40 md:pb-32 bg-gradient-to-b from-white to-gray-50 dark:from-[#0a0a0a] dark:to-gray-900">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
              Professional Web Design Services
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Transform Your Vision Into a{' '}
            <span className="gradient-text">Stunning Website</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            We create modern, high-performance websites that captivate your audience and drive real business results. Starting from just $299.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/contact">
              <Button size="lg" className="group">
                Get Started Today
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/services">
              <Button size="lg" variant="outline">
                View Services
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-20 max-w-2xl mx-auto">
            <div>
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">{siteConfig.stats.satisfaction}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Satisfaction</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">{siteConfig.stats.delivery}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Delivery</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">{siteConfig.stats.support}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Support</div>
            </div>
          </div>
        </div>
      </Section>

      {/* Services Overview */}
      <Section id="services" className="bg-white dark:bg-[#0a0a0a]">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Comprehensive web solutions tailored to your business needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card hover className="border border-gray-200 dark:border-gray-800">
            <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6">
              <Palette className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3">Web Design</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Beautiful, modern designs that capture your brand essence and engage your visitors from the first click.
            </p>
          </Card>

          <Card hover className="border border-gray-200 dark:border-gray-800">
            <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6">
              <Code className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3">Web Development</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Clean, efficient code built with the latest technologies for lightning-fast performance and scalability.
            </p>
          </Card>

          <Card hover className="border border-gray-200 dark:border-gray-800">
            <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6">
              <Zap className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3">Performance Optimization</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Blazing-fast load times and seamless user experiences that keep visitors engaged and coming back.
            </p>
          </Card>
        </div>

        <div className="text-center mt-12">
          <Link href="/services">
            <Button variant="outline" size="lg">
              View All Services
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </Section>

      {/* Why Choose Us */}
      <Section className="bg-gray-50 dark:bg-gray-900">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Why <span className="gradient-text">Choose Us</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            We deliver exceptional value through our commitment to quality and innovation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {siteConfig.benefits.map((benefit, index) => {
            const icons = [Layout, Smartphone, Search, Zap, CheckCircle, Sparkles];
            const Icon = icons[index % icons.length];
            return (
            <Card key={index} className="flex items-start space-x-4 border border-gray-200 dark:border-gray-800">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <Icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">{benefit.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">{benefit.description}</p>
              </div>
            </Card>
          );})}
        </div>
      </Section>

      {/* Pricing Teaser */}
      <Section className="bg-white dark:bg-[#0a0a0a]">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Simple, <span className="gradient-text">Transparent Pricing</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Professional websites that don't break the bank
          </p>
        </div>

        <Card className="max-w-2xl mx-auto text-center border border-gray-200 dark:border-gray-800">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
              Best Value
            </span>
          </div>
          
          <div className="mb-6">
            <div className="text-5xl md:text-6xl font-bold gradient-text mb-2">{siteConfig.pricing.starter.price}</div>
            <div className="text-gray-600 dark:text-gray-400">Starting price</div>
          </div>

          <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
            Get a professional, modern website with all the features you need to succeed online. Custom packages available for larger projects.
          </p>

          <Link href="/pricing">
            <Button size="lg" className="w-full sm:w-auto">
              View Pricing Plans
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </Card>
      </Section>

      {/* Process */}
      <Section className="bg-gray-50 dark:bg-gray-900">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Our streamlined process ensures your project runs smoothly from start to finish
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {siteConfig.process.map((process, index) => (
            <div key={index} className="relative">
              <div className="text-6xl font-bold text-indigo-100 dark:text-indigo-900/30 mb-4">
                {process.step}
              </div>
              <h3 className="text-xl font-bold mb-3">{process.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {process.description}
              </p>
              {index < 3 && (
                <div className="hidden md:block absolute top-12 -right-4 w-8 h-0.5 bg-gradient-to-r from-indigo-600 to-purple-600"></div>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* CTA Section */}
      <Section className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to Build Your Dream Website?
          </h2>
          <p className="text-lg md:text-xl text-indigo-100 mb-10 leading-relaxed">
            Let's transform your vision into a stunning online presence. Get started today with a free consultation.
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
