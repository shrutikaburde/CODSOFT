import { Service, Feature, Product, Testimonial, PricingPlan, Stat } from './types';

export const servicesData: Service[] = [
  {
    id: 'ai-solutions',
    title: 'AI Solutions',
    description: 'Deploy advanced generative AI models and custom LLMs trained on your proprietary business operations to automate customer support, search, and work systems.',
    iconName: 'BrainCircuit',
    gradient: 'from-cyan-400 to-blue-500',
  },
  {
    id: 'web-dev',
    title: 'Web Development',
    description: 'High-performance, ultra-responsive web applications custom-built with React, Next.js, and solid cloud architectures, optimized for SEO, speed, and design precision.',
    iconName: 'Code',
    gradient: 'from-blue-500 to-indigo-500',
  },
  {
    id: 'mobile-dev',
    title: 'Mobile App Development',
    description: 'Native iOS and Android applications utilizing Cross-Platform Flutter or React Native frameworks to achieve unified design, smooth animations, and high performance.',
    iconName: 'Smartphone',
    gradient: 'from-indigo-500 to-purple-500',
  },
  {
    id: 'cloud-computing',
    title: 'Cloud Computing',
    description: 'Secure enterprise scale-to-zero serverless solutions, distributed database clusters, and secure DevOps pipeline automation on Google Cloud and AWS platforms.',
    iconName: 'CloudLightning',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    description: 'Clean modern interface blueprints, design systems, and responsive interactive wireframe prototypes shaped through user research and minimalist Swiss-modern aesthetics.',
    iconName: 'Layers',
    gradient: 'from-pink-500 to-cyan-500',
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    description: 'Enterprise data pipelines, analytical reports, real-time telemetry dashboards, and ML-assisted trend projections to turn system logs into commercial revenue.',
    iconName: 'BarChart3',
    gradient: 'from-cyan-500 to-emerald-400',
  },
];

export const featuresData: Feature[] = [
  {
    id: 'expert-team',
    title: 'Expert Team',
    description: 'Our senior developers, machine learning scientists, and cloud architects possess over a decade of combined commercial software experience.',
    iconName: 'Users',
  },
  {
    id: 'secure-infra',
    title: 'Secure Infrastructure',
    description: 'Comprehensive ISO-certified systems, SOC-2 compliance audits, industry-standard end-to-end encryption, and robust firewalls guard every layer.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'fast-delivery',
    title: 'Fast Delivery',
    description: 'Our highly organized agile sprint loops, continuous integration rigs, and pre-packaged blocks ensure rapid software releases without compromising quality.',
    iconName: 'Zap',
  },
  {
    id: 'support-24-7',
    title: '24/7 Support',
    description: 'Round-the-clock proactive uptime telemetry monitoring, direct premium Slack developer bridges, and responsive digital troubleshooting systems.',
    iconName: 'Headphones',
  },
];

export const productsData: Product[] = [
  {
    id: 'nova-ai-assistant',
    name: 'Nova AI Assistant',
    tag: 'INTELLIGENT AGENT',
    description: 'State-of-the-art enterprise conversational workspace engine that securely connects to internal knowledge base structures to extract clean insights, generate copy, and perform multi-step digital work routines.',
    features: ['Generative Semantic Enterprise Search', 'Internal API tool execution hooks', 'Highly customizable workspace profiles', 'Rigorous system access privilege security'],
    imageUrl: '/src/assets/images/nova_ai_assistant_1782119903444.jpg',
  },
  {
    id: 'nova-cloud-platform',
    name: 'Nova Cloud Platform',
    tag: 'SERVERLESS INFRASTRUCTURE',
    description: 'Serverless deployment environment built over distributed global nodes, letting you launch full-stack applications with scale-to-zero configurations, high-frequency caching layers, and instant domain routing.',
    features: ['Zero-overhead, self-healing architecture', 'Automated edge caching and CDN distribution', 'Secure SSL credential provisioning', 'Proactive environment monitoring'],
    imageUrl: '/src/assets/images/nova_cloud_platform_1782119920439.jpg',
  },
  {
    id: 'nova-analytics',
    name: 'Nova Analytics',
    tag: 'BUSINESS INTELLIGENCE',
    description: 'Real-time telemetry and commercial log analytics center compiling hundreds of events per second into elegant, actionable trend models, graphs, and performance scorecards.',
    features: ['Real-time streaming telemetry pipelines', 'Customizable reports and threshold alerts', 'ML-assisted anomaly detection engines', 'Flexible SQL or standard visual interfaces'],
    imageUrl: '/src/assets/images/nova_analytics_1782119937479.jpg',
  },
  {
    id: 'nova-workspace',
    name: 'Nova Workspace',
    tag: 'WORKSPACE INTERFACE',
    description: 'Unified collaborative control deck enabling cross-functional design, agile planning, document sharing, and live kanban sprint management, keeping isolated teams tightly aligned.',
    features: ['Live cooperative cursor sharing and chatting', 'Fluid agile board and backlog configurations', 'Interactive file folder storage trees', 'Granular personal permission keys'],
    imageUrl: '/src/assets/images/nova_workspace_1782119953419.jpg',
  },
];

