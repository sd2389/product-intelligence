'use client';

import Link from 'next/link';
import { Layout } from '@/components/shared/Layout';
import { Container } from '@/components/shared/Container';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AnimatedButton } from '@/components/ui/AnimatedButton';
import { AnimatedBackground } from '@/components/ui/AnimatedBackground';
import { AnimatedCard } from '@/components/ui/AnimatedCard';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  MessageSquare, 
  Map, 
  TrendingUp, 
  Users, 
  Target,
  CheckCircle,
  ArrowRight,
  Star,
  Zap,
  Shield,
  Globe
} from 'lucide-react';

const features = [
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    description: 'Comprehensive insights into user behavior, feature adoption, and product performance with real-time metrics.',
    href: '/dashboard',
    color: 'bg-blue-100 text-blue-600'
  },
  {
    icon: MessageSquare,
    title: 'Customer Feedback',
    description: 'Collect, analyze, and prioritize customer feedback with sentiment analysis and RICE scoring.',
    href: '/feedback',
    color: 'bg-green-100 text-green-600'
  },
  {
    icon: Map,
    title: 'Product Roadmap',
    description: 'Plan, track, and manage your product development roadmap with timeline visualization.',
    href: '/roadmap',
    color: 'bg-purple-100 text-purple-600'
  }
];

const stats = [
  { label: 'Active Users', value: '1,250', change: '+12.5%' },
  { label: 'Feature Adoption', value: '68.5%', change: '+8.3%' },
  { label: 'Customer Satisfaction', value: '4.2/5', change: '+0.3' },
  { label: 'Response Time', value: '0.3s', change: '-60%' }
];

const benefits = [
  {
    icon: TrendingUp,
    title: 'Data-Driven Decisions',
    description: 'Make informed product decisions with comprehensive analytics and user insights.'
  },
  {
    icon: Users,
    title: 'Customer-Centric',
    description: 'Understand your customers better with feedback analysis and sentiment tracking.'
  },
  {
    icon: Target,
    title: 'Strategic Planning',
    description: 'Plan and execute your product roadmap with clear priorities and timelines.'
  },
  {
    icon: Zap,
    title: 'Real-Time Updates',
    description: 'Get instant insights with real-time data updates and automated reporting.'
  }
];

