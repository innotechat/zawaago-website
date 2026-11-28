import { Service, CaseStudy, TeamMember, BlogPost, Industry } from '@/types';

export const services: Service[] = [
  {
    id: 'strategic-planning',
    code: '01',
    title: 'Strategic Planning',
    description:
      'Architect multi-year corporate strategies, capital allocation frameworks, and defensible market positioning for sustainable enterprise growth.',
    icon: 'target',
    features: [
      'Market analysis & competitive positioning',
      'Unit economics & pricing architecture',
      'Multi-horizon growth roadmapping',
      'Enterprise risk assessment',
      'Board-level KPI governance',
    ],
    category: 'Strategy',
    outcome: '+34% median 3-year EBITDA expansion',
  },
  {
    id: 'operational-excellence',
    code: '02',
    title: 'Operational Excellence',
    description:
      'Redesign core workflows, supply chains, and delivery cadence to eliminate bottlenecks and raise throughput without adding headcount.',
    icon: 'cog',
    features: [
      'End-to-end process optimization',
      'Workflow & ERP automation',
      'Lean Six Sigma quality systems',
      'Procurement & cost reduction',
      'Capacity & resource allocation',
    ],
    category: 'Operations',
    outcome: '40% average cycle-time reduction',
  },
  {
    id: 'digital-transformation',
    code: '03',
    title: 'Digital Transformation',
    description:
      'Modernize legacy infrastructure, unify enterprise data pipelines, and deploy practical AI workflows that ship measurable ROI.',
    icon: 'cpu',
    features: [
      'Enterprise technology roadmap',
      'Core cloud & API modernization',
      'Unified data warehouse architecture',
      'Applied AI & decision automation',
      'Security & governance readiness',
    ],
    category: 'Technology',
    outcome: '2.8x faster release & reporting velocity',
  },
  {
    id: 'organizational-development',
    code: '04',
    title: 'Organizational Development',
    description:
      'Align executive structure, incentive systems, and leadership capability so teams execute complex mandates with clarity.',
    icon: 'users',
    features: [
      'Executive leadership development',
      'Operating model & org design',
      'Structured change management',
      'Performance & incentive design',
      'Succession & talent architecture',
    ],
    category: 'People',
    outcome: '92% post-reorg leadership retention',
  },
  {
    id: 'financial-advisory',
    code: '05',
    title: 'Financial Advisory',
    description:
      'Strengthen balance-sheet resilience through driver-based financial modeling, working-capital discipline, and M&A integration.',
    icon: 'trending-up',
    features: [
      'Driver-based financial modeling',
      'Capital structure & allocation',
      'Working capital & cash flow optimization',
      'Commercial due diligence',
      'Post-merger integration playbooks',
    ],
    category: 'Finance',
    outcome: '$50M+ client capital efficiency gains',
  },
  {
    id: 'market-expansion',
    code: '06',
    title: 'Market Expansion',
    description:
      'Validate new geographies, enterprise segments, and channel partnerships using structured demand testing before committing capital.',
    icon: 'globe',
    features: [
      'Primary market sizing & demand proof',
      'Localized go-to-market sequencing',
      'Strategic channel & joint ventures',
      'Cross-border regulatory readiness',
      'New product line commercialization',
    ],
    category: 'Growth',
    outcome: '3.1x faster new-market break-even',
  },
];

