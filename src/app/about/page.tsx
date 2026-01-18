import { Metadata } from 'next';
import { Heart, Target, Zap, Users, Award, TrendingUp } from 'lucide-react';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'About Us - Meet the WebCraft Team | WebCraft',
  description: 'Learn about WebCraft, our mission, values, and the passionate team behind your next amazing website.',
};

export default function AboutPage() {
  const icons = [Heart, Target, Zap, Users, Award, TrendingUp];
  const values = siteConfig.values.map((value, index) => ({
    icon: icons[index % icons.length],
    ...value,
  }));

  const team = [
    {
      name: 'Alex Thompson',
      role: 'Founder & Lead Designer',
      bio: '10+ years of experience crafting beautiful digital experiences',
      color: 'from-indigo-500 to-purple-500',
    },
    {
      name: 'Sarah Martinez',
      role: 'Senior Developer',
      bio: 'Full-stack expert specializing in React and Next.js',
      color: 'from-pink-500 to-rose-500',
    },
    {
      name: 'David Kim',
      role: 'UX Designer',
      bio: 'User experience specialist with a passion for intuitive design',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      name: 'Emma Wilson',
      role: 'Project Manager',
      bio: 'Ensuring projects run smoothly from concept to launch',
      color: 'from-green-500 to-emerald-500',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Section className="pt-32 pb-20 md:pt-40 md:pb-32 bg-gradient-to-b from-white to-gray-50 dark:from-[#0a0a0a] dark:to-gray-900">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            About <span className="gradient-text">WebCraft</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
            We're a passionate team of designers and developers dedicated to creating exceptional web experiences that drive real business results.
          </p>
        </div>
      </Section>

      {/* Our Story */}
      <Section className="bg-white dark:bg-[#0a0a0a]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Our <span className="gradient-text">Story</span>
            </h2>
            <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
              <p>
                WebCraft was born from a simple belief: every business deserves a stunning online presence that doesn't cost a fortune. We started with a mission to make professional web design accessible to businesses of all sizes.
              </p>
              <p>
                What began as a small team of passionate creators has grown into a full-service web design agency. We've helped dozens of businesses transform their digital presence, increase conversions, and achieve their online goals.
              </p>
              <p>
                Today, we combine modern design principles with cutting-edge technology to create websites that not only look beautiful but perform exceptionally. Every project we take on is an opportunity to push boundaries and exceed expectations.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="w-full h-96 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl"></div>
          </div>
        </div>
      </Section>

      {/* Values */}
      <Section className="bg-gray-50 dark:bg-gray-900">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Our <span className="gradient-text">Values</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            The principles that guide everything we do
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <Card key={index} className="border border-gray-200 dark:border-gray-800">
              <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6">
                <value.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">{value.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {value.description}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Team */}
      <Section className="bg-white dark:bg-[#0a0a0a]">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Meet the <span className="gradient-text">Team</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            The talented individuals behind your next great website
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <Card key={index} hover className="border border-gray-200 dark:border-gray-800 text-center">
              <div className={`w-32 h-32 bg-gradient-to-br ${member.color} rounded-full mx-auto mb-6`}></div>
              <h3 className="text-xl font-bold mb-2">{member.name}</h3>
              <div className="text-indigo-600 dark:text-indigo-400 font-medium mb-3 text-sm">
                {member.role}
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                {member.bio}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Stats */}
      <Section className="bg-gray-50 dark:bg-gray-900">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            By the <span className="gradient-text">Numbers</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold gradient-text mb-3">{siteConfig.stats.satisfaction}</div>
            <div className="text-gray-600 dark:text-gray-400">Client Satisfaction</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold gradient-text mb-3">{siteConfig.stats.delivery}</div>
            <div className="text-gray-600 dark:text-gray-400">Average Delivery</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold gradient-text mb-3">{siteConfig.stats.support}</div>
            <div className="text-gray-600 dark:text-gray-400">Support Available</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold gradient-text mb-3">New</div>
            <div className="text-gray-600 dark:text-gray-400">Fresh Perspective</div>
          </div>
        </div>
      </Section>

      {/* Why Choose Us */}
      <Section className="bg-white dark:bg-[#0a0a0a]">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            About <span className="gradient-text">{siteConfig.company.name}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {[
            {
              title: 'Transparent Process',
              description: 'We keep you informed every step of the way. No surprises, no hidden costs.',
            },
            {
              title: 'Fast Turnaround',
              description: 'We deliver quality work on time, every time. Your deadlines are our priority.',
            },
            {
              title: 'Ongoing Support',
              description: 'Our relationship does not end at launch. We are here to support your growth.',
            },
            {
              title: 'Proven Results',
              description: 'Our websites are built to convert visitors into customers and drive growth.',
            },
          ].map((item, index) => (
            <Card key={index} className="border border-gray-200 dark:border-gray-800">
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {item.description}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      {/* CTA Section */}
      <Section className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Let's Work Together
          </h2>
          <p className="text-lg md:text-xl text-indigo-100 mb-10 leading-relaxed">
            Ready to take your online presence to the next level? We'd love to hear about your project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" variant="secondary">
                Get in Touch
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/services">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-indigo-600">
                View Our Services
              </Button>
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
}
