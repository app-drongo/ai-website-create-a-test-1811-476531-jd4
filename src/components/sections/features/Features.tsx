'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Zap,
  Shield,
  Smartphone,
  Globe,
  BarChart3,
  Palette,
  Code2,
  Headphones,
  Lock,
} from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Zap,
      title: 'AI-Powered Automation',
      description:
        'Leverage machine learning algorithms to automate complex workflows and boost productivity by 300%.',
      badge: 'AI/ML',
    },
    {
      icon: Shield,
      title: 'Zero-Trust Security',
      description:
        'Military-grade encryption with SOC2 compliance and advanced threat detection for enterprise peace of mind.',
      badge: 'Security',
    },
    {
      icon: Smartphone,
      title: 'Cross-Platform SDK',
      description:
        'Native performance across iOS, Android, and web with a single codebase and unified API.',
      badge: 'Development',
    },
    {
      icon: Globe,
      title: 'Edge Computing Network',
      description:
        'Deploy to 200+ global edge locations with sub-10ms latency and 99.99% uptime guarantee.',
      badge: 'Infrastructure',
    },
    {
      icon: BarChart3,
      title: 'Real-Time Intelligence',
      description:
        'Advanced analytics dashboard with predictive insights and customizable KPI tracking.',
      badge: 'Analytics',
    },
    {
      icon: Palette,
      title: 'White-Label Solutions',
      description:
        'Fully customizable interface with your branding, themes, and domain configuration.',
      badge: 'Customization',
    },
    {
      icon: Code2,
      title: 'GraphQL API Gateway',
      description:
        'Modern API architecture with comprehensive documentation, webhooks, and rate limiting.',
      badge: 'API',
    },
    {
      icon: Headphones,
      title: 'Expert Engineering Support',
      description:
        'Direct access to our engineering team with guaranteed 2-hour response time for critical issues.',
      badge: 'Support',
    },
    {
      icon: Lock,
      title: 'GDPR-Compliant Data Handling',
      description:
        'Complete data sovereignty with regional storage options and automated compliance reporting.',
      badge: 'Compliance',
    },
  ];

  const handleStartTrial = () => {
    console.log('Starting free trial for TestWebsite platform');
    // Navigate to trial signup
  };

  const handleViewFeatures = () => {
    console.log('Viewing detailed feature documentation');
    // Navigate to feature details
  };

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Platform Capabilities
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Enterprise-Grade Technology
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Built for Scale
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            TestWebsite delivers cutting-edge infrastructure and developer tools trusted by Fortune
            500 companies and fast-growing startups worldwide.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <CardHeader className="relative">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="relative">
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300" />
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Ready to accelerate your development workflow?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleStartTrial}
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              Deploy in Minutes
            </button>
            <button
              onClick={handleViewFeatures}
              className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-accent transition-colors"
            >
              Explore Documentation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