export const caseStudies: CaseStudy[] = [
  {
    id: 'tech-startup-scaling',
    title: 'Scaling Enterprise SaaS Operations Through Series B',
    client: 'InnovateTech Solutions',
    industry: 'Technology',
    timeframe: '18 Months',
    challenge:
      'Rapid customer acquisition strained onboarding capacity, blurred go-to-market segmentation, and drove rising customer acquisition payback.',
    solution:
      'Rebuilt enterprise revenue operations, standardized implementation playbooks, and instituted weekly cohort unit-economics reviews.',
    results: [
      '300% annual recurring revenue growth over 18 months',
      'Reduced customer acquisition cost by 40%',
      'Scaled engineering and delivery teams from 25 to 120 specialists',
      'Closed $50M Series B institutional round ahead of schedule',
    ],
    image: '/images/editorial/case-tech-scaling.jpg',
    metrics: {
      revenue: '+300%',
      efficiency: '-40% CAC',
      satisfaction: '95% NRR',
    },
    testimonial: {
      quote:
        'Zawaago replaced ad-hoc heroics with an operating cadence that held together as we quadrupled headcount.',
      author: 'Arjun Mehta',
      role: 'Chief Operating Officer, InnovateTech Solutions',
    },
  },
  {
    id: 'manufacturing-transformation',
    title: 'Industry 4.0 Automation Across Multi-Plant Operations',
    client: 'Global Manufacturing Corp',
    industry: 'Manufacturing',
    timeframe: '12 Months',
    challenge:
      'Disconnected legacy MES tooling and reactive maintenance schedules caused unplanned line stoppages and high scrap rates.',
    solution:
      'Deployed sensor-driven predictive maintenance, unified plant telemetry dashboards, and restructured shift handoff protocols.',
    results: [
      'Increased net production throughput by 45%',
      'Reduced unplanned equipment downtime by 60%',
      'Lowered unit conversion costs by 25%',
      'Improved first-pass yield quality by 35%',
    ],
    image: '/images/editorial/case-industrial-automation.jpg',
    metrics: {
      revenue: '+45% Output',
      efficiency: '-60% Downtime',
      satisfaction: '88% OEE',
    },
    testimonial: {
      quote:
        'Every sensor investment was tied directly to a shift-level financial target. Downtime dropped within the first quarter.',
      author: 'Vikram Deshmukh',
      role: 'VP of Manufacturing, Global Manufacturing Corp',
    },
  },
  {
    id: 'retail-expansion',
    title: 'Omnichannel Architecture for Flagship & Digital Retail',
    client: 'Premier Retail Group',
    industry: 'Retail',
    timeframe: '14 Months',
    challenge:
      'Fragmented inventory visibility between 40+ physical flagships and regional e-commerce warehouses eroded repeat purchase rates.',
    solution:
      'Unified real-time inventory orchestration, redesigned flagship clienteling workflows, and launched ship-from-store fulfillment.',
    results: [
      'Expanded digital commerce revenue by 250%',
      'Increased 12-month customer retention by 30%',
      'Opened 15 profitable omnichannel regional hubs',
      'Delivered 20% gross margin improvement',
    ],
    image: '/images/editorial/case-retail-omnichannel.jpg',
    metrics: {
      revenue: '+250% Online',
      efficiency: '+30% Retention',
      satisfaction: '92% CSAT',
    },
    testimonial: {
      quote:
        'Stores stopped competing with our digital channel and became our fastest fulfillment engine.',
      author: 'Priya Nair',
      role: 'Managing Director, Premier Retail Group',
    },
  },
  {
    id: 'healthcare-care-network',
    title: 'Clinical Throughput & Digital Intake Redesign',
    client: 'Meridian Health Network',
    industry: 'Healthcare',
    timeframe: '10 Months',
    challenge:
      'Manual patient intake and fragmented diagnostic scheduling created 19-day referral backlogs across 12 outpatient clinics.',
    solution:
      'Standardized digital pre-visit triage, rebalanced specialist scheduling blocks, and automated payer verification.',
    results: [
      'Cut referral-to-appointment lead time by 52%',
      'Recovered 18% additional clinical room utilization',
      'Reduced administrative claim denials by 34%',
      'Raised patient satisfaction scores to 94%',
    ],
    image: '/images/editorial/editorial-digital-atrium.jpg',
    metrics: {
      revenue: '+18% Capacity',
      efficiency: '-52% Wait Time',
      satisfaction: '94% Patient',
    },
    testimonial: {
      quote:
        'Our clinicians gained back nearly an hour per shift without adding administrative staff.',
      author: 'Dr. Kavita Rao',
      role: 'Chief Medical Officer, Meridian Health Network',
    },
  },
  {
    id: 'fintech-core-modernization',
    title: 'Core Ledger Modernization & Risk Governance',
    client: 'Axis Capital Services',
    industry: 'Financial Services',
    timeframe: '16 Months',
    challenge:
      'Batch overnight settlement cycles and manual compliance reconciliations delayed institutional client onboarding.',
    solution:
      'Architected event-driven treasury workflows, automated KYC risk scoring, and established real-time liquidity reporting.',
    results: [
      'Reduced institutional onboarding from 11 days to 36 hours',
      'Eliminated 75% of manual reconciliation exceptions',
      'Expanded commercial lending volume by 64%',
      'Passed multi-jurisdiction audit with zero findings',
    ],
    image: '/images/editorial/about-leadership-studio.jpg',
    metrics: {
      revenue: '+64% Volume',
      efficiency: '-75% Manual Ops',
      satisfaction: '96% SLA',
    },
    testimonial: {
      quote:
        'Compliance shifted from an operational bottleneck to a genuine commercial speed advantage.',
      author: 'Rohan Kulkarni',
      role: 'Head of Treasury Operations, Axis Capital Services',
    },
  },
];