export const statsData: Stat[] = [
  {
    id: 'clients',
    value: 10000,
    suffix: '+',
    label: 'Clients Globally',
  },
  {
    id: 'projects',
    value: 500,
    suffix: '+',
    label: 'Projects Completed',
  },
  {
    id: 'uptime',
    value: 99.9,
    suffix: '%',
    label: 'Guaranteed Uptime',
  },
  {
    id: 'countries',
    value: 50,
    suffix: '+',
    label: 'Countries Served',
  },
];

export const testimonialsData: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Sarah Jenkins',
    role: 'VP of Technology',
    company: 'TechCorp Solutions',
    rating: 5,
    feedback: 'TechNova completely transformed our legacy cloud infrastructure. Their team migrated our server fleet with zero seconds of system downtime, cutting our monthly infrastructure overhead by over 45%. Their AI integration is sheer genius.',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120&h=120',
  },
  {
    id: 'test-2',
    name: 'David Chen',
    role: 'Chief Technology Officer',
    company: 'CloudStream',
    rating: 5,
    feedback: 'We contracted TechNova to build our mobile platform application from scratch. The UI/UX blueprints they drew up were stunning, and the React Native application runs incredibly smooth. I highly recommend their elite dev team!',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120&h=120',
  },
  {
    id: 'test-3',
    name: 'Elena Rostova',
    role: 'Director of Platform Engineering',
    company: 'Apex Design Group',
    rating: 5,
    feedback: 'Nova Analytics has given our leadership team real-time visibility into customer onboarding patterns. The custom dashboards are exceptionally fast, beautiful, and intuitive. TechNova is the absolute gold standard.',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120&h=120',
  },
];

export const pricingPlansData: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: '₹499',
    period: 'month',
    description: 'Perfect for early-stage startup ventures or growing individual developers seeking foundational cloud capabilities.',
    features: [
      'Access to standard Nova AI Assistant core',
      'Deploy 5 serverless applications',
      'Up to 100,000 requests/month',
      'Shared cloud networking tier',
      'Community web support channels',
      'Standard telemetry panel logs',
    ],
    isPopular: false,
    ctaText: 'Get Started with Starter',
    gradient: 'from-slate-800 to-slate-900 border-slate-700/50',
  },
  {
    id: 'professional',
    name: 'Professional',
    price: '₹1,499',
    period: 'month',
    description: 'The standard plan tailored for growing mid-market enterprises looking to scale systems with secure, advanced AI.',
    features: [
      'Access to full-spectrum enterprise Nova AI Assistant',
      'Unlimited serverless application deployments',
      'Up to 5,000,000 requests/month included',
      'Dedicated global VPC cloud network route',
      'Priority 24/7 direct developer Slack support',
      'Advanced machine learning anomaly trackers',
      'Granular user access credentials and keys',
    ],
    isPopular: true,
    ctaText: 'Unlock Premium Scale',
    gradient: 'from-slate-900 via-indigo-950/40 to-slate-900 border-indigo-500/40 shadow-[0_0_30px_-5px_rgba(99,102,241,0.2)]',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 'Custom',
    period: 'tailored',
    description: 'Fully customized, high-security arrangements for massive multinational companies demanding ultimate reliability.',
    features: [
      'Private cloud hosting configuration models',
      'Unlimited streaming requests & pipeline events',
      'Dedicated 99.99% multi-region routing SLAs',
      'Personal Technical Account Manager assigned',
      'Fully custom machine learning model fine-tuning',
      'On-premise deployment capabilities available',
      'Custom single sign-on (SSO) & compliance keys',
    ],
    isPopular: false,
    ctaText: 'Contact Enterprise Sales',
    gradient: 'from-slate-800 to-slate-900 border-slate-700/50',
  },
];
