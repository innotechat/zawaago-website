import { Service, CaseStudy, TeamMember, BlogPost, Industry } from '@/types';

export const services: Service[] = [
  {
    id: 'strategic-planning',
    title: 'Strategic Planning',
    description: 'Develop comprehensive business strategies that align with your vision and drive sustainable growth.',
    icon: 'target',
    features: [
      'Market analysis & positioning',
      'Competitive intelligence',
      'Growth roadmapping',
      'Risk assessment',
      'Performance metrics'
    ],
    category: 'Strategy'
  },
  {
    id: 'operational-excellence',
    title: 'Operational Excellence',
    description: 'Optimize your business processes for maximum efficiency and productivity.',
    icon: 'cog',
    features: [
      'Process optimization',
      'Workflow automation',
      'Quality management',
      'Cost reduction',
      'Resource allocation'
    ],
    category: 'Operations'
  },
  {
    id: 'digital-transformation',
    title: 'Digital Transformation',
    description: 'Leverage cutting-edge technology to modernize your business operations.',
    icon: 'cpu',
    features: [
      'Technology roadmap',
      'Digital integration',
      'Cloud migration',
      'Data analytics',
      'AI implementation'
    ],
    category: 'Technology'
  },
  {
    id: 'organizational-development',
    title: 'Organizational Development',
    description: 'Build a high-performing culture that attracts and retains top talent.',
    icon: 'users',
    features: [
      'Leadership development',
      'Team building',
      'Change management',
      'Culture transformation',
      'Talent strategy'
    ],
    category: 'People'
  },
  {
    id: 'financial-advisory',
    title: 'Financial Advisory',
    description: 'Optimize your financial strategy for improved profitability and sustainability.',
    icon: 'trending-up',
    features: [
      'Financial modeling',
      'Investment strategy',
      'Cash flow optimization',
      'Risk management',
      'Mergers & acquisitions'
    ],
    category: 'Finance'
  },
  {
    id: 'market-expansion',
    title: 'Market Expansion',
    description: 'Identify and capture new market opportunities for business growth.',
    icon: 'globe',
    features: [
      'Market research',
      'Entry strategies',
      'Partnership development',
      'Geographic expansion',
      'Product diversification'
    ],
    category: 'Growth'
  }
];

export const caseStudies: CaseStudy[] = [
  {
    id: 'tech-startup-scaling',
    title: 'Scaling Tech Startup to Series B',
    client: 'InnovateTech Solutions',
    industry: 'Technology',
    challenge: 'Rapid growth strained operational capacity and unclear go-to-market strategy.',
    solution: 'Implemented scalable processes, refined product-market fit, and established leadership structure.',
    results: [
      'Achieved 300% revenue growth in 18 months',
      'Reduced customer acquisition cost by 40%',
      'Expanded team from 25 to 120 employees',
      'Secured $50M Series B funding'
    ],
    image: '/images/case-studies/tech-scaling.jpg',
    metrics: {
      revenue: '300%',
      efficiency: '40%',
      satisfaction: '95%'
    }
  },
  {
    id: 'manufacturing-transformation',
    title: 'Digital Manufacturing Transformation',
    client: 'Global Manufacturing Corp',
    industry: 'Manufacturing',
    challenge: 'Legacy systems and manual processes limited production efficiency.',
    solution: 'Deployed IoT sensors, automated workflows, and predictive maintenance systems.',
    results: [
      'Increased production output by 45%',
      'Reduced downtime by 60%',
      'Cut operational costs by 25%',
      'Improved product quality by 35%'
    ],
    image: '/images/case-studies/manufacturing.jpg',
    metrics: {
      revenue: '45%',
      efficiency: '60%',
      satisfaction: '88%'
    }
  },
  {
    id: 'retail-expansion',
    title: 'Retail Chain Digital Expansion',
    client: 'Premier Retail Group',
    industry: 'Retail',
    challenge: 'Declining foot traffic and outdated customer experience.',
    solution: 'Launched e-commerce platform, implemented omnichannel strategy, and modernized in-store experience.',
    results: [
      'Grew online sales by 250%',
      'Increased customer retention by 30%',
      'Expanded to 15 new markets',
      'Achieved 20% profit margin improvement'
    ],
    image: '/images/case-studies/retail.jpg',
    metrics: {
      revenue: '250%',
      efficiency: '30%',
      satisfaction: '92%'
    }
  }
];