export const teamMembers: TeamMember[] = [
  {
    id: 'john-smith',
    name: 'John Smith',
    role: 'Managing Partner & Founder',
    office: 'Mumbai & London',
    bio: 'Former McKinsey engagement manager with 15+ years advising boards on corporate turnarounds, M&A integration, and capital allocation.',
    image: '/images/editorial/about-leadership-studio.jpg',
    linkedin: 'https://linkedin.com/in/johnsmith',
    expertise: ['Corporate Strategy', 'M&A Integration', 'Board Advisory'],
  },
  {
    id: 'sarah-johnson',
    name: 'Sarah Johnson',
    role: 'Partner, Operations Practice',
    office: 'Bangalore',
    bio: 'Industrial and supply-chain specialist leading multi-plant Lean Six Sigma deployments and automated logistics transformations.',
    image: '/images/editorial/case-industrial-automation.jpg',
    linkedin: 'https://linkedin.com/in/sarahjohnson',
    expertise: ['Process Architecture', 'Supply Chain', 'Lean Six Sigma'],
  },
  {
    id: 'michael-chen',
    name: 'Michael Chen',
    role: 'Partner, Technology & AI',
    office: 'Delhi NCR',
    bio: 'Enterprise systems architect guiding cloud migrations, data governance, and production AI workflows for regulated industries.',
    image: '/images/editorial/case-tech-scaling.jpg',
    linkedin: 'https://linkedin.com/in/michaelchen',
    expertise: ['Platform Modernization', 'Cloud Architecture', 'Applied AI'],
  },
  {
    id: 'emily-davis',
    name: 'Emily Davis',
    role: 'Partner, People & Operating Models',
    office: 'Hyderabad',
    bio: 'Organizational design advisor specializing in executive alignment, post-merger culture integration, and incentive structures.',
    image: '/images/editorial/editorial-digital-atrium.jpg',
    linkedin: 'https://linkedin.com/in/emilydavis',
    expertise: ['Operating Models', 'Change Execution', 'Executive Alignment'],
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: 'digital-transformation-2025',
    title: 'Enterprise Architecture After the AI Pilot Phase: 2025 Priorities',
    excerpt:
      'Why leading operators are consolidating fragmented point tools into governed data pipelines tied directly to P&L accountability.',
    content: [
      'Across the last 24 months, most mid-market and enterprise organizations funded dozens of isolated automation pilots. While prototypes demonstrated promise in controlled sandboxes, fewer than one in five generated measurable margin expansion on the income statement.',
      'The constraint is rarely model capability—it is underlying operational plumbing. Without unified customer, inventory, and financial data schemas, automated workflows amplify existing reconciliation errors rather than eliminating them.',
      'In 2025, high-performing leadership teams are shifting capital toward three foundational disciplines: canonical data governance, human-in-the-loop exception handling, and strict 90-day unit-economics gates before any system scales company-wide.',
    ],
    author: 'Michael Chen',
    authorRole: 'Partner, Technology & AI',
    date: '2025-01-15',
    category: 'Technology',
    image: '/images/editorial/case-tech-scaling.jpg',
    readTime: '5 min read',
    keyTakeaways: [
      'Tie every technology deployment to one owner and one P&L line item.',
      'Standardize master data definitions prior to workflow automation.',
      'Replace open-ended innovation labs with 90-day production gates.',
    ],
  },
  {
    id: 'leadership-crisis',
    title: 'Capital Discipline & Operating Cadence in Volatile Markets',
    excerpt:
      'How executive teams preserve strategic optionality, protect cash conversion cycles, and make decisive portfolio trade-offs.',
    content: [
      'When macro demand fluctuates or credit tightens, average organizations freeze hiring uniformly across every division. That blunt approach starves high-margin growth engines while leaving structural inefficiencies intact.',
      'Resilient operators run zero-based resource reviews every quarter. By separating core revenue-protecting initiatives from speculative overhead, leadership teams create headroom to invest counter-cyclically while competitors pull back.',
      'Clear decision rights matter most under pressure. Weekly 45-minute operating reviews focused on leading indicators—pipeline velocity, working capital days, and delivery cycle time—allow executives to course-correct months before quarterly financials close.',
    ],
    author: 'John Smith',
    authorRole: 'Managing Partner & Founder',
    date: '2025-01-10',
    category: 'Leadership',
    image: '/images/editorial/hero-boardroom.jpg',
    readTime: '7 min read',
    keyTakeaways: [
      'Protect capital allocation for highest-margin core segments rather than uniform cuts.',
      'Institute weekly leading-indicator reviews across finance and delivery.',
      'Document explicit decision rights to eliminate cross-functional escalation lag.',
    ],
  },
  {
    id: 'operational-efficiency',
    title: 'Five Bottlenecks Quietly Eroding Mid-Market Margin',
    excerpt:
      'A field audit of recurring handoff delays, manual reconciliations, and pricing leakage across scaling B2B organizations.',
    content: [
      'As companies scale from $15M to $150M in revenue, operational drag rarely appears as a single catastrophic failure. Instead, margin leaks steadily through unpriced custom scopes, duplicated status reporting, and fragmented procurement.',
      'Our diagnostic engagements consistently uncover five high-leverage fixes: standardizing commercial discounting guardrails, automating sales-to-delivery handoffs, consolidating vendor tiers, eliminating manual spreadsheet staging, and measuring capacity at the team level.',
      'Addressing even two of these friction points typically recovers 4 to 7 percentage points of operating margin within two quarters—funding future growth internally without external dilution.',
    ],
    author: 'Sarah Johnson',
    authorRole: 'Partner, Operations Practice',
    date: '2025-01-05',
    category: 'Operations',
    image: '/images/editorial/case-industrial-automation.jpg',
    readTime: '4 min read',
    keyTakeaways: [
      'Audit commercial discounting exceptions monthly to halt silent margin erosion.',
      'Eliminate manual spreadsheet re-entry between CRM and ERP billing.',
      'Track utilization by delivery stage to pinpoint hidden approval queues.',
    ],
  },
  {
    id: 'omnichannel-unit-economics',
    title: 'Designing Omnichannel Fulfillment That Expands Gross Margin',
    excerpt:
      'Lessons from turning regional retail stores into rapid micro-fulfillment hubs without compromising in-store clienteling.',
    content: [
      'Many retail operators treat e-commerce and physical locations as competing P&Ls. The result is duplicate safety stock, split markdown cycles, and expensive last-mile shipping from distant central warehouses.',
      'When inventory visibility is unified in real time, flagship stores become high-velocity micro-fulfillment nodes. Orders route automatically to the lowest-cost node with healthy stock depth, cutting transit time and markdown exposure simultaneously.',
    ],
    author: 'Emily Davis',
    authorRole: 'Partner, People & Operating Models',
    date: '2024-12-20',
    category: 'Growth',
    image: '/images/editorial/case-retail-omnichannel.jpg',
    readTime: '6 min read',
    keyTakeaways: [
      'Credit store managers for omnichannel-fulfilled revenue to align incentives.',
      'Set minimum safety-stock thresholds before routing ship-from-store orders.',
      'Use click-and-collect pickups to lift incremental in-store attachment.',
    ],
  },
];