export default function HomePage() {
  return (
    <Layout>
      {/* Hero Section */}
      <AnimatedBackground variant="gradient" intensity="low">
        <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20 relative overflow-hidden">
          <Container>
            <div className="text-center max-w-4xl mx-auto relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Badge variant="secondary" className="mb-4">
                  <Star className="w-3 h-3 mr-1" />
                  Product Management Intelligence Platform
                </Badge>
              </motion.div>
              
              <motion.h1
                className="text-4xl md:text-6xl font-bold text-gray-900 mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
              >
                Build Better Products with
                <motion.span
                  className="text-blue-600"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                >
                  {' '}Data-Driven Insights
                </motion.span>
              </motion.h1>
              
              <motion.p
                className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                A comprehensive platform that combines analytics, customer feedback, and roadmap planning 
                to help you make informed product decisions and deliver exceptional user experiences.
              </motion.p>
              
              <motion.div
                className="flex flex-col sm:flex-row gap-4 justify-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                <AnimatedButton size="lg" delay={0.8} glow={true}>
                  <Link href="/dashboard" className="flex items-center">
                    <BarChart3 className="w-5 h-5 mr-2" />
                    View Dashboard
                  </Link>
                </AnimatedButton>
                <AnimatedButton size="lg" variant="outline" delay={0.9}>
                  <Link href="/feedback" className="flex items-center">
                    <MessageSquare className="w-5 h-5 mr-2" />
                    Explore Features
                  </Link>
                </AnimatedButton>
              </motion.div>
            </div>
          </Container>
        </section>
      </AnimatedBackground>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <Container>
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
                viewport={{ once: true }}
              >
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  <AnimatedCounter
                    value={parseFloat(stat.value.replace(/[^\d.]/g, ''))}
                    duration={2}
                    delay={index * 0.2}
                    suffix={stat.value.includes('%') ? '%' : stat.value.includes('/') ? '/5' : ''}
                    className="text-3xl font-bold"
                  />
                </div>
                <div className="text-sm text-gray-600 mb-1">
                  {stat.label}
                </div>
                <motion.div
                  className="text-sm text-green-600 font-medium"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.2 + 1, duration: 0.5 }}
                >
                  {stat.change}
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </section>

      {/* Features Section */}
      <AnimatedBackground variant="dots" intensity="low">
        <section className="py-20 bg-gray-50 relative">
          <Container>
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Everything You Need to Manage Your Product
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Three powerful modules working together to give you complete visibility 
                into your product's performance and user satisfaction.
              </p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <AnimatedCard
                  key={index}
                  delay={index * 0.2}
                  hover={true}
                  glow={true}
                  className="group"
                >
                  <CardHeader>
                    <motion.div
                      className={`w-12 h-12 rounded-lg ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                      whileHover={{ rotate: 5 }}
                    >
                      <feature.icon className="w-6 h-6" />
                    </motion.div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-6">{feature.description}</p>
                    <AnimatedButton asChild className="w-full" delay={index * 0.2 + 0.5}>
                      <Link href={feature.href} className="flex items-center justify-center">
                        Explore Module
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </AnimatedButton>
                  </CardContent>
                </AnimatedCard>
              ))}
            </div>
          </Container>
        </section>
      </AnimatedBackground>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Platform?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Built with modern technology and designed for scalability, 
              our platform helps you stay ahead of the competition.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Technology Stack */}
      <section className="py-20 bg-gray-50">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Built with Modern Technology
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Leveraging the latest technologies for performance, security, and scalability.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: 'Next.js 14', description: 'React Framework' },
              { name: 'TypeScript', description: 'Type Safety' },
              { name: 'Tailwind CSS', description: 'Styling' },
              { name: 'Vercel', description: 'Deployment' }
            ].map((tech, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-white rounded-lg shadow-md flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {tech.name}
                </h3>
                <p className="text-sm text-gray-600">
                  {tech.description}
          </p>
        </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Security & Performance */}
      <section className="py-20 bg-white">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Enterprise-Grade Security & Performance
              </h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Secure by Design</h3>
                    <p className="text-gray-600">Built with security best practices and data protection in mind.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Lightning Fast</h3>
                    <p className="text-gray-600">Optimized for performance with sub-second response times.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Scalable Architecture</h3>
                    <p className="text-gray-600">Designed to grow with your business and handle increased load.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-6 bg-blue-50 rounded-lg">
                <Shield className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">99.9%</div>
                <div className="text-sm text-gray-600">Uptime</div>
              </div>
              <div className="text-center p-6 bg-green-50 rounded-lg">
                <Zap className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">0.3s</div>
                <div className="text-sm text-gray-600">Response Time</div>
              </div>
              <div className="text-center p-6 bg-purple-50 rounded-lg">
                <Globe className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">Global</div>
                <div className="text-sm text-gray-600">CDN</div>
              </div>
              <div className="text-center p-6 bg-orange-50 rounded-lg">
                <Target className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">95+</div>
                <div className="text-sm text-gray-600">Lighthouse Score</div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <Container>
          <div className="text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Transform Your Product Management?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Start making data-driven decisions today with our comprehensive 
              product intelligence platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/dashboard">
                  <BarChart3 className="w-5 h-5 mr-2" />
                  Get Started
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-blue-600" asChild>
                <Link href="/feedback">
                  <MessageSquare className="w-5 h-5 mr-2" />
                  Learn More
                </Link>
              </Button>
        </div>
    </div>
        </Container>
      </section>
    </Layout>
  );
}