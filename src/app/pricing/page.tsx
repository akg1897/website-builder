import { Metadata } from 'next';
import { Check, Zap, Sparkles, Star } from 'lucide-react';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'Pricing - Affordable Web Design Packages | WebCraft',
  description: 'Transparent pricing for professional web design services starting from $299. Choose the perfect package for your business needs.',
};

export default function PricingPage() {
  const plans = [
    siteConfig.pricing.starter,
    siteConfig.pricing.professional,
    siteConfig.pricing.custom,
  ];

  const addons = siteConfig.addons;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Section className="pt-32 pb-20 md:pt-40 md:pb-32 bg-gradient-to-b from-white to-gray-50 dark:from-[#0a0a0a] dark:to-gray-900">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Simple, <span className="gradient-text">Transparent Pricing</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
            Choose the perfect package for your needs. No hidden fees, no surprises. Just great value and exceptional results.
          </p>
        </div>
      </Section>

      {/* Pricing Cards */}
      <Section className="bg-white dark:bg-[#0a0a0a]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`border ${
                plan.highlighted
                  ? 'border-indigo-600 dark:border-indigo-400 shadow-2xl scale-105'
                  : 'border-gray-200 dark:border-gray-800'
              } relative`}
            >
              {plan.badge && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2">
                  <div className="flex items-center space-x-2 px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full text-sm font-medium whitespace-nowrap">
                    <Star className="w-4 h-4" />
                    <span>{plan.badge}</span>
                  </div>
                </div>
              )}
              
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                {plan.price ? (
                  <div className="text-5xl font-bold gradient-text mb-3">{plan.price}</div>
                ) : (
                  <div className="text-3xl font-bold gradient-text mb-3">Let's Talk</div>
                )}
                <p className="text-gray-600 dark:text-gray-400 mb-8">{plan.description}</p>
                
                <Link href="/contact">
                  <Button
                    size="lg"
                    variant={plan.highlighted ? 'primary' : 'outline'}
                    className="w-full mb-8"
                  >
                    {plan.cta || 'Get Started'}
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>

                <div className="space-y-4 text-left">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start">
                      <Check className="w-5 h-5 text-indigo-600 dark:text-indigo-400 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Add-ons */}
      <Section className="bg-gray-50 dark:bg-gray-900">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Optional <span className="gradient-text">Add-Ons</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Enhance your package with additional services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {addons.map((addon, index) => (
            <Card key={index} className="border border-gray-200 dark:border-gray-800">
              <div className="flex justify-between items-center">
                <span className="font-semibold">{addon.name}</span>
                <span className="text-indigo-600 dark:text-indigo-400 font-bold">{addon.price}</span>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* FAQ Section */}
      <Section className="bg-white dark:bg-[#0a0a0a]">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-6">
          {[
            {
              question: 'What\'s included in the base price?',
              answer: 'Each package includes design, development, basic SEO, mobile optimization, and post-launch support as specified in the package details.',
            },
            {
              question: 'How long does it take to complete a website?',
              answer: 'The Starter package typically takes 7 days, Professional takes 2-3 weeks, and Enterprise projects vary based on complexity but usually 4-6 weeks.',
            },
            {
              question: 'Do you offer payment plans?',
              answer: 'Yes! We offer flexible payment plans for Professional and Enterprise packages. Contact us to discuss options.',
            },
            {
              question: 'What if I need changes after launch?',
              answer: 'All packages include support periods with free minor updates. Additional changes can be requested at $49/hour or through our maintenance packages.',
            },
            {
              question: 'Can I upgrade my package later?',
              answer: 'Absolutely! You can upgrade at any time. We\'ll credit your initial investment toward the higher-tier package.',
            },
          ].map((faq, index) => (
            <Card key={index} className="border border-gray-200 dark:border-gray-800">
              <h3 className="text-lg font-bold mb-3">{faq.question}</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{faq.answer}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* CTA Section */}
      <Section className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-lg md:text-xl text-indigo-100 mb-10 leading-relaxed">
            Get in touch today for a free consultation and let's discuss which package is right for you.
          </p>
          <Link href="/contact">
            <Button size="lg" variant="secondary">
              Contact Us Today
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </Section>
    </div>
  );
}