export const industries: Industry[] = [
  {
    id: 'technology',
    name: 'Technology',
    description:
      'Guiding SaaS platforms and enterprise software leaders from product-market fit to disciplined global scale.',
    services: ['Product Strategy', 'Go-to-Market', 'Revenue Operations', 'Cloud Architecture'],
    image: '/images/editorial/case-tech-scaling.jpg',
    caseStudies: ['tech-startup-scaling'],
    benchmark: '+300% median 18-mo ARR growth',
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    description:
      'Modernizing multi-plant production networks with predictive maintenance, supply-chain visibility, and Lean systems.',
    services: ['Smart Factory', 'Supply Chain', 'Quality Systems', 'Plant Automation'],
    image: '/images/editorial/case-industrial-automation.jpg',
    caseStudies: ['manufacturing-transformation'],
    benchmark: '-60% unplanned line downtime',
  },
  {
    id: 'retail',
    name: 'Retail & E-commerce',
    description:
      'Connecting flagship physical spaces with high-margin digital commerce and unified inventory orchestration.',
    services: ['Digital Commerce', 'Clienteling Experience', 'Inventory Systems', 'Store Operations'],
    image: '/images/editorial/case-retail-omnichannel.jpg',
    caseStudies: ['retail-expansion'],
    benchmark: '+250% omnichannel digital growth',
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    description:
      'Improving patient access and clinical throughput through streamlined digital intake and operational governance.',
    services: ['Clinical Throughput', 'Digital Intake', 'Capacity Planning', 'Compliance Systems'],
    image: '/images/editorial/editorial-digital-atrium.jpg',
    caseStudies: ['healthcare-care-network'],
    benchmark: '-52% patient referral wait time',
  },
  {
    id: 'financial-services',
    name: 'Financial Services',
    description:
      'Re-architecting institutional onboarding, treasury workflows, and automated risk controls for regulated growth.',
    services: ['Core Modernization', 'Risk Management', 'Audit Readiness', 'Client Onboarding'],
    image: '/images/editorial/about-leadership-studio.jpg',
    caseStudies: ['fintech-core-modernization'],
    benchmark: '36-hour institutional onboarding',
  },
];

export const navItems = [
  { name: 'Services', href: '/services' },
  { name: 'Case Studies', href: '/case-studies' },
  { name: 'Industries', href: '/industries' },
  { name: 'About', href: '/about' },
  { name: 'Insights', href: '/blog' },
];

export const footerLinks = {
  company: [
    { name: 'About Firm', href: '/about' },
    { name: 'Leadership Team', href: '/about#team' },
    { name: 'Contact Offices', href: '/contact' },
  ],
  services: [
    { name: 'Strategic Planning', href: '/services#strategic-planning' },
    { name: 'Operational Excellence', href: '/services#operational-excellence' },
    { name: 'Digital Transformation', href: '/services#digital-transformation' },
    { name: 'Financial Advisory', href: '/services#financial-advisory' },
  ],
  resources: [
    { name: 'Case Studies', href: '/case-studies' },
    { name: 'Industry Benchmarks', href: '/industries' },
    { name: 'Executive Insights', href: '/blog' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Cookie Policy', href: '/cookies' },
  ],
};

export const socialLinks = [
  { name: 'LinkedIn', href: 'https://linkedin.com/company/zawaago', icon: 'linkedin' },
  { name: 'Twitter', href: 'https://twitter.com/zawaago', icon: 'twitter' },
];