export const teamMembers: TeamMember[] = [
  {
    id: 'john-smith',
    name: 'John Smith',
    role: 'CEO & Founder',
    bio: 'Former McKinsey consultant with 15+ years helping Fortune 500 companies transform their businesses.',
    image: '/images/team/john-smith.jpg',
    linkedin: 'https://linkedin.com/in/johnsmith',
    expertise: ['Strategic Planning', 'Digital Transformation', 'M&A']
  },
  {
    id: 'sarah-johnson',
    name: 'Sarah Johnson',
    role: 'Partner, Operations',
    bio: 'Operations expert specializing in process optimization and efficiency improvements.',
    image: '/images/team/sarah-johnson.jpg',
    linkedin: 'https://linkedin.com/in/sarahjohnson',
    expertise: ['Process Optimization', 'Quality Management', 'Lean Six Sigma']
  },
  {
    id: 'michael-chen',
    name: 'Michael Chen',
    role: 'Partner, Technology',
    bio: 'Tech visionary helping companies leverage AI and cloud computing for competitive advantage.',
    image: '/images/team/michael-chen.jpg',
    linkedin: 'https://linkedin.com/in/michaelchen',
    expertise: ['Digital Strategy', 'Cloud Computing', 'AI/ML']
  },
  {
    id: 'emily-davis',
    name: 'Emily Davis',
    role: 'Partner, People & Culture',
    bio: 'HR transformation expert focused on building high-performance cultures.',
    image: '/images/team/emily-davis.jpg',
    linkedin: 'https://linkedin.com/in/emilydavis',
    expertise: ['Leadership Development', 'Change Management', 'Talent Strategy']
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: 'digital-transformation-2025',
    title: 'Digital Transformation Trends for 2025',
    excerpt: 'Discover the key technologies and strategies that will drive business transformation in the coming year.',
    content: 'Full blog content here...',
    author: 'Michael Chen',
    date: '2025-01-15',
    category: 'Technology',
    image: '/images/blog/digital-transformation.jpg',
    readTime: '5 min'
  },
  {
    id: 'leadership-crisis',
    title: 'Leading Through Uncertainty: Crisis Management Guide',
    excerpt: 'Essential strategies for business leaders navigating turbulent times and building resilient organizations.',
    content: 'Full blog content here...',
    author: 'John Smith',
    date: '2025-01-10',
    category: 'Leadership',
    image: '/images/blog/crisis-management.jpg',
    readTime: '7 min'
  },
  {
    id: 'operational-efficiency',
    title: '5 Ways to Boost Operational Efficiency',
    excerpt: 'Practical approaches to streamline processes and maximize productivity in your organization.',
    content: 'Full blog content here...',
    author: 'Sarah Johnson',
    date: '2025-01-05',
    category: 'Operations',
    image: '/images/blog/operational-efficiency.jpg',
    readTime: '4 min'
  }
];

export const industries: Industry[] = [
  {
    id: 'technology',
    name: 'Technology',
    description: 'Helping tech companies scale, innovate, and compete in rapidly evolving markets.',
    services: ['Product Strategy', 'Go-to-Market', 'Scaling Operations', 'Digital Innovation'],
    image: '/images/industries/technology.jpg',
    caseStudies: ['tech-startup-scaling']
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    description: 'Transforming traditional manufacturing with Industry 4.0 and operational excellence.',
    services: ['Smart Factory', 'Supply Chain', 'Quality Systems', 'Automation'],
    image: '/images/industries/manufacturing.jpg',
    caseStudies: ['manufacturing-transformation']
  },
  {
    id: 'retail',
    name: 'Retail & E-commerce',
    description: 'Modernizing retail experiences and building omnichannel customer journeys.',
    services: ['Digital Commerce', 'Customer Experience', 'Supply Chain', 'Store Operations'],
    image: '/images/industries/retail.jpg',
    caseStudies: ['retail-expansion']
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    description: 'Improving patient outcomes through operational excellence and digital innovation.',
    services: ['Process Optimization', 'Digital Health', 'Care Delivery', 'Regulatory Compliance'],
    image: '/images/industries/healthcare.jpg',
    caseStudies: []
  },
  {
    id: 'financial-services',
    name: 'Financial Services',
    description: 'Modernizing banking and investment operations for the digital age.',
    services: ['Digital Banking', 'Risk Management', 'Compliance', 'Customer Experience'],
    image: '/images/industries/finance.jpg',
    caseStudies: []
  }
];

export const navItems = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Case Studies', href: '/case-studies' },
  { name: 'Industries', href: '/industries' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' }
];

export const footerLinks = {
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Our Team', href: '/about#team' },
    { name: 'Careers', href: '/careers' },
    { name: 'Press', href: '/press' }
  ],
  services: [
    { name: 'Strategic Planning', href: '/services#strategic-planning' },
    { name: 'Operational Excellence', href: '/services#operational-excellence' },
    { name: 'Digital Transformation', href: '/services#digital-transformation' },
    { name: 'Organizational Development', href: '/services#organizational-development' }
  ],
  resources: [
    { name: 'Case Studies', href: '/case-studies' },
    { name: 'Blog', href: '/blog' },
    { name: 'Whitepapers', href: '/resources/whitepapers' },
    { name: 'Webinars', href: '/resources/webinars' }
  ],
  legal: [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Cookie Policy', href: '/cookies' },
    { name: 'Sitemap', href: '/sitemap' }
  ]
};

export const socialLinks = [
  { name: 'LinkedIn', href: 'https://linkedin.com/company/zawaago', icon: 'linkedin' },
  { name: 'Twitter', href: 'https://twitter.com/zawaago', icon: 'twitter' },
  { name: 'Facebook', href: 'https://facebook.com/zawaago', icon: 'facebook' },
  { name: 'Instagram', href: 'https://instagram.com/zawaago', icon: 'instagram' }
];