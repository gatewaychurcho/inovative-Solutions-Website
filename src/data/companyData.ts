import { 
  ServiceItem, 
  PricingPackage, 
  PortfolioItem, 
  TestimonialItem, 
  PillarItem, 
  CompanyContact,
  ClientItem
} from '../types';

export const WHATSAPP_NUMBER = "263713475131";
export const WHATSAPP_SECONDARY = "263771445642";

/**
 * Ensures any phone number is formatted into a valid WhatsApp international URL (263 country code for Zimbabwe)
 */
export const formatWhatsAppUrl = (message?: string, phone: string = WHATSAPP_NUMBER): string => {
  let clean = phone.replace(/[^0-9]/g, '');
  if (clean.startsWith('0')) {
    clean = '263' + clean.slice(1);
  } else if (!clean.startsWith('263')) {
    clean = '263' + clean;
  }
  const textParam = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${clean}${textParam}`;
};

export const SOCIAL_LINKS = {
  github: "https://github.com/mrjuice01",
  instagram: "https://instagram.com/mr_juice7",
  whatsapp: "https://wa.me/263713475131",
  whatsappNumber: "0713 475 131",
  phoneCall: "+263713475131",
  phoneSecondary: "+263771445642",
  email: "mrjuice017@gmail.com",
  ecocashNumber: "0788 891 194",
  ecocashRaw: "0788891194"
};

export const ECOCASH_NUMBER = "0788 891 194";
export const ECOCASH_RAW = "0788891194";

export const COMPANY_INFO: CompanyContact = {
  name: "Innovative Solutions",
  legalName: "Innovative Solutions Web Marketing Company",
  tagline: "Your Go-To Business Partner For Growth In The Digital Space!",
  headline: "Grow With Us",
  motto: "Innovate • Solve • Grow",
  missionStatement: "We help businesses build a strong digital presence, attract more customers, and achieve sustainable growth through modern web engineering, bespoke software, and POS retail automation. Available online anytime, anywhere worldwide.",
  phones: [
    { number: "0713 475 131", label: "Official WhatsApp & Sales", primary: true },
    { number: "0771 445 642", label: "Technical & On-site Support", primary: false }
  ],
  email: "mrjuice017@gmail.com",
  address: {
    shop: "Shop 3",
    building: "Badhella Arcade Mall",
    landmark: "Besides Easy Go Driving School",
    city: "Mutare",
    country: "Zimbabwe"
  },
  operatingHours: {
    weekdays: "Monday - Friday: 8:00 AM - 5:00 PM (Online Worldwide 24/7)",
    saturday: "Saturday: 8:30 AM - 2:00 PM (Online Worldwide 24/7)",
    sunday: "Sunday: On-Call (Online Worldwide 24/7)"
  },
  stats: [
    { label: "Global & Regional Web Deployments", value: "320+" },
    { label: "Client Retention Rate", value: "98%" },
    { label: "Active Enterprises & Businesses Served", value: "180+" },
    { label: "Average Client ROI Growth", value: "3.8x" }
  ]
};

export const PILLARS: PillarItem[] = [
  {
    id: "innovative-solutions",
    title: "Innovative Solutions",
    desc: "Forward-thinking digital architectures, fast web frameworks, and modern Point-of-Sale workflows engineered for real business traction.",
    icon: "Rocket"
  },
  {
    id: "measurable-results",
    title: "Measurable Results",
    desc: "Every website, POS setup, and marketing campaign is backed by tangible ROI, sales conversion tracking, and analytics transparency.",
    icon: "TrendingUp"
  },
  {
    id: "dedicated-support",
    title: "Dedicated Support",
    desc: "Walk-in office at Badhella Arcade Mall plus rapid WhatsApp & direct line support. We stand by our clients long after launch.",
    icon: "Users"
  },
  {
    id: "reliable-trusted",
    title: "Reliable & Trusted",
    desc: "Proven track record delivering rock-solid systems on time, with transparent pricing and zero hidden subscription traps.",
    icon: "ShieldCheck"
  }
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Planning & Designing",
    desc: "Discovery workshops, wireframes, user stories, sprint planning, UI design prototypes, and brand positioning tailored for the local market.",
    deliverables: ["Discovery Workshop", "UI/UX Wireframes", "Brand Prototype", "Feature Roadmap"]
  },
  {
    step: "02",
    title: "Development & Testing",
    desc: "Agile coding sprints, quality assurance testing, payment gateway integrations, POS hardware hardening, and speed optimization.",
    deliverables: ["Clean Architecture", "QA & Cross-Device Testing", "Payment/API Integration", "Speed Optimization"]
  },
  {
    step: "03",
    title: "Launch & Traction",
    desc: "Seamless live deployment, staff training, user operating guidelines, Google indexation, and digital marketing campaign rollout.",
    deliverables: ["Live Production Launch", "On-site Staff Training", "Google Business Profile", "User Manuals"]
  },
  {
    step: "04",
    title: "Maintain & Iterate",
    desc: "Dedicated SLA support, performance tracking, continuous feature updates, and an inclusive 3-month comprehensive warranty.",
    deliverables: ["3-Month Full Warranty", "Security Updates", "Inventory & POS Audits", "Monthly Performance Reports"]
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: "grand-marketing",
    number: "01",
    title: "Grand Business Marketing",
    shortDesc: "Comprehensive enterprise marketing strategies for established brands and corporations.",
    fullDesc: "Tailored for large corporations, retail chains, and expanding brands needing institutional market dominance. We coordinate multi-channel digital campaigns, high-budget search and social marketing, brand positioning, and conversion tracking.",
    iconName: "Target",
    badge: "Enterprise",
    benefits: [
      "Target high-net-worth commercial clients and regional consumer markets",
      "Executive level KPI tracking and return-on-ad-spend (ROAS) analytics",
      "Omnichannel sync across search engines, display networks, and social media",
      "Dedicated account strategist and priority 24/7 campaign management"
    ],
    deliverables: [
      "Omnichannel Strategy Roadmap",
      "Google Ads & Meta Advertising Management",
      "Press Release & Digital PR Distribution",
      "Custom High-Converting Sales Funnels",
      "Executive Analytics & Attribution Dashboard"
    ],
    technologies: ["Google Ads Suite", "Meta Business Manager", "HubSpot", "Tableau", "LinkedIn Ads"],
    idealFor: "Established corporations, multi-branch retailers, financial institutions, and fast-scaling enterprises."
  },
  {
    id: "small-marketing",
    number: "02",
    title: "Small Business Marketing",
    shortDesc: "Budget-friendly, high-converting digital campaigns to attract local customers.",
    fullDesc: "Designed specifically for local entrepreneurs, retail shops, salons, clinics, and service providers. We optimize your local Google presence, run targeted neighborhood ads, build active social followings, and turn searches into paying walk-in customers.",
    iconName: "Store",
    badge: "Fast ROI",
    benefits: [
      "Dominate local Google Maps searches in Mutare, Manicaland, and nationwide",
      "Cost-effective social media advertising with measurable walk-ins and calls",
      "Automated WhatsApp lead capture and customer inquiry responders",
      "Clear weekly reports showing exact inquiries, calls, and orders"
    ],
    deliverables: [
      "Google Business Profile Optimization & Verification",
      "Hyper-Local Facebook & Instagram Ad Campaigns",
      "WhatsApp Business Catalog & Auto-Reply Setup",
      "Local Citation & Directory Listings",
      "Promotional Graphics & Special Offer Creatives"
    ],
    technologies: ["Google Local Pack", "Meta Ads", "WhatsApp Business API", "Canva Pro", "Local SEO"],
    idealFor: "Local shops, restaurants, boutiques, hardware suppliers, clinics, and startups looking for steady foot traffic."
  },
  {
    id: "web-development",
    number: "03",
    title: "Web Development",
    shortDesc: "Custom, ultra-fast, mobile-responsive websites and e-commerce stores crafted to convert.",
    fullDesc: "We build modern, visually stunning, and mobile-optimized websites from scratch. Whether you need a corporate brochure site, a dynamic product catalog, or a full-scale e-commerce store with local payment gateways (EcoCash, Paynow, Visa/Mastercard), our sites load in milliseconds and convert seamlessly.",
    iconName: "CodeXml",
    badge: "Core Service",
    benefits: [
      "100% mobile-first design that looks crisp on smartphones, tablets, and desktops",
      "Lightning-fast page loading speeds with SEO best practices built in",
      "Integrated secure local payments (EcoCash, Paynow) and WhatsApp ordering",
      "Easy-to-use administrative dashboard to update items, photos, and prices"
    ],
    deliverables: [
      "Custom Responsive Website Design",
      "Interactive Contact Forms & Quote Calculators",
      "Content Management System (WordPress / Custom CMS)",
      "SSL Certificate & Domain Hosting Setup",
      "Search Engine Optimization (SEO) Architecture"
    ],
    technologies: ["React", "TypeScript", "Tailwind CSS", "WordPress", "WooCommerce", "Next.js", "Node.js"],
    idealFor: "Any business needing a high-credibility digital home, an online store, or a redesign of an outdated slow website."
  },
  {
    id: "graphics-design",
    number: "04",
    title: "Graphics Design",
    shortDesc: "Compelling brand identities, professional logos, marketing flyers, and digital creative assets.",
    fullDesc: "Visuals define your business credibility. Our creative studio crafts memorable corporate visual identities—from iconic vector logos and business stationery to striking marketing flyers, social media kits, vehicle branding, and high-impact promotional posters.",
    iconName: "Palette",
    badge: "Creative Studio",
    benefits: [
      "Distinctive, professional brand aesthetic that commands trust and respect",
      "Print-ready high-resolution files and digital formats for all social platforms",
      "Comprehensive brand style guide for fonts, color palettes, and usage rules",
      "Fast turnaround times with collaborative design revisions"
    ],
    deliverables: [
      "Vector Logo Design with Source Files (AI, EPS, SVG, PNG)",
      "Business Cards & Letterhead Templates",
      "Marketing Flyers & Promotional Brochures",
      "Social Media Banners & Daily Post Templates",
      "Signage, Posters, and Vehicle Wrap Artwork"
    ],
    technologies: ["Adobe Illustrator", "Photoshop", "Figma", "CorelDraw", "InDesign"],
    idealFor: "New businesses launching their identity, or established companies seeking a fresh, modern brand facelift."
  },
  {
    id: "pos-installation",
    number: "05",
    title: "POS Software Installation",
    shortDesc: "Complete Point-of-Sale hardware & software setup, stock inventory tracking, and barcode scanning.",
    fullDesc: "Transform your retail shop, wholesale depot, supermarket, or restaurant with modern POS software. We handle hardware sourcing, barcode scanner configuration, thermal receipt printer setup, cash drawer integration, staff training, and multi-branch stock synchronization.",
    iconName: "SmartphoneNfc",
    badge: "Hardware & Software",
    benefits: [
      "Accurate real-time stock control and inventory shrinkage prevention",
      "Support for multi-currency transactions and fast cash/card/mobile reconciliation",
      "Works online and offline to keep sales processing uninterrupted",
      "Detailed daily profit, sales, and inventory valuation reports"
    ],
    deliverables: [
      "POS Software Setup & Database Configuration",
      "Product Catalog Import & Barcode Generation",
      "Thermal Receipt Printer & Scanner Calibration",
      "Staff & Cashier Training on Daily Workflows",
      "Automated End-of-Day Reconciliation & Cloud Backup"
    ],
    technologies: ["Modern Cloud POS", "Thermal ESC/POS Printers", "Barcode Scanners", "Cash Drawers", "SQL Databases"],
    idealFor: "Supermarkets, agro-dealers, pharmacies, hardware shops, liquor stores, clothing boutiques, and wholesalers."
  },
  {
    id: "business-management",
    number: "06",
    title: "Business Management",
    shortDesc: "Streamline operations with digital accounting, workflows, and automated staff tracking.",
    fullDesc: "We implement practical management systems that give business owners complete oversight over cash flows, invoicing, customer relationships, supplier purchase orders, and employee attendance.",
    iconName: "Briefcase",
    badge: "Operations",
    benefits: [
      "Eliminate paper-based friction and lost invoices across departments",
      "Automate customer invoicing, payment reminders, and receipts",
      "Gain instant visibility over branch profitability from any mobile device",
      "Clear separation of cashier, manager, and director system permissions"
    ],
    deliverables: [
      "Invoicing & Quotation Generation Setup",
      "Supplier & Customer Ledger Configuration",
      "Digital Expense & Petty Cash Tracking",
      "Staff Role Permissions & Shift Audit Logs",
      "Executive Financial Summary Reports"
    ],
    technologies: ["Cloud Accounting Suites", "CRM Platforms", "ERP Essentials", "Google Workspace", "Automated Workflows"],
    idealFor: "Growing enterprises that need tighter financial controls and paperless operations."
  },
  {
    id: "analytics",
    number: "07",
    title: "Analytics & Tracking",
    shortDesc: "Data-driven business intelligence, conversion tracking, and foot-traffic reporting.",
    fullDesc: "Stop guessing what drives sales. We install precision tracking on your website, ads, and store channels to measure which promotions generate real revenue, customer demographics, and bounce points.",
    iconName: "LineChart",
    badge: "Intelligence",
    benefits: [
      "Track every dollar spent on marketing to actual phone calls, WhatsApp messages, or sales",
      "Understand which products attract the most customer attention",
      "Identify leakages in your customer acquisition funnel",
      "Weekly easy-to-read executive performance summaries"
    ],
    deliverables: [
      "Google Analytics 4 & Tag Manager Implementation",
      "Meta Pixel & Conversion API Setup",
      "Custom Live Looker Studio / Power BI Dashboards",
      "UTM Campaign Tracking & Attribution Modeling",
      "Weekly Performance & Action Insights Reports"
    ],
    technologies: ["Google Analytics 4", "Looker Studio", "Meta Pixel", "Hotjar", "Google Search Console"],
    idealFor: "Any business investing in marketing that needs proof of ROI and conversion clarity."
  },
  {
    id: "software-development",
    number: "08",
    title: "Software Development",
    shortDesc: "Bespoke web applications, custom customer portals, API integrations, and database architectures.",
    fullDesc: "When off-the-shelf software falls short, we engineer custom software tailored specifically to your company's operational logic. From custom client portals and loan management systems to school administration platforms and delivery logistics dispatchers.",
    iconName: "Cpu",
    badge: "Custom Engineering",
    benefits: [
      "Software 100% aligned with your exact business processes and rules",
      "Complete ownership of source code and data—no recurring per-user SaaS license fees",
      "Secure cloud architecture hosted on resilient servers with automated backups",
      "Scales effortlessly as your user base and transaction volumes grow"
    ],
    deliverables: [
      "Full-Stack Web Application Engineering",
      "Relational Database Schema Design & Tuning",
      "RESTful / GraphQL API Integrations",
      "Role-Based Access Control & User Permissions",
      "Documentation, Source Code Handover, and Ongoing Maintenance"
    ],
    technologies: ["Node.js", "Express", "PostgreSQL", "React", "TypeScript", "Docker", "REST APIs"],
    idealFor: "Enterprises, logistics providers, educational institutions, healthcare clinics, and innovative startups."
  },
  {
    id: "digital-marketing",
    number: "09",
    title: "Digital Marketing",
    shortDesc: "High-ROI Google Ads, search engine marketing, high-converting sales funnels, and targeted lead campaigns.",
    fullDesc: "Accelerate your business revenue with targeted performance digital marketing. We plan, execute, and optimize conversion-focused paid advertising across Google Search, YouTube, Meta Ads, and regional digital networks. We build end-to-end sales funnels with WhatsApp lead capture, landing page conversion rate optimization, and transparent ROI reporting.",
    iconName: "Megaphone",
    badge: "High ROI",
    benefits: [
      "Generate qualified phone calls, walk-in inquiries, and direct WhatsApp leads",
      "Dominate high-intent Google Search keywords when customers look for your services in Zimbabwe",
      "Precise audience retargeting that converts hesitant window-shoppers into paying buyers",
      "Transparent return-on-ad-spend (ROAS) tracking with weekly performance dashboards"
    ],
    deliverables: [
      "Google Ads (Search, Display & Local Map Campaigns)",
      "High-Conversion Landing Page & Sales Funnel Design",
      "Direct WhatsApp Lead-Generation Automations",
      "Audience Retargeting & Custom Lookalike Pixels",
      "Weekly ROAS, Cost-per-Lead & Revenue Attribution Reports"
    ],
    technologies: ["Google Ads", "Meta Ads Manager", "Google Tag Manager", "Looker Studio", "WhatsApp Business Cloud", "Search Console"],
    idealFor: "Retailers, schools, clinics, real estate agencies, manufacturers, and service contractors wanting predictable inbound inquiries."
  },
  {
    id: "social-media-management",
    number: "10",
    title: "Social Media Management",
    shortDesc: "End-to-end content creation, daily posting schedules, community engagement, and brand growth across all platforms.",
    fullDesc: "Transform your social channels into dynamic customer acquisition engines. We handle your complete social media footprint across Facebook, Instagram, TikTok, LinkedIn, and WhatsApp Channels. From scroll-stopping graphics and high-engagement short-form video reels to content calendar planning, proactive direct message management, and reputation monitoring.",
    iconName: "Share2",
    badge: "Brand Growth",
    benefits: [
      "Consistent, professional posting schedule without taking up your internal team's time",
      "Scroll-stopping graphics, promotional reels, and engaging copywriting that sparks conversations",
      "Rapid response management to customer DMs, inquiries, and comments",
      "Strategic audience growth building authentic community trust and brand loyalty"
    ],
    deliverables: [
      "Monthly Content Strategy & Editorial Calendar",
      "High-Impact Graphics & Short-Form Video Reels (TikTok/Instagram)",
      "Daily Multi-Platform Publishing (Facebook, IG, LinkedIn, TikTok)",
      "Active DM & Comment Inquiries Management",
      "Monthly Audience Growth & Engagement Analytics Report"
    ],
    technologies: ["Meta Business Suite", "CapCut Pro", "Adobe Premiere", "Canva Pro", "Hootsuite", "TikTok Creator Studio"],
    idealFor: "Brands, retailers, schools, hospitality venues, churches, corporate firms, and influencers seeking a vibrant, credible online presence."
  }
];

export const WEB_PACKAGES: PricingPackage[] = [
  {
    id: "basic",
    name: "Basic Website Design",
    price: 199,
    originalPrice: 250,
    period: "one-time",
    description: "Perfect for startups and small businesses needing a clean, professional, and fast digital presence.",
    popular: false,
    deliveryTime: "3 - 5 Business Days",
    recommendedFor: "Startups, sole traders, local shops, and portfolio showcases",
    features: [
      "Up to 5 Custom-Designed Pages",
      "100% Mobile & Tablet Responsive",
      "Fast Loading Speed Optimization",
      "Interactive Contact Form with Email Alerts",
      "Google Maps & Social Media Links",
      "Basic On-Page SEO Setup",
      "Domain & SSL Certificate Setup Assistance",
      "1 Month Free Technical Support"
    ]
  },
  {
    id: "standard",
    name: "Standard Site Design",
    price: 399,
    originalPrice: 450,
    period: "one-time",
    description: "Our most popular package for growing businesses looking to generate active leads and build brand authority.",
    popular: true,
    deliveryTime: "5 - 8 Business Days",
    recommendedFor: "SMEs, service providers, corporate companies, and established businesses",
    features: [
      "Up to 10 Custom Dynamic Pages",
      "Full Content Management System (Easy Updates)",
      "High-Conversion Lead Generation Layout",
      "Direct WhatsApp Chat & Quick Quote Calculator",
      "Custom Graphic Banners & Visual Icons",
      "Complete On-Page SEO & Google Indexing",
      "Google Business Profile Setup & Optimization",
      "Google Analytics 4 & Visitor Tracking",
      "2 Months Priority Technical Support"
    ]
  },
  {
    id: "advanced",
    name: "Advanced Site Design",
    price: 599,
    originalPrice: 799,
    period: "one-time",
    description: "Comprehensive dynamic web platform with e-commerce, custom payment integration, and premium features.",
    popular: false,
    deliveryTime: "10 - 14 Business Days",
    recommendedFor: "E-Commerce stores, multi-category retailers, booking portals, and corporate groups",
    features: [
      "Unlimited Products / Pages Capability",
      "Full E-Commerce Store with Shopping Cart",
      "Payment Gateway Integration (EcoCash, Card, Paynow)",
      "Customer Account & Order Management Portal",
      "POS Software Sync / Stock Export Capability",
      "Advanced SEO & Speed Acceleration Suite",
      "Automated WhatsApp & Email Order Receipts",
      "Social Media Shop Catalog Integration",
      "3 Months Dedicated VIP Support & Training"
    ]
  },
  {
    id: "custom",
    name: "Custom Enterprise & Software",
    price: 0,
    period: "tailored quote",
    description: "Bespoke web applications, custom business portals, multi-branch POS networks, and specialized software systems.",
    popular: false,
    deliveryTime: "Custom Timeline",
    recommendedFor: "Large enterprises, financial services, logistics companies, and organizations with unique workflows",
    features: [
      "Custom Software Architecture & Database Design",
      "Bespoke Internal Tools & Client Portals",
      "Multi-Branch POS & Centralized Stock Control",
      "Custom REST API Integrations & Webhooks",
      "Advanced Role-Based Access Permissions",
      "Load Balancing & High-Availability Cloud Hosting",
      "Full Staff On-Site Training & User Manuals",
      "Dedicated Account Manager & SLA Maintenance"
    ]
  }
];

export const SPECIALIZED_PACKAGES = [
  {
    id: "pos-setup",
    title: "POS Software Installation Package",
    tagline: "Turn your store into an efficient automated selling machine",
    price: 249,
    features: [
      "Full POS Software License & Setup",
      "Hardware Installation (Printer, Scanner, Drawer)",
      "Product Catalog Import (Up to 500 items)",
      "Barcode System Configuration",
      "Multi-Currency & Exchange Rate Setup",
      "Staff Cashier Training (On-site / Remote)"
    ]
  },
  {
    id: "branding-kit",
    title: "Corporate Graphics & Identity Kit",
    tagline: "Look like a market leader from day one",
    price: 149,
    features: [
      "3 Unique Vector Logo Concepts",
      "High-Resolution Print & Vector Files",
      "Double-Sided Business Card Design",
      "Company Letterhead & Invoice Template",
      "Promotional Marketing Flyer Design",
      "Social Media Banner & Avatar Suite"
    ]
  },
  {
    id: "growth-marketing",
    title: "Digital Growth & Ad Campaign Package",
    tagline: "Attract predictable leads and direct foot traffic",
    price: 299,
    features: [
      "Targeted Google Search or Meta Ads Setup",
      "High-Converting Ad Copy & Visual Creatives",
      "Audience Targeting & Competitor Research",
      "Google Business Profile Boost",
      "Conversion Tracking & Weekly Reports",
      "Direct WhatsApp Lead Routing"
    ]
  },
  {
    id: "social-media-growth",
    title: "Monthly Social Media Management & Content",
    tagline: "Hands-off social dominance with daily engaging content",
    price: 180,
    features: [
      "12-16 Custom Branded Posts & Carousels / Month",
      "4 High-Engagement Short-Form Video Reels",
      "Facebook, Instagram, LinkedIn & TikTok Publishing",
      "Daily DM & Comment Inquiries Response Support",
      "Strategic Hashtag & Audience Growth Optimization",
      "Monthly Performance & Follower Analytics Report"
    ]
  }
];

// Official Client Deployments & Showcases
export const REAL_CLIENTS: ClientItem[] = [
  {
    id: "kimra-schools",
    name: "Kimra Group Of Schools",
    category: "software",
    categoryLabel: "School Management Software",
    industry: "Education & Academics",
    location: "Zimbabwe (HQ Mutare)",
    description: "Multi-campus school administration platform managing student enrollment, continuous assessment records, automated termly report cards, and real-time tuition fee tracking.",
    deliverables: ["Student Database", "Tuition Fee Reconciliation", "Digital Report Cards", "Teacher Gradebook"],
    metrics: { label: "Admin Time Saved", value: "75%" },
    badge: "Enterprise School Software",
    image: "/clients/client_kimra_1790028987140.jpg"
  },
  {
    id: "peter-pan",
    name: "Peter Pan Pre School",
    category: "software",
    categoryLabel: "Early Childhood Management Portal",
    industry: "Early Childhood Education",
    location: "Zimbabwe (HQ Mutare)",
    description: "Custom attendance register, emergency contact repository, and direct parent billing statement system engineered for pre-school teachers and administration.",
    deliverables: ["Attendance Tracker", "Parent Direct WhatsApp Alerts", "Fee Statement Generator"],
    metrics: { label: "Parent Engagement", value: "100%" },
    badge: "Education Tech",
    image: "/clients/client_peterpan_1790029158756.jpg"
  },
  {
    id: "tintys-hardware",
    name: "Tintys Hardware",
    category: "website",
    categoryLabel: "Hardware & Building Supplies Website",
    industry: "Building Materials & Plumbing",
    location: "Zimbabwe (HQ Mutare)",
    description: "High-speed commercial web catalog showcasing timber, roofing, plumbing fixtures, and cement with instant WhatsApp quote generation for builders and contractors.",
    deliverables: ["Interactive Product Showcase", "Instant WhatsApp Cart", "Building Contractor Portal"],
    metrics: { label: "Monthly Quote Inquiries", value: "140+" },
    badge: "Hardware Web Portal",
    image: "/clients/client_tintys_1790029023399.jpg"
  },
  {
    id: "cota-hardware",
    name: "Cota Hardware",
    category: "website",
    categoryLabel: "Construction & Tools Web Portal",
    industry: "Construction Supplies & Power Tools",
    location: "Zimbabwe (HQ Mutare)",
    description: "Modern product catalog for heavy construction materials, electrical components, and power tools with live WhatsApp chat order processing.",
    deliverables: ["SEO Optimized Catalog", "Mobile Inquiry System", "Material Price Estimator"],
    metrics: { label: "Web Traffic Boost", value: "+210%" },
    badge: "Commercial Hardware",
    image: "/clients/client_cotahardware_1790029172858.jpg"
  },
  {
    id: "rockbase-fencing",
    name: "Rockbase Fencing",
    category: "website",
    categoryLabel: "Security Fencing & Perimeter Protection",
    industry: "Perimeter Security & Fencing",
    location: "Regional & Eastern Highlands",
    description: "Lead-generating commercial website presenting razor wire, diamond mesh, security gates, and perimeter protection with automated meter calculation estimates.",
    deliverables: ["Perimeter Cost Calculator", "Installation Gallery", "Lead Capture Automation"],
    metrics: { label: "Direct Inquiries", value: "4.2x Growth" },
    badge: "Security Website",
    image: "/clients/client_rockbase_1790029046747.jpg"
  },
  {
    id: "chanmud-hardware",
    name: "Chanmud Hardware",
    category: "website",
    categoryLabel: "Retail & Wholesale Hardware Website",
    industry: "Hardware, Paints & Electricals",
    location: "Zimbabwe (HQ Mutare)",
    description: "Comprehensive online inventory showcasing architectural paints, electrical components, and fasteners with direct branch inquiry routing.",
    deliverables: ["Digital Paint & Steel Catalog", "Store Locator & Maps", "Direct WhatsApp Checkout"],
    metrics: { label: "Daily WhatsApp Leads", value: "35+" },
    badge: "Retail Platform",
    image: "/clients/client_chanmud_1790029062560.jpg"
  },
  {
    id: "fern-valley-primary",
    name: "Fern Valley Primary School",
    category: "software",
    categoryLabel: "School Administration System",
    industry: "Primary School Education",
    location: "Zimbabwe (Fern Valley)",
    description: "Centralized school management software handling student records, exam marks collation, staff schedules, and automatic fee balance reminders.",
    deliverables: ["Academic Grade Matrix", "Fee Arrears Notification", "Term Performance Analytics"],
    metrics: { label: "Fee Collection Rate", value: "96%" },
    badge: "School Portal",
    image: "/clients/client_fernvalley_1790029078031.jpg"
  },
  {
    id: "kanyenze-surgeries",
    name: "Kanyenze Surgeries",
    category: "website",
    categoryLabel: "Healthcare & Clinic Web Portal",
    industry: "Medical Clinic & Healthcare",
    location: "Zimbabwe (HQ Mutare)",
    description: "Patient-centered healthcare practice website featuring clinical services, doctor consultation schedules, patient advice, and online appointment booking.",
    deliverables: ["Appointment Booking", "Clinic Services Directory", "Doctor Schedule & FAQs"],
    metrics: { label: "Patient Bookings", value: "+180%" },
    badge: "Medical Portal",
    image: "/clients/client_kanyenze_1790029091774.jpg"
  },
  {
    id: "divine-touch-hardware",
    name: "Divine Touch Hardware and Welders",
    category: "website",
    categoryLabel: "Steel Fabrication & Hardware Showcase",
    industry: "Steel Fabrication, Welding & Hardware",
    location: "Zimbabwe (HQ Mutare)",
    description: "Custom steel fabrication showcase presenting burglar bars, sliding gates, structural trusses, and welding supplies with direct project quote forms.",
    deliverables: ["Custom Fabrication Portfolio", "Material Specs Guide", "Direct Quote Requester"],
    metrics: { label: "New Contracts", value: "15+/mo" },
    badge: "Steel & Fabrication",
    image: "/clients/client_divinetouch_1790029105510.jpg"
  },
  {
    id: "joe-danies",
    name: "Joe Daniels",
    category: "website",
    categoryLabel: "Personal Website & Brand",
    industry: "Personal Branding & Professional Services",
    location: "International & Regional",
    description: "Sleek, high-converting personal branding website and digital portfolio featuring creative showcases, interactive media, and direct WhatsApp booking.",
    deliverables: ["Personal Brand Identity", "Portfolio Showcase", "Direct WhatsApp Booking", "Fast Mobile UX"],
    metrics: { label: "Brand Inquiries", value: "3.5x" },
    badge: "Personal Website",
    image: "/clients/client_joedaniels_1790029122327.jpg"
  },
  {
    id: "gateway-church",
    name: "Gateway Church",
    category: "software",
    categoryLabel: "Website & Mobile App",
    industry: "Faith & Community Organization",
    location: "Regional & Global Ministry",
    description: "Integrated digital ecosystem comprising a modern interactive church portal and custom mobile application for sermon streaming, event notifications, community giving, and ministry group communications.",
    deliverables: ["Interactive Church Website", "Custom Mobile App", "Audio/Video Sermon Portal", "Event Notifications"],
    metrics: { label: "Congregation Reach", value: "98%" },
    badge: "Web & Mobile App",
    image: "/clients/client_gatewaychurch_1790029142686.jpg"
  }
];

// Real portfolio items representing actual Mutare & regional client deployments!
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "kimra-schools-system",
    title: "Kimra Group Of Schools - Comprehensive School Management Software",
    category: "software",
    categoryLabel: "School Software",
    client: "Kimra Group Of Schools",
    description: "Engineered and deployed an enterprise multi-campus administration system managing student records, continuous assessment marks entry, termly report card generation, and automated tuition payment tracking.",
    image: "/clients/client_kimra_1790028987140.jpg",
    metrics: [
      { label: "Admin Time Saved", value: "75%" },
      { label: "Report Card Speed", value: "Instant" }
    ],
    tags: ["School Software", "Report Cards", "Tuition Tracking", "Education Enterprise"],
    deliverables: ["Student Database", "Tuition Fee Reconciliation", "Digital Report Cards", "Teacher Gradebook"]
  },
  {
    id: "tintys-hardware-web",
    title: "Tintys Hardware - Retail POS & Building Supplies Catalog",
    category: "pos",
    categoryLabel: "POS & Retail Catalog",
    client: "Tintys Hardware",
    description: "Configured multi-counter Point-of-Sale software with barcode scanning and integrated high-speed digital catalog showcasing building materials, timber, cement, and tools with instant WhatsApp ordering for contractors.",
    image: "/clients/client_tintys_1790029023399.jpg",
    metrics: [
      { label: "Monthly Quote Inquiries", value: "140+" },
      { label: "Till Speed Gain", value: "+65%" }
    ],
    tags: ["POS Software", "Hardware Catalog", "WhatsApp Orders", "Retail Tech"],
    deliverables: ["Interactive Product Showcase", "Point-of-Sale Hardware Setup", "Instant WhatsApp Cart", "Building Contractor Portal"]
  },
  {
    id: "cota-hardware-web",
    title: "Cota Hardware - Construction Materials & Tools Web Portal",
    category: "web",
    categoryLabel: "Commercial Web",
    client: "Cota Hardware",
    description: "High-speed commercial website highlighting wholesale building materials, roofing sheets, fasteners, and heavy-duty tool catalog with live inquiry integration.",
    image: "/clients/client_cotahardware_1790029172858.jpg",
    metrics: [
      { label: "Web Traffic Boost", value: "+210%" },
      { label: "Contractor Inquiries", value: "3.5x" }
    ],
    tags: ["Construction", "Tools", "Catalog", "Commercial Web"],
    deliverables: ["SEO Optimized Catalog", "Mobile Inquiry System", "Material Price Estimator"]
  },
  {
    id: "rockbase-fencing-web",
    title: "Rockbase Fencing - Perimeter Security & Fence Cost Estimator",
    category: "web",
    categoryLabel: "Security Web",
    client: "Rockbase Fencing",
    description: "Professional showcase website for razor wire, diamond mesh, concrete palisade, and agricultural boundary fencing solutions with instant meter calculation quotes.",
    image: "/clients/client_rockbase_1790029046747.jpg",
    metrics: [
      { label: "Direct Inquiries", value: "4.2x Growth" },
      { label: "Quote Conversion", value: "68%" }
    ],
    tags: ["Perimeter Security", "Fence Calculator", "Security Engineering"],
    deliverables: ["Fence Cost Calculator", "Installation Gallery", "Lead Capture Automation"]
  },
  {
    id: "peter-pan-portal",
    title: "Peter Pan Pre School - Early Childhood Management Portal",
    category: "software",
    categoryLabel: "Education Software",
    client: "Peter Pan Pre School",
    description: "Custom digital attendance register, parent billing records, emergency contact directory, and daily student activity logs engineered for nursery and pre-school teachers.",
    image: "/clients/client_peterpan_1790029158756.jpg",
    metrics: [
      { label: "Parent Engagement", value: "100%" },
      { label: "Billing Accuracy", value: "99.9%" }
    ],
    tags: ["Early Childhood", "Attendance", "Parent Portal", "EdTech"],
    deliverables: ["Attendance Tracker", "Parent Direct WhatsApp Alerts", "Fee Statement Generator"]
  },
  {
    id: "chanmud-hardware-web",
    title: "Chanmud Hardware - Retail & Wholesale Hardware Showcase",
    category: "web",
    categoryLabel: "Retail Catalog",
    client: "Chanmud Hardware",
    description: "Modern retail product directory for paints, electrical accessories, and steel fabrication supplies with direct WhatsApp sales order processing.",
    image: "/clients/client_chanmud_1790029062560.jpg",
    metrics: [
      { label: "Daily WhatsApp Leads", value: "35+" },
      { label: "Catalog Views", value: "12,000+" }
    ],
    tags: ["Hardware", "Paint Showcase", "WhatsApp Catalog", "E-Commerce"],
    deliverables: ["Digital Paint & Steel Catalog", "Store Locator & Maps", "Direct WhatsApp Checkout"]
  },
  {
    id: "fern-valley-system",
    title: "Fern Valley Primary School - Academic Records & School Portal",
    category: "software",
    categoryLabel: "School Administration",
    client: "Fern Valley Primary School",
    description: "Centralized school management software managing student admissions, academic subject records, staff payroll schedules, and fee balance reminder dispatches.",
    image: "/clients/client_fernvalley_1790029078031.jpg",
    metrics: [
      { label: "Fee Collection Rate", value: "96%" },
      { label: "Staff Efficiency", value: "+80%" }
    ],
    tags: ["Primary School", "Academic Marks", "SMS Alerts", "Cloud Software"],
    deliverables: ["Academic Grade Matrix", "Fee Arrears Notification", "Term Performance Analytics"]
  },
  {
    id: "kanyenze-surgeries-web",
    title: "Kanyenze Surgeries - Healthcare & Doctor Appointment Portal",
    category: "web",
    categoryLabel: "Healthcare Web",
    client: "Kanyenze Surgeries",
    description: "Medical clinic website detailing outpatient consultations, maternity services, diagnostic testing, operating hours, and seamless doctor appointment booking.",
    image: "/clients/client_kanyenze_1790029091774.jpg",
    metrics: [
      { label: "Patient Bookings", value: "+180%" },
      { label: "No-Show Reduction", value: "-45%" }
    ],
    tags: ["Healthcare", "Clinic", "Appointments", "Medical Web"],
    deliverables: ["Appointment Booking", "Clinic Services Directory", "Doctor Schedule & FAQs"]
  },
  {
    id: "divine-touch-fabrication",
    title: "Divine Touch Hardware and Welders - Steel Fabrication & Gates",
    category: "web",
    categoryLabel: "Engineering & Steel",
    client: "Divine Touch Hardware and Welders",
    description: "Architectural metalwork, security gates, burglar bars, welding supplies, and hardware supplies website showcasing precision engineering craftsmanship.",
    image: "/clients/client_divinetouch_1790029105510.jpg",
    metrics: [
      { label: "New Project Contracts", value: "15+/mo" },
      { label: "Client Inquiries", value: "3.2x" }
    ],
    tags: ["Steel Welding", "Security Gates", "Fabrication", "Industrial"],
    deliverables: ["Custom Fabrication Portfolio", "Material Specs Guide", "Direct Quote Requester"]
  },
  {
    id: "joe-danies-portfolio",
    title: "Joe Daniels - High-Impact Personal Brand Website & Portfolio",
    category: "web",
    categoryLabel: "Personal Website",
    client: "Joe Daniels",
    description: "Built a sleek, modern personal brand identity website showcasing creative accomplishments, direct inquiry routing, and mobile-first responsive presentation.",
    image: "/clients/client_joedaniels_1790029122327.jpg",
    metrics: [
      { label: "Brand Inquiries", value: "3.5x" },
      { label: "Page Speed", value: "99/100" }
    ],
    tags: ["Personal Website", "Portfolio", "Personal Brand", "Global Reach"],
    deliverables: ["Personal Brand Identity", "Portfolio Showcase", "Direct WhatsApp Booking", "Fast Mobile UX"]
  },
  {
    id: "gateway-church-platform",
    title: "Gateway Church - Integrated Church Web Portal & Mobile Application",
    category: "software",
    categoryLabel: "Web & Mobile App",
    client: "Gateway Church",
    description: "Designed and engineered an all-in-one digital faith portal with an interactive website and custom mobile app featuring media streaming, event calendar notifications, and ministry giving.",
    image: "/clients/client_gatewaychurch_1790029142686.jpg",
    metrics: [
      { label: "Member Engagement", value: "98%" },
      { label: "Mobile App Uptime", value: "99.9%" }
    ],
    tags: ["Church Website", "Mobile App", "Media Streaming", "Global Ministry"],
    deliverables: ["Interactive Church Website", "Custom Mobile App", "Audio/Video Sermon Portal", "Event Notifications"]
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "test-1",
    clientName: "Mr. D. Chimwaza",
    company: "Kimra Group Of Schools",
    role: "Head of Administration",
    content: "Innovative Solutions revolutionized how we manage student marks, admissions, and term reports across our campuses in Mutare. The software is fast, reliable, and their walk-in support at Badhella Mall is exceptional.",
    rating: 5,
    projectType: "School Management Software"
  },
  {
    id: "test-2",
    clientName: "T. Mukamuri",
    company: "Tintys Hardware",
    role: "Operations & Sales Director",
    content: "Our online hardware catalog and WhatsApp quote inquiries doubled in our very first month. Having our Point-of-Sale software and catalog engineered locally in Mutare gave us rapid turnaround and immediate changes whenever new stock arrived.",
    rating: 5,
    projectType: "POS & Retail Hardware Catalog"
  },
  {
    id: "test-3",
    clientName: "F. Nyathi",
    company: "Rockbase Fencing",
    role: "Managing Director",
    content: "Customers throughout Mutare and Manicaland can now easily calculate fence perimeters and message us directly on WhatsApp. Highly professional team, zero delays, and great local technical discipline.",
    rating: 5,
    projectType: "Security Web & Perimeter Calculator"
  },
  {
    id: "test-4",
    clientName: "Pastor G. Mashingaidze",
    company: "Gateway Church",
    role: "Executive Pastor & Media Overseer",
    content: "The custom mobile app and website engineered by Innovative Solutions allows our congregation across Zimbabwe and abroad to stream sermons, receive live announcements, and stay connected. Superb architecture and genuine passion for church technology.",
    rating: 5,
    projectType: "Church Website & Custom Mobile App"
  },
  {
    id: "test-5",
    clientName: "Dr. P. Kanyenze",
    company: "Kanyenze Surgeries",
    role: "Lead Physician & Medical Director",
    content: "Patient appointment bookings have surged. Patients frequently tell us how easy it is to view our medical consultation schedules on their phones. Innovative Solutions delivered on time and within budget.",
    rating: 5,
    projectType: "Healthcare Clinic Portal & Booking"
  },
  {
    id: "test-6",
    clientName: "Mrs. E. Mudavanhu",
    company: "Fern Valley Primary School",
    role: "Principal & Administrator",
    content: "Their school administration software eliminated paper grading errors and automated our fee balance notifications. Our teaching staff adapted easily thanks to their hands-on training sessions right on campus.",
    rating: 5,
    projectType: "School Administration & Fee Portal"
  },
  {
    id: "test-7",
    clientName: "S. Cota",
    company: "Cota Hardware",
    role: "General Manager",
    content: "Contractors can now check material specifications and request tool quotes directly on WhatsApp. Our business visibility in the construction sector has expanded noticeably.",
    rating: 5,
    projectType: "Construction Materials & Tools Web Portal"
  },
  {
    id: "test-8",
    clientName: "Mrs. L. Mapuranga",
    company: "Peter Pan Pre School",
    role: "Director of Early Childhood Education",
    content: "Parents love the transparent digital fee statements and attendance tracking. Innovative Solutions made digital adoption effortless for our pre-school.",
    rating: 5,
    projectType: "Early Childhood Management Portal"
  }
];

export const FAQS = [
  {
    q: "Are you available online worldwide, and where is your physical headquarters?",
    a: "We are available online anytime, anywhere worldwide via WhatsApp, phone, email, and virtual meetings. For clients visiting in person, our physical headquarters is situated at Shop 3, Badhella Arcade Mall, right besides Easy Go Driving School in Mutare, Zimbabwe."
  },
  {
    q: "How long does it take to build and launch my website?",
    a: "Our Basic Website Package is delivered in 3 to 5 business days. The Standard Package takes 5 to 8 business days, and Advanced E-Commerce stores typically take 10 to 14 business days. We provide active progress previews at every milestone."
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept USD, International Bank Transfers, EcoCash, and online payment gateways. For most projects, we operate on a standard 50% initial commitment and 50% upon final client sign-off and live deployment."
  },
  {
    q: "Do your websites integrate local Zimbabwean and international payment systems?",
    a: "Yes. In our Standard and Advanced packages, we integrate EcoCash, Paynow, Stripe, PayPal, and Visa/Mastercard processing so your customers can pay conveniently worldwide."
  },
  {
    q: "What is included in the POS Software Installation service?",
    a: "We provide complete end-to-end setup: software installation, barcode scanners, thermal receipt printers, cash drawers, product database upload (with barcodes and prices), multi-currency configuration, and thorough cashier staff training."
  },
  {
    q: "Do you provide post-launch support and warranty?",
    a: "Yes! Every website and software deployment includes our 3-Month Comprehensive Warranty and ongoing support. If you ever need updates, troubleshooting, or staff refresher training, our 24/7 online hotlines (0713 475 131 / 0771 445 642) and walk-in headquarters are available."
  }
];
