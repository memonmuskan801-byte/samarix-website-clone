import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type MouseEvent } from 'react';
import Hls from 'hls.js';

const navItems = ['Home', 'About', 'Services', 'Projects', 'Blogs', 'Contact'];
type Page = 'home' | 'about' | 'contact' | 'blog' | 'blogDetail' | 'projects' | 'projectDetail' | 'services' | 'terms' | 'privacy';
const CONTACT_EMAIL = 'info@samarix.com';
const SUPPORT_EMAIL = 'support@samarix.com';
const WHATSAPP_URL = 'https://wa.me/923072635604';
const floatingWhatsappClass =
  'fixed bottom-5 right-6 z-20 grid h-12 w-12 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_12px_28px_rgba(37,211,102,0.32)] transition hover:scale-105';
const pagePaths: Record<Exclude<Page, 'blogDetail' | 'projectDetail'>, string> = {
  home: '/',
  about: '/about',
  contact: '/contact',
  blog: '/blog',
  projects: '/projects',
  services: '/services',
  terms: '/terms',
  privacy: '/privacy',
};
const navTargets: Record<string, { page: Page; path: string }> = {
  Home: { page: 'home', path: pagePaths.home },
  About: { page: 'about', path: pagePaths.about },
  Services: { page: 'services', path: pagePaths.services },
  Projects: { page: 'projects', path: pagePaths.projects },
  Blogs: { page: 'blog', path: pagePaths.blog },
  Contact: { page: 'contact', path: pagePaths.contact },
};
const socialLinks = [
  { type: 'facebook', href: 'https://www.facebook.com/samarixtech/' },
  { type: 'instagram', href: 'https://www.instagram.com/samarixtech/' },
  { type: 'linkedin', href: 'https://www.linkedin.com/company/samarix/posts/?feedView=all' },
] as const;
const navigateToPage = (
  onNavigate: (page: Page) => void,
  page: Page,
  path: string,
  behavior: ScrollBehavior = 'smooth',
) => {
  window.history.pushState(null, '', path);
  onNavigate(page);
  window.scrollTo({ top: 0, behavior });
};
const projectCards = Array.from({ length: 8 }, (_, index) => index + 1);
const assetImageFiles = [
  'Bookish Elegance Elementor Themes for Stylish Literary Enthusiasts.jpg',
  'Click to Explore_ Transform Your Shopify Store Today!.jpg',
  "Digital artists' platform landing page concept by Pauline D_ for QClay on Dribbble.jpg",
  'download (1).jpg',
  'download (1).webp',
  'download.jpg',
  'download.webp',
  'E-COMMERCE SKINOPHY - UI UX Design - Kaizee Alvarado.webp',
  'HALO LAB.jpg',
  'Hero section of a website.jpg',
  'High Conversion Landing Page Design Ideas.webp',
  'Make Your Website Work for You.jpg',
  'Medilane - Service Page.jpg',
  'Patient-Focused Healthcare & Medical Wix Websites.jpg',
  'portfolio website desgin.jpg',
  'Portfolio website design.jpg',
  'QuickDel Delivery Hero Section Figma Template.jpg',
  'Research Advertisement.jpg',
  'Slider UI_UX Design - Aarti Khunti.jpg',
];
const assetImages = assetImageFiles.map((file) => `/assets/images/${encodeURIComponent(file)}`);
const blogPreviewImages = [assetImages[9], assetImages[10], assetImages[11]];
const projectPreviewImages = [
  assetImages[16],
  assetImages[1],
  assetImages[7],
  assetImages[12],
  assetImages[13],
  assetImages[11],
  assetImages[18],
  assetImages[5],
  assetImages[6],
  assetImages[2],
  assetImages[15],
  assetImages[0],
  assetImages[14],
  assetImages[3],
  assetImages[4],
  assetImages[8],
  assetImages[10],
  assetImages[9],
];
const heroVideoUrl = 'https://stream.mux.com/NcU3HlHeF7CUL86azTTzpy3Tlb00d6iF3BmCdFslMJYM.m3u8';
const aboutItems = [
  'Web apps built for real business workflows',
  'Sites tuned for speed, SEO, and conversion',
  'Paid campaigns with ruthless tracking discipline',
  'Mobile apps users do not abandon after week one',
  'Design systems that keep teams aligned',
  'Brand visuals that look sharp across every channel',
  'WordPress builds your team can actually manage',
  'UX decisions backed by behavior, not guesswork',
];
const stats = [
  { value: '100+', label: 'Launches shipped' },
  { value: '10+', label: 'Years in the trenches' },
  { value: '23+', label: 'Teams we still work with' },
];
const aboutValues = [
  {
    title: 'Zero Bullshit Innovation',
    description:
      "We don't chase every tech trend. We build high-performance systems using the tools that actually work for your bottom line.",
    size: 'large',
  },
  {
    title: 'Obsessive Quality',
    description: 'If it isn\'t pixel-perfect and lightning-fast, we aren\'t signing off. We don\'t do "good enough."',
    size: 'small',
  },
  {
    title: 'Built to Scale',
    description: 'We don\'t just deploy; we architect. Our systems are built to handle global traffic without breaking a sweat.',
    size: 'small',
  },
  {
    title: 'Co-Pilot Service',
    description: 'No ghosting. No bots. You get direct access to the engineers and strategists building your vision, 24/7.',
    size: 'wide',
  },
];
const aboutSpecialties = [
  'Software Development, Deployment & Maintenance',
  'Web Development & WordPress Solutions',
  'Digital Marketing & Brand Growth Strategies',
  'Mobile App Development & UI/UX Design',
  'Web & Graphic Designing Excellence',
];
const founders = [
  {
    name: 'Hassan Naseer',
    role: 'Founder',
    image: '/hassan%20samarix.jpg',
    description:
      "Hassan isn't your typical CEO. He's a tech strategist who would rather be in the trenches solving a logic puzzle or a deployment crisis than sitting in a board meeting.",
  },
  {
    name: 'Junaid Rajput',
    role: 'Chief Executive Officer',
    image: '/Junaid%20Rajput%20samarix.jpg',
    description:
      'Ensures that perfection is not just a goal, it is the baseline. He is the bridge between creative vision and a flawless, stable launch.',
  },
];
const contactBullets = [
  "You'll hear from us within one business day.",
  'Our team will gather your project details and put together a clear brief.',
  "We'll provide a tailored estimate and share a proposal for your review.",
];
const services = [
  { title: 'Custom Software Development', description: 'Purpose-built platforms, dashboards, and internal tools.' },
  { title: 'Professional Web Development', description: 'Fast, responsive websites engineered for conversion.' },
  { title: 'Strategic Digital Marketing', description: 'Campaign systems with clean funnels and measurable growth.' },
  { title: 'Mobile App Development', description: 'Mobile experiences that stay smooth after launch.' },
  { title: 'Creative Web Designing', description: 'Sharp interface concepts with production-ready polish.' },
  { title: 'Tailored Graphic Design Solutions', description: 'Brand visuals and assets shaped around your market.' },
  { title: 'WordPress Website Solutions', description: 'WordPress builds your team can actually manage.' },
  { title: 'Professional UI/UX Designing', description: 'Product decisions backed by behavior, not guesswork.' },
];
const projects = [
  {
    id: 1,
    title: 'Dash Masters',
    tags: ['Web App', 'System'],
    description:
      'Samarix developed a custom CMS, mobile app, and responsive website for DashMasters.',
  },
  {
    id: 2,
    title: 'Retail OS',
    tags: ['Dashboard', 'Automation'],
    description:
      'A clean operating layer for teams that need orders, customers, and reporting in one fast interface.',
  },
  {
    id: 3,
    title: 'Nova Campaigns',
    tags: ['Marketing', 'Analytics'],
    description:
      'A conversion-focused campaign system with sharper funnels, tracked leads, and smooth handoffs.',
  },
];
const testimonialRowOne = [
  {
    id: 1,
    name: 'Sarah Jenkins',
    role: 'CEO, TechFlow',
    image: 'https://images.unsplash.com/photo-1689600944138-da3b150d9cb8?q=80&w=256',
    content:
      'Samarix completely revolutionized our digital presence. Their attention to detail and premium liquid glass aesthetics gave our brand the exact high-end feel we were looking for.',
  },
  {
    id: 2,
    name: 'Marcus Chen',
    role: 'Founder, Innovate AI',
    image: 'https://images.unsplash.com/photo-1652471943570-f3590a4e52ed?q=80&w=256',
    content:
      "Working with this team was a game-changer. They understood our complex requirements and delivered a web application that's not just functional, but intuitively animated.",
  },
  {
    id: 3,
    name: 'Elena Rodriguez',
    role: 'Marketing Director, Nexus',
    image: 'https://images.unsplash.com/photo-1758691737644-ef8be18256c3?q=80&w=256',
    content:
      'The level of craftsmanship is unmatched. Every hover state, every transition, and every layout feels meticulously planned. Our user engagement has skyrocketed.',
  },
  {
    id: 4,
    name: 'James Carter',
    role: 'CTO, Fintech Solutions',
    image: 'https://images.unsplash.com/photo-1774821171205-4e4b5352666d?q=80&w=256',
    content:
      'A truly outstanding technical partner. The dark mode implementation with those fluid animations is exactly what our fintech app needed to stand out in a crowded market.',
  },
  {
    id: 5,
    name: 'Aisha Thompson',
    role: 'Head of Product, Synergy',
    image: 'https://images.unsplash.com/photo-1762505464553-1f4eb1578f23?q=80&w=256',
    content:
      "They didn't just build a website; they crafted an experience. The bento box grids and asymmetric layouts are visually stunning and perfectly aligned with our brand identity.",
  },
];
const testimonialRowTwo = [
  {
    id: 6,
    name: 'David Park',
    role: 'Design Lead, Quantum',
    image: 'https://images.unsplash.com/photo-1623594675959-02360202d4d6?q=80&w=256',
    content:
      "I've worked with many agencies, but Samarix is different. Their understanding of motion design and how it complements user experience is truly next-level.",
  },
  {
    id: 7,
    name: 'Rachel Kim',
    role: 'VP Marketing, NovaCorp',
    image: 'https://images.unsplash.com/photo-1758600587839-56ba05596c69?q=80&w=256',
    content:
      'The split-grid layouts they implemented brought a completely fresh perspective to our content. Our bounce rate dropped by 40% in the first month alone.',
  },
  {
    id: 8,
    name: 'Michael Torres',
    role: 'Founder, Elevate',
    image: 'https://images.unsplash.com/photo-1651684215020-f7a5b6610f23?q=80&w=256',
    content:
      'They translated our vision into a digital reality faster than we thought possible. The floating pill navigation is a small detail that makes a massive impact.',
  },
  {
    id: 9,
    name: 'Chloe Reynolds',
    role: 'Creative Director, Bloom',
    image: 'https://images.unsplash.com/photo-1600896997793-b8ed3459a17f?q=80&w=256',
    content:
      'The subtle glassmorphism effects and precise 2px border radius across the site create a cohesive, premium feel that our previous site completely lacked.',
  },
  {
    id: 10,
    name: 'Thomas Wright',
    role: 'Director of UX, Horizon',
    image: 'https://images.unsplash.com/photo-1614023342667-6f060e9d1e04?q=80&w=256',
    content:
      "Samarix doesn't just build sites, they engineer scalable frontend architectures. The code quality under the hood is just as beautiful as the frontend.",
  },
];
const createProjectSlug = (title: string) =>
  title
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
const projectDetails = [
  {
    id: 2,
    title: 'Dash Masters',
    image: 'https://advibegroup.com/advibe/public/projects/1755262350_689f2d8ee5a24.jpg',
    detailDescription: 'Samarix developed a custom CMS, mobile app, and responsive website for DashMasters.',
  },
  {
    id: 3,
    title: 'MENA Express',
    image: 'https://advibegroup.com/advibe/public/projects/1755261914_689f2bda4fe14.jpg',
    detailDescription:
      'Samarix successfully developed a modern, user-friendly website, enhancing their online presence and customer engagement.',
  },
  {
    id: 4,
    title: 'Gulf South E-Commerce',
    image: 'https://advibegroup.com/advibe/public/projects/1755261930_689f2bea1abdc.jpg',
    detailDescription:
      'Samarix developed a high-performance e-commerce platform for Gulf South, delivering a seamless shopping experience and boosting online sales.',
  },
  {
    id: 5,
    title: 'AL KHALDIKH - CMS',
    image: 'https://advibegroup.com/advibe/public/projects/1755261957_689f2c051a24a.jpg',
    detailDescription:
      'Samarix developed a secure and scalable CMS for AL KHALDIKH, streamlining operations and enhancing digital content management.',
  },
  {
    id: 6,
    title: 'UIFA ADMIN - CMS',
    image: 'https://advibegroup.com/advibe/public/projects/1755261977_689f2c198b77d.jpg',
    detailDescription:
      'Samarix built a powerful and scalable CMS for UIFA, improving workflow efficiency and enabling seamless digital content management.',
  },
  {
    id: 7,
    title: 'AAA BUILDER LLC - CMS',
    image: 'https://advibegroup.com/advibe/public/projects/1755262000_689f2c308fd3c.jpg',
    detailDescription:
      'Samarix developed a tailored CMS for AAA Builder LLC, streamlining project management and enhancing client communication.',
  },
  {
    id: 8,
    title: 'YICN TEAM - CMS',
    image: 'https://advibegroup.com/advibe/public/projects/1755262021_689f2c45c1449.jpg',
    detailDescription:
      'Samarix built a secure, scalable CMS for YICNTEAM, improving team collaboration and streamlining content management.',
  },
  {
    id: 10,
    title: 'NOOR CAFE',
    image: 'https://advibegroup.com/advibe/public/projects/1755262038_689f2c565ce17.jpg',
    detailDescription:
      'Samarix created a modern website and integrated a POS system for NOOR CAFE, enhancing customer experience and streamlining business operations.',
  },
  {
    id: 11,
    title: 'ROYAL PALM',
    image: 'https://advibegroup.com/advibe/public/projects/1755262053_689f2c6561d30.jpg',
    detailDescription:
      'Samarix delivered a polished digital presence for ROYAL PALM with a refined responsive experience and reliable content workflow.',
  },
  {
    id: 12,
    title: 'Wave Break Design',
    image: 'https://advibegroup.com/advibe/public/projects/1755262071_689f2c7768261.jpg',
    detailDescription:
      'Samarix developed a modern responsive website for Wave Break Design, showcasing their creative work with a smooth user experience.',
  },
  {
    id: 13,
    title: 'DSFR - Service Provider',
    image: 'https://advibegroup.com/advibe/public/projects/1755262088_689f2c8894890.jpg',
    detailDescription:
      'Samarix developed a modern, responsive website for DSFR, boosting their online presence and client engagement.',
  },
  {
    id: 14,
    title: 'HYDRO HOT TUB',
    image: 'https://advibegroup.com/advibe/public/projects/1755262121_689f2ca968ee3.jpg',
    detailDescription:
      'Samarix built a clean, conversion-focused website for HYDRO HOT TUB with strong product presentation and mobile responsiveness.',
  },
  {
    id: 15,
    title: 'REO Management',
    image: 'https://advibegroup.com/advibe/public/projects/1755262143_689f2cbfbddd8.jpg',
    detailDescription:
      'Samarix created a streamlined website for REO Management, improving service discovery and strengthening their digital operations.',
  },
  {
    id: 16,
    title: 'SAM SPORTS UAE',
    image: 'https://advibegroup.com/advibe/public/projects/1755262169_689f2cd995c82.jpg',
    detailDescription:
      'Samarix developed a sports-focused digital platform for SAM SPORTS UAE with fast browsing, clear content structure, and responsive design.',
  },
  {
    id: 17,
    title: 'Female DJ Drops',
    image: 'https://advibegroup.com/advibe/public/projects/1755262186_689f2cea3462d.jpg',
    detailDescription:
      'Samarix crafted a bold digital experience for Female DJ Drops, helping the brand showcase services and drive direct engagement.',
  },
  {
    id: 18,
    title: 'HOME DEPOT IRAQ',
    image: 'https://advibegroup.com/advibe/public/projects/1755262202_689f2cfa110e1.jpg',
    detailDescription:
      'Samarix developed a practical online presence for HOME DEPOT IRAQ with clear navigation and a scalable website foundation.',
  },
  {
    id: 19,
    title: 'SOL DE TABERNO',
    image: 'https://advibegroup.com/advibe/public/projects/1755262218_689f2d0a8360e.jpg',
    detailDescription:
      'Samarix designed a warm, responsive website for SOL DE TABERNO, presenting the venue and brand with polished digital clarity.',
  },
  {
    id: 20,
    title: 'ALMERIA 2 STAY',
    image: 'https://advibegroup.com/advibe/public/projects/1755262233_689f2d19ef981.jpg',
    detailDescription:
      'Samarix created a hospitality-focused website for ALMERIA2STAY, helping visitors explore stays through a smooth responsive interface.',
  },
].map((project, index) => ({
  ...project,
  slug: createProjectSlug(project.title),
  image:
    project.title === 'AAA BUILDER LLC - CMS'
      ? assetImages[11]
      : project.title === 'SAM SPORTS UAE'
        ? assetImages[18]
        : projectPreviewImages[index % projectPreviewImages.length],
  idLabel: `Cap-${project.id}`,
  category: 'Website Templates',
  status: 'Active Artifact',
  clientName: 'Private Disclosure',
  challenge: 'Engineering a high-performance system with seamless integration.',
  techStack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
}));
const archiveProjects = projectDetails.map(({ id, title, image, slug }) => ({ id, title, image, slug }));
const getProjectFallbackIndex = (projectId: number) => {
  const index = projectDetails.findIndex((project) => project.id === projectId);
  return index >= 0 ? index : 0;
};
const getProjectPath = (project: Pick<(typeof projectDetails)[number], 'slug'>) => `/projects/${project.slug}`;
const blogPosts = [
  {
    log: 'LOG-7',
    title: 'AI + SEO: The Future of Online Visibility',
    category: 'SEO Intelligence',
    image: blogPreviewImages[0],
    excerpt: 'How AI-led search systems are reshaping visibility, content strategy, and technical optimization.',
    studioImage: '/Samarix%20Studio%20(1).jpg',
  },
  {
    log: 'LOG-8',
    title: 'Google Ads vs Meta Ads: Which Delivers Better ROI in 2026?',
    category: 'Paid Growth',
    image: blogPreviewImages[1],
    excerpt: 'A practical comparison of intent-led search campaigns and social demand generation.',
    studioImage: '/Samarix%20Studio%20(2).jpg',
  },
  {
    log: 'LOG-9',
    title: 'Top Web Development Trends in 2026 Every Business Should Know',
    category: 'Engineering',
    image: blogPreviewImages[2],
    excerpt: 'The interface, performance, and architecture trends shaping modern web experiences.',
    studioImage: '/Samarix%20Studio%20(3).jpg',
  },
];
const blogDetails = [
  {
    id: 7,
    idLabel: 'Log-7',
    title: 'AI + SEO: The Future of Online Visibility',
    category: 'Strategy',
    date: '2026-04-15',
    readTime: '6 min read',
    image: 'https://advibegroup.com/advibe/public/posts/1755508066_68a2ed62d2dfd.jpg',
    description:
      'Artificial Intelligence is rapidly transforming how digital marketing and SEO strategies are executed, from keyword intelligence to predictive optimization.',
    sections: [
      {
        title: 'Introduction to Artificial Intelligence in SEO',
        body:
          'Artificial Intelligence is rapidly transforming the way digital marketing and SEO strategies are executed. AI-powered SEO tools can analyze large amounts of data, predict search trends, and provide actionable insights that help businesses improve their online visibility.',
      },
      {
        title: 'Applications of AI in the SEO World',
        body:
          'AI is now deeply embedded in SEO practices: keyword research, content optimization, voice search readiness, predictive analytics, and competitor analysis. These innovations save time while delivering more accurate, data-driven strategies.',
      },
      {
        title: 'Future Prospects and Ethical Considerations',
        body:
          'The integration of AI in SEO opens doors for personalized search experiences and real-time optimization. Samarix combines AI-powered tools with human creativity to deliver transparent, ethical, and useful results.',
      },
    ],
  },
  {
    id: 8,
    idLabel: 'Log-8',
    title: 'Google Ads vs Meta Ads: Which Delivers Better ROI in 2026?',
    category: 'Strategy',
    date: '2026-04-15',
    readTime: '6 min read',
    image: 'https://advibegroup.com/advibe/public/posts/1755509200_68a2f1d0759f7.jpg',
    description:
      'A practical comparison of intent-driven Google Ads and social demand generation through Meta Ads for modern digital campaigns.',
    sections: [
      {
        title: 'In-Depth Analysis',
        body:
          "In 2026, businesses face a critical question when planning their digital marketing strategy: Should they invest more in Google Ads or Meta Ads (Facebook & Instagram Ads)? Both platforms dominate online advertising, but each offers unique benefits depending on your goals, budget, and target audience. At Samarix, we help businesses identify the right advertising mix to maximize ROI. Let's dive deep into the differences.",
      },
      {
        title: 'Why Businesses Still Rely on Paid Ads in 2026',
        body:
          'Rising competition: Organic reach is shrinking across all platforms. Faster results: Paid ads deliver instant visibility compared to SEO. Precise targeting: Businesses can reach only the most relevant audience. Scalable budgets: You can start small and scale as ROI grows.',
      },
      {
        title: 'Google Ads in 2026: Search Intent Powerhouse',
        body:
          "Google Ads remains the go-to platform for intent-driven marketing. Users search when they're ready to take action, making Google Ads ideal for conversions.",
      },
      {
        title: 'Key Benefits of Google Ads',
        body:
          'High purchase intent: People search with keywords like "buy gym equipment near me." Variety of formats: Search ads, display ads, YouTube video ads, and shopping ads. Advanced AI optimization: Google AI tools now auto-adjust bids for maximum ROI. Global reach: Perfect for businesses that want to capture demand in multiple markets.\n\nBest For: Businesses selling products/services people actively search for, including eCommerce, local services, SaaS, and B2B.',
      },
      {
        title: 'Meta Ads in 2026: Social Engagement & Brand Building',
        body:
          'Meta (Facebook & Instagram) is unmatched when it comes to building awareness, creating demand, and retargeting audiences. Even if people are not searching for your product, you can still generate interest.',
      },
      {
        title: 'Key Benefits of Meta Ads',
        body:
          'Visual storytelling: Creative ad formats like Reels, Stories, and Carousel Ads. Audience targeting: Interest-based, lookalike audiences, and retargeting. Lower cost per impression (CPM): Reach thousands with a smaller budget. Stronger brand loyalty: Great for building communities around your brand.\n\nBest For: Businesses that rely on visuals, including fashion, beauty, food, lifestyle, and startups building awareness.',
      },
      {
        title: 'ROI Comparison: Google Ads vs Meta Ads',
        body:
          'Google Ads is stronger for high-intent search, B2B, local services, and direct lead generation. Meta Ads is stronger for visual storytelling, awareness, retargeting, and consumer lifestyle brands. The best ROI usually comes from matching the channel to the buyer intent and campaign goal.',
      },
      {
        title: 'How to Decide?',
        body:
          'If your audience is actively searching, Google Ads usually gives better ROI. If your audience needs inspiration, Meta Ads creates demand. If you want balance, use both for full-funnel coverage across awareness and intent.',
      },
      {
        title: 'How Samarix Helps You Maximize ROI',
        body:
          'At Samarix, we specialize in Google Ads and Meta Ads management, helping businesses choose the right mix and optimize campaigns for maximum results.\n\n- Tailored campaign strategies\n\n- Advanced keyword and audience research\n\n- Conversion-focused ad creatives\n\n- Continuous tracking and reporting',
      },
      {
        title: 'Final Thoughts',
        body:
          "In 2026, there's no single winner between Google Ads vs Meta Ads. The best ROI comes from aligning your platform choice with your business model. Whether you want immediate leads or long-term brand growth, Samarix can help you dominate your industry with smart ad strategies.\n\nReady to maximize your ROI? Explore Samarix Digital Marketing Services and start your winning campaign today!",
      },
    ],
  },
  {
    id: 9,
    idLabel: 'Log-9',
    title: 'Top Web Development Trends in 2026 Every Business Should Know',
    category: 'Strategy',
    date: '2026-04-15',
    readTime: '6 min read',
    image: 'https://advibegroup.com/advibe/public/posts/1755518884_68a317a4d7b0c.jpg',
    description:
      'From AI-powered websites to PWAs, voice search, cybersecurity, and motion UI, web development keeps reshaping how businesses grow online.',
    sections: [
      {
        title: 'In-Depth Analysis',
        body:
          "In 2026, web development continues to evolve at lightning speed, shaping how businesses connect with their customers and how users experience the digital world. From AI-driven personalization to next-level cybersecurity, the trends this year are not just technological upgrades; they're essential strategies for businesses that want to stay competitive online.",
      },
      {
        title: 'AI-Powered Web Development',
        body:
          "Artificial Intelligence has moved beyond being a trend; it's now the backbone of modern websites. Businesses are using AI for chatbots, customer support automation, personalized content delivery, and data-driven decision-making. Websites in 2026 are expected to adapt dynamically to user behavior, offering personalized recommendations and experiences that drive engagement and sales.",
      },
      {
        title: 'Progressive Web Apps (PWAs)',
        body:
          'PWAs continue to dominate the web landscape because they combine the best of both worlds: the accessibility of websites and the functionality of mobile apps. With faster loading speeds, offline usability, and smooth performance, PWAs provide businesses with an affordable and highly engaging way to reach customers across multiple devices without requiring separate mobile app development.',
      },
      {
        title: 'Voice Search Optimization',
        body:
          'As smart devices and virtual assistants become more popular, voice search is transforming the way users interact with websites. Businesses in 2025 must optimize their websites for conversational queries and natural language patterns. Websites that incorporate voice-friendly content will have a higher chance of capturing organic search traffic and reaching customers more effectively.',
      },
      {
        title: 'Cybersecurity and Data Protection',
        body:
          "With rising cyber threats, cybersecurity is no longer optional; it's a priority. Users demand safer browsing experiences, and businesses are expected to implement strong data protection strategies, SSL encryption, two-factor authentication, and compliance with global data privacy regulations. A secure website not only builds customer trust but also improves search engine rankings.",
      },
      {
        title: 'Low-Code and No-Code Development',
        body:
          'Low-code and no-code platforms are empowering businesses to launch websites faster and with less technical dependency. In 2026, even non-technical users can design professional websites using drag-and-drop interfaces. This trend is accelerating digital transformation for startups and SMEs, allowing them to save both time and money.',
      },
      {
        title: 'Motion UI and Advanced User Experiences',
        body:
          'Modern users expect interactive, visually appealing websites that engage them instantly. Motion UI, animations, transitions, and dynamic elements make websites more interactive and memorable. Businesses using motion design in 2026 are creating digital experiences that stand out and leave a lasting impression on visitors.',
      },
      {
        title: 'The Role of Web Development in Business Success',
        body:
          "In a highly competitive digital marketplace, businesses can't afford outdated websites. Staying ahead with the latest web development trends not only ensures a better user experience but also builds credibility, trust, and stronger customer relationships.\n\nAt Samarix, we specialize in creating innovative, secure, and future-ready websites that help businesses grow. Our web development services integrate the latest technologies to ensure your digital presence is modern, scalable, and results-driven.\n\nReady to upgrade your website for 2026? Explore our Web Development Services and take the first step toward digital success.",
      },
    ],
  },
].map((post, index) => ({
  ...post,
  image: blogPreviewImages[index % blogPreviewImages.length] ?? post.image,
}));

function getInitialPage(): Page {
  const path = window.location.pathname.toLowerCase();
  if (path.includes('contact')) return 'contact';
  if (path.includes('about')) return 'about';
  if (/\/projects\/[^/]+/.test(path)) return 'projectDetail';
  if (path.includes('projects')) return 'projects';
  if (path.includes('services')) return 'services';
  if (path.includes('terms')) return 'terms';
  if (path.includes('privacy')) return 'privacy';
  if (/\/blog\/\d+/.test(path)) return 'blogDetail';
  if (path.includes('blog')) return 'blog';
  return 'home';
}

function BackgroundVideo({ overlay = 0.55 }: { overlay?: number }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = heroVideoUrl;
      return;
    }

    if (!Hls.isSupported()) return;

    const hls = new Hls({ enableWorker: true });
    hls.loadSource(heroVideoUrl);
    hls.attachMedia(video);

    return () => {
      hls.destroy();
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <video
        ref={videoRef}
        className="h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-[#0b0b0b]" style={{ opacity: overlay }} />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0b0b0b]/20 to-[#0b0b0b]" />
    </div>
  );
}

function Logo({ compact = false, onNavigate }: { compact?: boolean; onNavigate?: (page: Page) => void }) {
  return (
    <a
      href="/"
      onClick={(event) => {
        if (!onNavigate) return;
        event.preventDefault();
        navigateToPage(onNavigate, 'home', pagePaths.home);
      }}
      className="flex shrink-0 items-center"
      aria-label="Samarix home"
    >
      <img
        src="/assets/samarix_logo.png"
        alt="Samarix"
        className={`navbar-logo ${compact ? 'h-[30px]' : 'h-[38px] max-sm:h-[31px]'} w-auto object-contain`}
      />
    </a>
  );
}

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function CaseStudyArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-[13px] w-[13px]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 17 17 7" />
      <path d="M9 7h8v8" />
    </svg>
  );
}

function ClockMetaIcon() {
  return (
    <svg aria-hidden="true" className="h-[14px] w-[14px]" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="8.2" stroke="currentColor" strokeWidth="1.9" />
      <path d="M12 7.5v5l3.2 2" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BookmarkMetaIcon() {
  return (
    <svg aria-hidden="true" className="h-[14px] w-[14px]" viewBox="0 0 24 24" fill="none">
      <path d="M8 5.2h8a1.4 1.4 0 0 1 1.4 1.4v12.2L12 15.5l-5.4 3.3V6.6A1.4 1.4 0 0 1 8 5.2Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
    </svg>
  );
}

function ShareNodeIcon() {
  return (
    <svg aria-hidden="true" className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none">
      <circle cx="17" cy="6.8" r="2.2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="7" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17" cy="17.2" r="2.2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9.1 11 14.9 8M9.1 13l5.8 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function NextProjectArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="project-next-arrow-svg"
      viewBox="0 0 42 42"
      fill="none"
      stroke="currentColor"
      strokeWidth="4.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 21h24" />
      <path d="M22 10 33 21 22 32" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg aria-hidden="true" className="h-2.5 w-2.5 text-white" viewBox="0 0 24 24" fill="none">
      <path d="m6 12 4 4 8-8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function UploadIcon() {
  return (
    <svg aria-hidden="true" className="h-6 w-6" viewBox="0 0 24 24" fill="none">
      <path d="M12 16V8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="m8.5 11.5 3.5-3.5 3.5 3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 18.5H6a3.5 3.5 0 0 1 0-7 5.5 5.5 0 0 1 10.8-1.3A4.2 4.2 0 0 1 18 18.5h-1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function MiniIcon({ type }: { type: 'artifact' | 'class' | 'client' | 'status' }) {
  if (type === 'artifact') {
    return (
      <svg aria-hidden="true" className="project-meta-icon" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 5.2 16.75 7.3v4.55c0 3.15-1.9 4.82-4.75 6.05-2.85-1.23-4.75-2.9-4.75-6.05V7.3L12 5.2Z"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (type === 'class') {
    return (
      <svg aria-hidden="true" className="project-meta-icon" viewBox="0 0 24 24" fill="none">
        <rect x="6.65" y="6.65" width="10.7" height="10.7" rx="1.2" stroke="currentColor" strokeWidth="1.7" />
        <rect x="9.75" y="9.75" width="4.5" height="4.5" rx=".55" stroke="currentColor" strokeWidth="1.45" />
        <path d="M9.1 4.35v2.3M12 4.35v2.3M14.9 4.35v2.3M9.1 17.35v2.3M12 17.35v2.3M14.9 17.35v2.3" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" />
        <path d="M4.35 9.1h2.3M4.35 12h2.3M4.35 14.9h2.3M17.35 9.1h2.3M17.35 12h2.3M17.35 14.9h2.3" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === 'client') {
    return (
      <svg aria-hidden="true" className="project-meta-icon" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="7.15" stroke="currentColor" strokeWidth="1.8" />
        <path d="M4.85 12h14.3M12 4.85c2.05 2.18 3.08 4.57 3.08 7.15S14.05 16.97 12 19.15C9.95 16.97 8.92 14.58 8.92 12S9.95 7.03 12 4.85Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" className="project-meta-icon" viewBox="0 0 24 24" fill="none">
      <path d="M4.55 13.05h3.3l1.5-5.25 2.65 9.25 1.85-6.28 1.35 2.28h4.3" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ServiceIllustration({ index }: { index: number }) {
  if (index > 5) return null;

  if (index === 4) {
    return (
      <svg viewBox="0 0 76 62" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="creativePanel" x1="8" y1="12" x2="70" y2="58">
            <stop stopColor="rgba(255,255,255,.07)" />
            <stop offset="1" stopColor="rgba(255,255,255,.016)" />
          </linearGradient>
          <radialGradient id="creativeMainGlow" cx="58%" cy="54%" r="65%">
            <stop stopColor="rgba(255,255,255,.12)" />
            <stop offset="1" stopColor="rgba(255,255,255,.035)" />
          </radialGradient>
        </defs>
        <rect x="8.5" y="15.5" width="62" height="41" rx="3.5" fill="url(#creativePanel)" stroke="white" strokeOpacity=".09" />
        <rect x="13" y="20" width="48" height="6" rx="2" fill="white" fillOpacity=".035" />
        <rect x="13" y="30" width="32" height="25" rx="3" fill="url(#creativeMainGlow)" />
        <rect x="48" y="30" width="17" height="12" rx="2.5" fill="white" fillOpacity=".035" />
        <rect x="48" y="45" width="17" height="10" rx="2.5" fill="white" fillOpacity=".03" />
        <path d="M14 23h35" stroke="white" strokeOpacity=".038" strokeLinecap="round" />
        <path d="M14 58h18" stroke="white" strokeOpacity=".105" strokeLinecap="round" />
        <rect x="58.5" y="9.5" width="17" height="8" rx="1.5" fill="#f37022" fillOpacity=".18" stroke="#f37022" strokeOpacity=".58" />
        <circle cx="62.5" cy="13.5" r="1.05" fill="#f37022" fillOpacity=".92" />
        <path d="M66 13.5h6.5" stroke="white" strokeOpacity=".46" strokeWidth="1.1" strokeLinecap="round" />
      </svg>
    );
  }

  if (index === 5) {
    return (
      <svg viewBox="0 0 112 86" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="graphicPanel" x1="6" y1="6" x2="104" y2="72">
            <stop stopColor="rgba(255,255,255,.08)" />
            <stop offset=".56" stopColor="rgba(255,255,255,.038)" />
            <stop offset="1" stopColor="rgba(255,255,255,.016)" />
          </linearGradient>
          <radialGradient id="graphicKnob" cx="32%" cy="28%" r="74%">
            <stop stopColor="#ffbd82" />
            <stop offset=".42" stopColor="#f37022" stopOpacity=".98" />
            <stop offset="1" stopColor="#f37022" stopOpacity=".06" />
          </radialGradient>
          <radialGradient id="graphicGaugeGlow" cx="50%" cy="50%" r="70%">
            <stop stopColor="#f37022" stopOpacity=".24" />
            <stop offset="1" stopColor="#f37022" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect x="5.5" y="5.5" width="99" height="72" rx="7" fill="url(#graphicPanel)" stroke="white" strokeOpacity=".15" />
        <path d="M14.5 15.7h39.5M14.5 22.5h24" stroke="white" strokeOpacity=".64" strokeWidth="3.2" strokeLinecap="round" />

        <g className="graphic-list">
          <rect x="14.5" y="33.1" width="4.6" height="4.6" rx="1" fill="#f37022" fillOpacity=".86" />
          <path d="M24.5 35.4h28" stroke="white" strokeOpacity=".21" strokeWidth="2.05" strokeLinecap="round" />
          <rect x="14.5" y="43.2" width="4.6" height="4.6" rx="1" fill="white" fillOpacity=".08" />
          <path d="M24.5 45.5h35.5" stroke="white" strokeOpacity=".17" strokeWidth="2.05" strokeLinecap="round" />
          <rect x="14.5" y="53.4" width="4.6" height="4.6" rx="1" fill="white" fillOpacity=".07" />
          <path d="M24.5 55.7h23" stroke="white" strokeOpacity=".15" strokeWidth="2.05" strokeLinecap="round" />
        </g>

        <g className="graphic-gauge">
          <circle cx="78.2" cy="36" r="26.8" fill="url(#graphicGaugeGlow)" />
          <circle cx="78.2" cy="36" r="21.5" fill="none" stroke="white" strokeOpacity=".052" strokeWidth="1.1" />
          <circle cx="78.2" cy="36" r="15.2" fill="none" stroke="white" strokeOpacity=".072" strokeWidth="1.05" />
          <path className="graphic-gauge-arc" d="M56.9 39.1A21.5 21.5 0 0 0 94.7 49.8" stroke="#f37022" strokeOpacity=".88" strokeWidth="3.5" strokeLinecap="round" />
          <path className="graphic-gauge-arc graphic-gauge-arc-short" d="M95.8 27.3A21.5 21.5 0 0 1 97.8 41.6" stroke="#f37022" strokeOpacity=".92" strokeWidth="3.5" strokeLinecap="round" />
          <circle className="graphic-gauge-dot" cx="78.2" cy="36" r="3.1" fill="#f37022" />
          <circle className="graphic-gauge-pulse" cx="78.2" cy="36" r="7.1" fill="none" stroke="#f37022" strokeOpacity=".11" strokeWidth="1" />
        </g>

        <g className="graphic-control">
          <rect x="27" y="63" width="55" height="17.2" rx="4.5" fill="white" fillOpacity=".055" stroke="white" strokeOpacity=".055" />
          <rect x="32" y="68" width="9" height="10.8" rx="2" fill="#f37022" />
          <path d="M47 68.9h29" stroke="white" strokeOpacity=".3" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M47 74.2h17" stroke="white" strokeOpacity=".18" strokeWidth="1.65" strokeLinecap="round" />
          <circle className="graphic-knob" cx="80" cy="65.2" r="9.3" fill="url(#graphicKnob)" />
          <circle cx="80" cy="65.2" r="3.1" fill="#ffc08c" fillOpacity=".5" />
        </g>
      </svg>
    );
  }

  const variant = index % 4;

  if (variant === 0) {
    return (
      <svg className="service-svg service-svg-radar" viewBox="0 0 320 240" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="radarCardGrad" x1="24" y1="17" x2="286" y2="229">
            <stop stopColor="#2b2926" />
            <stop offset=".58" stopColor="#1b1b1a" />
            <stop offset="1" stopColor="#111211" />
          </linearGradient>
          <radialGradient id="radarWarmGlow" cx="58%" cy="13%" r="78%">
            <stop offset="0" stopColor="#f37022" stopOpacity=".26" />
            <stop offset=".48" stopColor="#f37022" stopOpacity=".1" />
            <stop offset="1" stopColor="#f37022" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="radarSweepGrad" x1="120" y1="38" x2="262" y2="112">
            <stop stopColor="#f37022" stopOpacity=".26" />
            <stop offset=".52" stopColor="#f37022" stopOpacity=".17" />
            <stop offset="1" stopColor="#f37022" stopOpacity=".03" />
          </linearGradient>
          <filter id="radarSoftGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <clipPath id="radarPanelClip">
            <rect x="3" y="3" width="314" height="234" rx="13" />
          </clipPath>
          <clipPath id="radarUpperClip">
            <rect x="0" y="0" width="320" height="112" />
          </clipPath>
          <clipPath id="radarLowerFade">
            <rect x="0" y="112" width="320" height="128" />
          </clipPath>
          <mask id="radarSweepMask">
            <rect width="320" height="240" fill="black" />
            <circle cx="162" cy="142" r="128" fill="white" />
          </mask>
          <linearGradient id="radarNeedleGrad" x1="162" y1="142" x2="258" y2="33">
            <stop stopColor="#f37022" stopOpacity=".96" />
            <stop offset="1" stopColor="#ff8a2c" stopOpacity=".92" />
          </linearGradient>
        </defs>
        <rect x="3" y="3" width="314" height="234" rx="13" fill="url(#radarCardGrad)" stroke="white" strokeOpacity=".08" />
        <g clipPath="url(#radarPanelClip)">
          <rect width="320" height="240" fill="url(#radarWarmGlow)" />
          <path d="M0 112H320" stroke="white" strokeOpacity=".026" />
          <g clipPath="url(#radarLowerFade)">
            <rect y="112" width="320" height="128" fill="#101111" fillOpacity=".18" />
          </g>
          <g className="service-radar-sweep" mask="url(#radarSweepMask)">
            <path d="M162 142L110 32C158 8 211 11 254 34L162 142Z" fill="url(#radarSweepGrad)" />
            <path d="M162 142L254 34" stroke="#f37022" strokeOpacity=".22" strokeWidth="1.3" />
          </g>
          <g clipPath="url(#radarUpperClip)" opacity=".72">
            <circle cx="162" cy="142" r="128" stroke="white" strokeOpacity=".075" strokeWidth="1.2" strokeDasharray="6 7" />
          </g>
        </g>
        <g className="service-radar-core">
          <path d="M55 142H307M162 34V234" stroke="white" strokeOpacity=".07" strokeWidth="1.1" />
          <circle cx="162" cy="142" r="80" fill="none" stroke="white" strokeOpacity=".11" strokeWidth="1.3" />
          <circle cx="162" cy="142" r="48" fill="none" stroke="white" strokeOpacity=".16" strokeWidth="1.3" />
          <circle cx="162" cy="142" r="128" fill="none" stroke="white" strokeOpacity=".045" strokeWidth="1.1" strokeDasharray="7 7" />
          <line className="service-radar-needle-line" x1="162" y1="142" x2="252" y2="33" stroke="url(#radarNeedleGrad)" strokeWidth="2" strokeLinecap="round" filter="url(#radarSoftGlow)" />
          <circle cx="209" cy="86" r="3.2" fill="white" fillOpacity=".55" />
          <circle cx="136" cy="111" r="3.8" fill="white" fillOpacity=".6" />
          <circle className="service-radar-target" cx="232" cy="87" r="5.2" fill="#191918" stroke="white" strokeOpacity=".95" strokeWidth="3" />
          <circle className="service-radar-pulse" cx="232" cy="87" r="9.5" fill="none" stroke="#f37022" strokeOpacity=".26" strokeWidth="1.3" />
          <circle cx="162" cy="142" r="2.5" fill="#f37022" fillOpacity=".72" />
        </g>
      </svg>
    );
  }

  if (variant === 1) {
    return (
      <svg className="service-svg service-svg-web" viewBox="0 0 400 400" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="smallGlow4" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.15)" />
            <stop offset="100%" stopColor="rgba(10, 10, 10, 0)" />
          </radialGradient>
          <linearGradient id="smallCardGrad4" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.1)" />
            <stop offset="100%" stopColor="rgba(255, 255, 255, 0.02)" />
          </linearGradient>
          <linearGradient id="smallBorderGrad4" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.4)" />
            <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
          </linearGradient>
        </defs>
        <circle cx="200" cy="200" r="140" fill="url(#smallGlow4)" />
        <g className="service-web-card service-web-alt" transform="translate(60, 60) rotate(-15)">
          <rect width="80" height="50" rx="10" fill="url(#smallCardGrad4)" stroke="url(#smallBorderGrad4)" strokeWidth="1" />
          <text x="25" y="30" fill="rgba(255,255,255,0.6)" fontSize="14" fontFamily="sans-serif">Alt</text>
        </g>
        <g className="service-web-card service-web-phone" transform="translate(130, 40)">
          <rect width="140" height="240" rx="20" fill="url(#smallCardGrad4)" stroke="url(#smallBorderGrad4)" strokeWidth="1.5" />
          <rect x="25" y="25" width="90" height="40" rx="10" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" />
          <rect x="40" y="42" width="60" height="6" rx="3" fill="#F37022" opacity=".8" />
          <rect x="25" y="80" width="90" height="130" rx="12" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.05)" />
          <circle cx="70" cy="140" r="24" fill="rgba(255,255,255,0.08)" />
          <path d="M 62 140 L 78 140 M 70 132 L 70 148" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        </g>
        <g className="service-web-card service-web-f4" transform="translate(240, 240) rotate(15)">
          <rect width="70" height="40" rx="8" fill="url(#smallCardGrad4)" stroke="url(#smallBorderGrad4)" strokeWidth="1" />
          <text x="25" y="25" fill="rgba(255,255,255,0.6)" fontSize="12" fontFamily="sans-serif">F4</text>
        </g>
        <g className="service-web-card service-web-list" transform="translate(40, 180)">
          <rect width="110" height="70" rx="12" fill="url(#smallCardGrad4)" stroke="url(#smallBorderGrad4)" strokeWidth="1" />
          <rect x="15" y="20" width="50" height="8" rx="4" fill="rgba(255,255,255,0.2)" />
          <rect x="15" y="40" width="80" height="6" rx="3" fill="rgba(255,255,255,0.08)" />
          <rect x="15" y="55" width="60" height="6" rx="3" fill="rgba(255,255,255,0.08)" />
        </g>
      </svg>
    );
  }

  if (variant === 2) {
    return (
      <svg className="service-svg service-svg-marketing" viewBox="0 0 400 400" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="smallGlow5" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.15)" />
            <stop offset="100%" stopColor="rgba(10, 10, 10, 0)" />
          </radialGradient>
          <linearGradient id="smallCardGrad5" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.08)" />
            <stop offset="100%" stopColor="rgba(255, 255, 255, 0.01)" />
          </linearGradient>
          <linearGradient id="smallBorderGrad5" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.4)" />
            <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
          </linearGradient>
        </defs>
        <circle cx="200" cy="200" r="150" fill="url(#smallGlow5)" />
        <rect className="service-marketing-back" x="50" y="60" width="220" height="150" rx="16" fill="url(#smallCardGrad5)" stroke="url(#smallBorderGrad5)" strokeWidth="1" opacity=".6" />
        <rect className="service-marketing-front" x="90" y="100" width="260" height="180" rx="16" fill="url(#smallCardGrad5)" stroke="url(#smallBorderGrad5)" strokeWidth="1.5" />
        <circle cx="140" cy="150" r="24" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        <rect x="180" y="135" width="120" height="12" rx="6" fill="rgba(255,255,255,0.15)" />
        <rect x="180" y="160" width="80" height="8" rx="4" fill="rgba(255,255,255,0.08)" />
        <rect x="115" y="200" width="210" height="50" rx="12" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.05)" />
        <rect x="130" y="280" width="100" height="40" rx="20" fill="rgba(255,255,255,0.1)" stroke="url(#smallBorderGrad5)" strokeWidth="1" />
        <rect x="155" y="296" width="50" height="8" rx="4" fill="#fff" />
      </svg>
    );
  }

  return (
      <svg className="service-svg service-svg-mobile" viewBox="0 0 400 400" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="smallGlow6" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(243, 112, 34, 0.2)" />
          <stop offset="100%" stopColor="rgba(10, 10, 10, 0)" />
        </radialGradient>
        <linearGradient id="smallCardGrad6" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(255, 255, 255, 0.12)" />
          <stop offset="100%" stopColor="rgba(255, 255, 255, 0.02)" />
        </linearGradient>
      </defs>
      <circle cx="200" cy="200" r="140" fill="url(#smallGlow6)" />
      <rect className="service-mobile-panel" x="80" y="80" width="240" height="240" rx="20" fill="url(#smallCardGrad6)" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
      <path d="M 140 100 L 140 300 M 200 100 L 200 300 M 260 100 L 260 300" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
      <path d="M 100 140 L 300 140 M 100 200 L 300 200 M 100 260 L 300 260" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
      <path className="service-mobile-curve-mini" d="M 100 140 C 180 140, 160 260, 260 200" fill="none" stroke="#F37022" strokeWidth="4" />
      <line x1="100" y1="140" x2="160" y2="100" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="160" cy="100" r="4" fill="#fff" />
      <line x1="260" y1="200" x2="200" y2="280" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="200" cy="280" r="4" fill="#fff" />
      <rect x="94" y="134" width="12" height="12" fill="#fff" />
      <rect x="254" y="194" width="12" height="12" fill="#fff" />
    </svg>
  );
}

function WhatsappIcon() {
  return (
    <svg aria-hidden="true" className="h-7 w-7" viewBox="0 0 32 32" fill="none">
      <path
        d="M25.4 6.5A13 13 0 0 0 5.2 22.1L4 28l6-1.2A13 13 0 0 0 25.4 6.5Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M11.5 10.6c-.4.2-1.3 1.1-1.3 2.8 0 1.7 1.2 3.3 1.4 3.6.2.2 2.4 3.8 5.9 5.1 2.9 1.1 3.5.9 4.2.8.6-.1 2-1 2.3-1.9.3-.9.3-1.7.2-1.9-.1-.2-.3-.3-.7-.5l-2.3-1.1c-.3-.1-.6-.2-.8.2-.2.3-.9 1.1-1.1 1.4-.2.2-.4.3-.8.1-.4-.2-1.5-.6-2.9-1.8a10.7 10.7 0 0 1-2-2.5c-.2-.4 0-.6.1-.8l.6-.7c.2-.2.2-.4.3-.6.1-.2.1-.5 0-.7l-1-2.4c-.3-.6-.6-.6-.8-.6h-.7c-.2 0-.5.1-.8.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

function FloatingWhatsappButton() {
  return (
    <a href={WHATSAPP_URL} aria-label="Chat on WhatsApp" className={floatingWhatsappClass}>
      <WhatsappIcon />
    </a>
  );
}

function SocialIcon({ type }: { type: 'facebook' | 'instagram' | 'linkedin' }) {
  if (type === 'facebook') {
    return (
      <svg aria-hidden="true" className="h-[13px] w-[13px]" viewBox="0 0 320 512" fill="currentColor">
        <path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0C152.14 0 104.11 44.38 104.11 124.72v70.62H22.89V288h81.22v224h100.34V288z" />
      </svg>
    );
  }

  if (type === 'instagram') {
    return (
      <svg aria-hidden="true" className="h-[13px] w-[13px]" viewBox="0 0 448 512" fill="currentColor">
        <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9S352.4 35.1 316.5 33.4c-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1S3.2 127.5 1.5 163.4c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.5 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2s34.5-58 36.2-93.9c2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" className="h-[13px] w-[13px]" viewBox="0 0 448 512" fill="currentColor">
      <path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z" />
    </svg>
  );
}

function Header({
  onNavigate,
  compact = false,
  blog = false,
}: {
  onNavigate: (page: Page) => void;
  compact?: boolean;
  blog?: boolean;
}) {
  const isCompact = compact || blog;
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (page: Page, path: string) => {
    setMenuOpen(false);
    navigateToPage(onNavigate, page, path);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-[18px] max-sm:pt-3">
      <ScrollProgressBar />
      <nav
        className={`navbar-glass relative mx-auto flex w-full items-center justify-between rounded-full py-0 ${
          isCompact
            ? `${blog ? 'h-[70px] max-w-[1140px] pl-[42px] pr-[18px]' : 'h-[60px] max-w-[900px] pl-[36px] pr-[12px]'} max-sm:h-[58px] max-sm:max-w-full max-sm:px-[18px]`
            : 'h-[62px] max-w-[920px] pl-[38px] pr-[12px] max-sm:h-[60px] max-sm:max-w-full max-sm:px-[18px]'
        }`}
      >
        <Logo compact={isCompact} onNavigate={onNavigate} />
        <div
          className={`hidden items-center font-medium text-[#c7c7cb] lg:flex ${
            isCompact ? `${blog ? 'gap-[42px] text-[14px]' : 'gap-[36px] text-[9px]'}` : 'gap-[38px] text-[9px]'
          }`}
        >
          {navItems.map((item) => (
            <a
              key={item}
              href={navTargets[item].path}
              onClick={(event) => {
                event.preventDefault();
                const target = navTargets[item];
                handleNav(target.page, target.path);
              }}
              className="nav-link-glow transition-colors duration-200 hover:text-samarix"
            >
              {item}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          onClick={(event) => {
            event.preventDefault();
            handleNav('contact', pagePaths.contact);
          }}
          className={`lets-talk-btn hidden shrink-0 items-center rounded-full bg-samarix font-extrabold text-white shadow-[inset_0_-1px_0_rgba(0,0,0,0.16)] transition duration-200 hover:scale-105 hover:bg-[#ff863e] active:scale-95 sm:flex ${
            isCompact
              ? `${blog ? 'h-[48px] gap-[8px] px-[30px] text-[14px]' : 'h-[44px] gap-[8px] px-[26px] text-[13px]'} max-sm:h-[42px] max-sm:px-5 max-sm:text-[14px]`
              : 'h-[46px] gap-[8px] px-[28px] text-[13px] max-sm:h-[42px] max-sm:px-5 max-sm:text-[14px]'
          }`}
        >
          Let's Talk
          <ArrowIcon />
        </a>
        <button
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className="mobile-menu-toggle grid h-11 w-11 shrink-0 place-items-center rounded-none border-0 bg-transparent text-white transition hover:text-samarix lg:hidden"
        >
          <span className="relative block h-[14px] w-[18px]" aria-hidden="true">
            <span className={`absolute left-0 h-[2px] w-full rounded-full bg-current transition ${menuOpen ? 'top-[6px] rotate-45' : 'top-0'}`} />
            <span className={`absolute left-0 top-[6px] h-[2px] w-full rounded-full bg-current transition ${menuOpen ? 'opacity-0' : 'opacity-100'}`} />
            <span className={`absolute left-0 h-[2px] w-full rounded-full bg-current transition ${menuOpen ? 'top-[6px] -rotate-45' : 'top-[12px]'}`} />
          </span>
        </button>
        <div
          className={`mobile-nav-panel absolute left-0 right-0 top-[calc(100%+10px)] overflow-hidden rounded-[10px] border border-white/10 bg-[#050505] shadow-[0_24px_70px_rgba(0,0,0,0.72)] transition-all duration-300 lg:hidden ${
            menuOpen ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none -translate-y-3 opacity-0'
          }`}
        >
          <div className="grid gap-1 bg-[#050505] p-4">
            {navItems.map((item) => (
              <a
                key={item}
                href={navTargets[item].path}
                onClick={(event) => {
                  event.preventDefault();
                  const target = navTargets[item];
                  handleNav(target.page, target.path);
                }}
                className="rounded-none bg-transparent px-4 py-3 text-[14px] font-bold text-white/86 transition hover:bg-[#111] hover:text-samarix"
              >
                {item}
              </a>
            ))}
            <a
              href={pagePaths.contact}
              onClick={(event) => {
                event.preventDefault();
                handleNav('contact', pagePaths.contact);
              }}
              className="mt-2 flex items-center justify-center gap-2 rounded-[14px] bg-samarix px-4 py-3 text-[14px] font-extrabold text-white"
            >
              Let's Talk
              <ArrowIcon />
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}

function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollHeight > 0 ? Math.min(1, scrollTop / scrollHeight) : 0);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return <span className="scroll-progress-bar" style={{ transform: `scaleX(${progress})` }} />;
}

function PageTransitionOverlay({ active, phase }: { active: boolean; phase: 'idle' | 'cover' | 'reveal' }) {
  return (
    <div className={`page-transition-wipe ${active ? 'is-active' : ''} is-${phase}`} aria-hidden="true">
      <span className="page-transition-panel page-transition-panel-top" />
      <span className="page-transition-panel page-transition-panel-bottom" />
    </div>
  );
}

function ImagePlaceholder() {
  return (
    <svg aria-hidden="true" className="h-16 w-16 text-[#8f8f8f]" viewBox="0 0 64 64" fill="none">
      <rect x="9" y="8" width="46" height="48" rx="4" stroke="currentColor" strokeWidth="4" />
      <path d="M13 47 26 34l12 12 7-7 10 10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="43" cy="22" r="6" stroke="currentColor" strokeWidth="4" />
    </svg>
  );
}

function AnimatedBrandStat({ value, label, index, total }: { value: string; label: string; index: number; total: number }) {
  const statRef = useRef<HTMLDivElement | null>(null);
  const [displayValue, setDisplayValue] = useState(0);
  const targetValue = Number.parseInt(value, 10);
  const suffix = value.replace(/[\d,.]/g, '');
  const statNumberStyle = {
    color: '#ff7a1f',
    WebkitTextFillColor: '#ff7a1f',
    fontFamily: 'Inter, "Open Sans", ui-sans-serif, system-ui, sans-serif',
    fontSize: 'clamp(44px, 4.2vw, 62px)',
    fontWeight: 900,
    letterSpacing: '-0.045em',
    lineHeight: 1,
    textShadow: '0 0 16px rgba(255,122,31,0.22)',
  } satisfies CSSProperties;
  const statLabelStyle = {
    color: 'rgba(255,255,255,0.46)',
    WebkitTextFillColor: 'rgba(255,255,255,0.46)',
    fontFamily: 'Inter, "Open Sans", ui-sans-serif, system-ui, sans-serif',
    fontSize: 'clamp(12px, 0.95vw, 14px)',
    fontWeight: 700,
    letterSpacing: '0',
    lineHeight: 1.2,
    whiteSpace: 'nowrap',
  } satisfies CSSProperties;

  useEffect(() => {
    const element = statRef.current;
    if (!element || Number.isNaN(targetValue)) return;

    let animationFrame = 0;
    let startTime = 0;
    let startDelay = 0;
    let hasAnimated = false;

    const resetAnimation = () => {
      window.clearTimeout(startDelay);
      cancelAnimationFrame(animationFrame);
      startTime = 0;
      hasAnimated = false;
      setDisplayValue(0);
    };

    const animate = (time: number) => {
      if (!startTime) startTime = time;

      const duration = 2200;
      const progress = Math.min((time - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setDisplayValue(Math.round(targetValue * easedProgress));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.06) {
          resetAnimation();
          return;
        }

        if (entry.intersectionRatio < 0.16 || hasAnimated) return;

        hasAnimated = true;
        resetAnimation();
        hasAnimated = true;
        startDelay = window.setTimeout(() => {
          animationFrame = requestAnimationFrame(animate);
        }, index * 220);
      },
      { threshold: [0, 0.06, 0.16, 0.45, 0.75], rootMargin: '0px 0px -4% 0px' },
    );

    observer.observe(element);

    return () => {
      resetAnimation();
      observer.disconnect();
    };
  }, [index, targetValue]);

  return (
    <div
      ref={statRef}
      className={`home-stat-item flex flex-1 flex-col items-center justify-center p-8 text-center ${
        index === total - 1 ? '' : 'border-b border-white/[0.08] md:border-b-0 md:border-r'
      }`}
      aria-label={`${value} ${label}`}
    >
      <span className="home-stat-number mb-1 text-[2.5rem] font-semibold leading-none tracking-tight text-samarix lg:text-[3rem]" style={statNumberStyle}>
        <span className={`home-stat-digits${index === total - 1 ? ' home-stat-digits-spaced' : ''}`}>
          {String(displayValue)
            .split('')
            .map((digit, digitIndex) => (
              <span className="home-stat-digit" key={`${digit}-${digitIndex}`}>
                {digit}
              </span>
            ))}
        </span>
        {suffix ? (
          <span
            className="home-stat-suffix"
            style={{
              display: 'inline-block',
              fontSize: '1em',
              fontWeight: 900,
              lineHeight: 1,
              marginLeft: 2,
              transform: 'none',
              transformOrigin: 'left center',
            }}
          >
            {suffix}
          </span>
        ) : null}
      </span>
      <span className="home-stat-label mt-1 text-[13px] leading-[1.4] text-white/50" style={statLabelStyle}>
        {label}
      </span>
    </div>
  );
}

function AboutSection() {
  return (
    <section id="about" className="relative flex min-h-[80vh] w-full items-center overflow-hidden bg-ink py-8 lg:py-16">
      <BackgroundVideo overlay={0.9} />

      <div className="relative z-10 mx-auto w-full max-w-none px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-24">
          <div className="flex flex-col pt-4 lg:sticky lg:top-32 lg:col-span-5">
            <h2 className="flex max-w-full flex-col gap-1 break-words lg:gap-2">
              <span className="font-sans text-[clamp(32px,8vw,64px)] font-extrabold leading-[1.1] text-[#f7f7f8]">
                Built for teams that
              </span>
              <span className="font-script text-[clamp(40px,9vw,72px)] font-medium italic leading-none text-samarix">
                care about outcomes.
              </span>
            </h2>
            <div className="mt-8 h-px w-16 bg-white/20 lg:mt-12" />
          </div>

          <div className="flex flex-col space-y-12 pt-4 lg:col-span-7 lg:space-y-16">
            <p className="max-w-[760px] text-[18px] font-semibold leading-[1.8] text-white/60">
              We are the team you call when things need to work, not just look nice in a pitch deck.
              Samarix partners with startups and established companies to build solid products,
              sharpen their online presence, and keep growth moving.
            </p>

            <div className="flex flex-col space-y-6 lg:space-y-8">
              <h3 className="text-[15px] font-semibold uppercase tracking-wide text-samarix">
                What we actually do
              </h3>
              <div className="grid grid-cols-1 gap-x-8 gap-y-4 md:grid-cols-2">
                {aboutItems.map((item) => (
                  <div key={item} className="group flex items-start gap-3.5">
                    <div className="mt-[2px] flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] transition-colors duration-300 group-hover:border-samarix/50 group-hover:bg-samarix/20">
                      <CheckIcon />
                    </div>
                    <span className="text-[20px] leading-snug text-white/70 transition-colors duration-300 group-hover:text-white">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        <HomeStatsShowcaseSection />
      </div>
    </section>
  );
}

function HomeStatsShowcaseSection() {
  return (
    <div className="home-stats-wrap relative w-full">
      <div className="brand-stats home-stats-row flex w-full flex-col overflow-hidden md:flex-row">
        {stats.map((stat, index) => (
          <AnimatedBrandStat key={stat.label} value={stat.value} label={stat.label} index={index} total={stats.length} />
        ))}
      </div>
    </div>
  );
}


function ProjectRail() {
  const cards = [...projectCards, ...projectCards];

  return (
    <section className="project-rail-section relative overflow-hidden bg-ink py-8">
      <div className="project-rail-track flex w-max gap-6">
        {cards.map((card, index) => (
          <article
            key={`${card}-${index}`}
            className="group grid h-[226px] w-[360px] shrink-0 place-items-center overflow-hidden bg-[#c6c6c6] shadow-[0_18px_40px_rgba(0,0,0,0.35)] md:w-[368px]"
          >
            <img
              src={assetImages[index % assetImages.length]}
              alt={`Samarix project preview ${card}`}
              className="h-full w-full object-contain p-3 opacity-100 transition duration-700 group-hover:scale-[1.03]"
            />
          </article>
        ))}
      </div>
    </section>
  );
}

function FeaturedProjects() {
  const [[active, direction], setActive] = useState<[number, number]>([0, 1]);
  const project = projects[active];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive(([current]) => [(current + 1) % projects.length, 1]);
    }, 4200);

    return () => window.clearInterval(timer);
  }, []);

  const goNext = () => setActive(([current]) => [(current + 1) % projects.length, 1]);
  const goPrev = () => setActive(([current]) => [(current - 1 + projects.length) % projects.length, -1]);

  return (
    <section className="featured-projects-grid-section relative w-full overflow-hidden bg-ink py-8 lg:py-16">
      <BackgroundVideo overlay={0.93} />

      <div className="relative z-10">
        <div className="mb-12 px-6 text-center">
          <h2 className="featured-project-title flex flex-wrap justify-center gap-4 text-[clamp(48px,6vw,72px)] leading-[1.1]">
            <span className="font-sans font-extrabold text-[#f7f7f8]">Featured</span>
            <span className="featured-project-title-accent font-sans font-extrabold">Projects</span>
          </h2>
        </div>

        <div className="mx-auto w-full max-w-[974px] px-6 lg:px-0">
          <div className="featured-panel relative flex min-h-[530px] flex-col overflow-hidden lg:min-h-[530px]">
            <div className="pointer-events-none absolute inset-0 z-0 grid grid-cols-4 divide-x divide-white/[0.035]" />

            <div
              key={project.id}
              className="relative z-10 grid flex-grow grid-cols-1 gap-8 p-8 transition-all duration-500 lg:grid-cols-12 lg:gap-[58px] lg:p-[52px]"
              style={{
                animation: direction > 0 ? 'project-in-right 500ms ease both' : 'project-in-left 500ms ease both',
              }}
            >
              <div className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-5">
                <div className="mb-6 text-[11px] font-semibold uppercase tracking-[0.25em] text-samarix">
                  {String(active + 1).padStart(2, '0')} / Featured Build
                </div>
                <h3 className="mb-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-white lg:text-[50px]">
                  {project.title}
                </h3>
                <div className="mb-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-sm border border-white/10 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-widest text-white/55"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="mb-10 max-w-[360px] text-[15px] leading-relaxed text-white/55">
                  {project.description}
                </p>
                <a href="#projects" className="group/link flex w-fit items-center gap-3 text-xs font-bold uppercase tracking-widest text-white">
                  <span className="border-b border-samarix pb-1">View Case Study</span>
                  <span className="grid h-8 w-8 place-items-center rounded-full border border-white/20 transition-all group-hover/link:border-samarix group-hover/link:bg-samarix">
                    <ArrowIcon />
                  </span>
                </a>
              </div>

              <div className="order-1 flex items-center justify-center lg:order-2 lg:col-span-7">
                <div className="relative aspect-[1.1/1] w-full max-w-[485px]">
                  <div className="absolute inset-0 rounded-full bg-samarix/10 opacity-0 blur-[90px] transition-opacity duration-700 hover:opacity-30" />
                  <div className="featured-image relative grid h-full w-full place-items-center overflow-hidden bg-[#d8d8d8]/95">
                    <img
                      src={assetImages[(active + 5) % assetImages.length]}
                      alt={`${project.title} preview`}
                      className="h-full w-full object-contain p-4 opacity-100 transition duration-700 hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 flex items-center justify-between px-[38px] pb-[38px]">
              <div className="featured-dots pointer-events-auto flex items-center gap-4">
                <div className="hidden h-px w-12 bg-white/20 md:block" />
                <div className="flex gap-2">
                  {projects.map((item, index) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActive([index, index > active ? 1 : -1])}
                      aria-label={`Go to project ${index + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-500 ${
                        index === active ? 'w-8 bg-samarix' : 'w-1.5 bg-white/20 hover:bg-white/40'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div className="pointer-events-auto ml-auto flex gap-5">
                <button type="button" onClick={goPrev} aria-label="Previous project" className="project-nav-btn">
                  <span>{'<'}</span>
                </button>
                <button type="button" onClick={goNext} aria-label="Next project" className="project-nav-btn">
                  <span>{'>'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturedProjectImage({ src, title, fallbackIndex }: { src: string; title: string; fallbackIndex: number }) {
  const fallbackSrc = assetImages[fallbackIndex % assetImages.length];
  const [displaySrc, setDisplaySrc] = useState(fallbackSrc);

  useEffect(() => {
    let cancelled = false;
    const image = new Image();
    const timeout = window.setTimeout(() => {
      if (!cancelled) setDisplaySrc(fallbackSrc);
    }, 900);

    setDisplaySrc(fallbackSrc);
    image.onload = () => {
      if (!cancelled) {
        window.clearTimeout(timeout);
        setDisplaySrc(src);
      }
    };
    image.onerror = () => {
      if (!cancelled) {
        window.clearTimeout(timeout);
        setDisplaySrc(fallbackSrc);
      }
    };
    image.src = src;

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
    };
  }, [fallbackSrc, src]);

  return (
    <img
      src={displaySrc}
      alt={`${title} preview`}
      loading="eager"
      decoding="async"
      fetchPriority="high"
      className="featured-project-image h-full w-full opacity-100 transition duration-700 group-hover/image:scale-[1.025]"
    />
  );
}

function ProjectImage({ src, alt, fallbackIndex, className = '' }: { src: string; alt: string; fallbackIndex: number; className?: string }) {
  const fallbackSrcs = [
    projectPreviewImages[fallbackIndex % projectPreviewImages.length],
    blogPreviewImages[fallbackIndex % blogPreviewImages.length],
    assetImages[fallbackIndex % assetImages.length],
    assetImages[9],
  ].filter(Boolean);
  const [displaySrc, setDisplaySrc] = useState(src || fallbackSrcs[0]);
  const [fallbackAttempt, setFallbackAttempt] = useState(0);

  useEffect(() => {
    setFallbackAttempt(0);
    setDisplaySrc(src || fallbackSrcs[0]);
  }, [fallbackIndex, src]);

  return (
    <img
      src={displaySrc}
      alt={alt}
      loading="eager"
      decoding="async"
      fetchPriority="high"
      onError={() => {
        const nextAttempt = fallbackAttempt + 1;
        setFallbackAttempt(nextAttempt);
        setDisplaySrc(fallbackSrcs[nextAttempt % fallbackSrcs.length]);
      }}
      className={className}
    />
  );
}

function FeaturedProjectsGrid({ onNavigate }: { onNavigate: (page: Page) => void }) {
  const featuredItems = projectDetails.filter(
    (project, index, items) =>
      items.findIndex((item) => item.id === project.id || item.title === project.title || item.image === project.image) === index,
  );
  const [[active, direction], setActive] = useState<[number, number]>([0, 1]);
  const activeIndex = featuredItems[active] ? active : 0;
  const project = featuredItems[activeIndex];
  const projectTitleSize =
    project.title.length > 20
      ? 'clamp(28px, 2.9vw, 40px)'
      : project.title.length > 16
        ? 'clamp(31px, 3.25vw, 46px)'
        : 'clamp(36px, 4vw, 58px)';

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive(([current]) => [(current + 1) % featuredItems.length, 1]);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [featuredItems.length]);

  const goNext = () => setActive(([current]) => [(current + 1) % featuredItems.length, 1]);
  const goPrev = () => setActive(([current]) => [(current - 1 + featuredItems.length) % featuredItems.length, -1]);

  return (
    <section id="projects" className="featured-projects-grid-section relative w-full overflow-hidden bg-ink py-8 lg:py-16">
      <BackgroundVideo overlay={0.93} />

      <div className="relative z-10">
        <div className="featured-project-heading mb-[42px] px-6 text-center">
          <h2 className="featured-project-title flex flex-wrap justify-center gap-[14px] leading-[1.04]">
            <span className="featured-project-title-main font-sans">Featured</span>
            <span className="featured-project-title-accent font-sans">Projects</span>
          </h2>
        </div>

        <div className="mx-auto w-full max-w-[812px] px-[6px]">
          <div className="featured-panel relative flex min-h-[455px] flex-col overflow-hidden">
            <div className="pointer-events-none absolute inset-0 z-0 grid grid-cols-4 divide-x divide-white/[0.035]" />

            <div
              key={project.id}
              className="relative z-10 grid flex-grow grid-cols-1 gap-8 px-[43px] py-[44px] transition-all duration-500 md:grid-cols-[270px_1fr] md:gap-[50px]"
              style={{
                animation: direction > 0 ? 'project-in-right 500ms ease both' : 'project-in-left 500ms ease both',
              }}
            >
              <div className="featured-project-copy-column order-2 flex flex-col justify-center pt-[5px] md:order-1">
                <div className="featured-build-kicker mb-[17px] text-[7px] font-extrabold uppercase tracking-[0.24em] text-samarix">
                  {String(activeIndex + 1).padStart(2, '0')} / Featured Build
                </div>
                <h3
                  className="featured-project-name mb-[18px] text-[39px] font-extrabold leading-[0.98] tracking-[-0.04em] text-white"
                  style={{ fontSize: projectTitleSize } as CSSProperties}
                >
                  {project.title}
                </h3>
                <div className="featured-project-tags mb-[23px] flex flex-wrap gap-[7px]">
                  <span className="rounded-[2px] bg-white/[0.08] px-[8px] py-[4px] text-[6px] font-extrabold uppercase tracking-normal text-white/55">
                    Web App
                  </span>
                  <span className="rounded-[2px] bg-white/[0.08] px-[8px] py-[4px] text-[6px] font-extrabold uppercase tracking-normal text-white/55">
                    System
                  </span>
                </div>
                <p className="featured-project-copy mb-[32px] max-w-[255px] text-[12px] font-medium leading-[1.65] text-white/58">
                  {project.detailDescription}
                </p>
                <button
                  type="button"
                  className="group/link flex w-fit items-center gap-[9px] text-[9px] font-extrabold uppercase tracking-normal text-white"
                  onClick={() => {
                    window.history.pushState(null, '', getProjectPath(project));
                    onNavigate('projectDetail');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  <span className="border-b border-samarix pb-[2px]">View Case Study</span>
                  <span className="case-study-arrow-circle grid h-[26px] w-[26px] place-items-center rounded-full border border-white/20 transition-all">
                    <CaseStudyArrowIcon />
                  </span>
                </button>
              </div>

              <div className="featured-project-visual order-1 flex items-center justify-center md:order-2">
                <div className="featured-image group/image relative grid h-[366px] w-full max-w-[403px] place-items-center overflow-hidden bg-[#d8d8d8]/95">
                  <div className="featured-image-zoom grid h-full w-full place-items-center">
                    <FeaturedProjectImage src={project.image} title={project.title} fallbackIndex={getProjectFallbackIndex(project.id)} />
                  </div>
                  <div className="featured-image-progress absolute flex items-center">
                    <span className="featured-image-progress-line" />
                    <span className="featured-image-progress-dots">
                      {featuredItems.map((item, index) => (
                        <span
                          key={item.id}
                          className={`featured-image-progress-dot ${index === activeIndex ? 'is-active' : ''}`}
                        />
                      ))}
                    </span>
                    <span className="featured-image-progress-end" />
                  </div>
                </div>
              </div>
            </div>

            <div className="pointer-events-none absolute bottom-[31px] left-[43px] right-[31px] z-20 flex items-center justify-between">
              <div className="featured-dots pointer-events-auto flex items-center gap-[12px]">
                <button type="button" onClick={goPrev} aria-label="Previous project" className="project-nav-btn">
                  <span>{'<'}</span>
                </button>
                <button type="button" onClick={goNext} aria-label="Next project" className="project-nav-btn">
                  <span>{'>'}</span>
                </button>
              </div>
              <div className="hidden">
                {featuredItems.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActive([index, index > activeIndex ? 1 : -1])}
                    aria-label={`Go to project ${index + 1}`}
                    className={`h-[3px] rounded-full transition-all duration-500 ${
                      index === active ? 'w-[16px] bg-samarix' : 'w-[3px] bg-white/30 hover:bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [formStatus, setFormStatus] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const firstName = String(formData.get('firstName') || '').trim();
    const lastName = String(formData.get('lastName') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const countryCode = String(formData.get('countryCode') || '').trim();
    const phone = String(formData.get('phone') || '').trim();
    const subject = String(formData.get('subject') || '').trim();
    const message = String(formData.get('message') || '').trim();

    const mailSubject = subject || `New Samarix inquiry from ${firstName} ${lastName}`.trim();
    const mailBody = [
      `Name: ${firstName} ${lastName}`.trim(),
      `Email: ${email}`,
      `Phone: ${countryCode} ${phone}`.trim(),
      '',
      'Message:',
      message,
      '',
      'Note: If files were selected, please attach them in this email before sending.',
    ].join('\n');

    setFormStatus('Opening your email app so you can send the inquiry.');
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;
  };

  return (
    <section id="contact" className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-ink pb-16 pt-40 lg:pb-[86px] lg:pt-[170px]">
      <BackgroundVideo overlay={0.9} />

      <div className="relative z-10 mx-auto w-full max-w-[1180px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[470px_520px] lg:gap-[110px]">
          <div className="flex w-full flex-col">
            <div className="mb-8 lg:mb-[52px]">
              <span className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.22em] text-samarix">
                Contact Us
              </span>
              <h1 className="mb-5 text-[clamp(42px,5vw,50px)] font-extrabold leading-[1.04] tracking-tight text-white">
                Lets Work On
                <br />
                What You
                <br />
                Care About!
              </h1>
              <p className="mb-8 max-w-[370px] text-[12px] font-medium leading-[1.7] text-white/70 lg:mb-12">
                Got a project in mind? From a full UI UX refresh to a brand-new digital experience,
                we're ready to help. Let's turn your vision into reality.
              </p>
            </div>

            <div className="mb-8 flex max-w-full flex-wrap items-center gap-6 lg:mb-10">
              <div className="flex min-w-0 items-center gap-3">
                <div className="h-8 w-8 shrink-0 overflow-hidden rounded-full border-2 border-white/10 bg-[#1c1c1c]">
                  <img src="/hassan%20samarix.jpg" alt="Hassan Naseer" className="h-full w-full object-cover object-[center_24%]" />
                </div>
                <div className="flex min-w-0 flex-col">
                  <span className="whitespace-nowrap text-[11px] font-semibold leading-tight text-white">Hassan Naseer</span>
                  <span className="text-[10px] text-white/50">Founder</span>
                </div>
              </div>
              <div className="hidden h-8 w-px bg-white/10 sm:block" />
              <div className="flex min-w-0 items-center gap-3">
                <div className="h-8 w-8 shrink-0 overflow-hidden rounded-full border-2 border-white/10 bg-[#1c1c1c]">
                  <img src="/Junaid%20Rajput%20samarix.jpg" alt="Junaid Rajput" className="h-full w-full object-cover object-[center_18%]" />
                </div>
                <div className="flex min-w-0 flex-col">
                  <span className="whitespace-nowrap text-[11px] font-semibold leading-tight text-white">Junaid Rajput</span>
                  <span className="text-[10px] text-white/50">CEO</span>
                </div>
              </div>
            </div>

            <div className="mb-10 flex flex-col gap-3 lg:mb-16">
              {contactBullets.map((item) => (
                <div key={item} className="flex items-center gap-4">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/20">
                    <CheckIcon />
                  </div>
                  <span className="text-[11px] font-medium text-white/80">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full">
            <div className="contact-card rounded-[18px] p-[22px] lg:p-[22px]">
              <form className="flex flex-col gap-[12px]" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 gap-[12px] md:grid-cols-2">
                  <input name="firstName" type="text" placeholder="First Name*" className="contact-input" required />
                  <input name="lastName" type="text" placeholder="Last Name*" className="contact-input" required />
                </div>
                <div className="grid grid-cols-1 gap-[12px] md:grid-cols-2">
                  <input name="email" type="email" placeholder="Email Address*" className="contact-input" required />
                  <div className="contact-input contact-phone flex overflow-hidden p-0 focus-within:border-samarix/50 focus-within:bg-[#151515]">
                    <select name="countryCode" className="h-full w-[58px] shrink-0 cursor-pointer border-r border-white/10 bg-transparent pl-3 pr-2 text-white outline-none">
                      {['+1', '+44', '+61', '+91', '+92', '+971'].map((code) => (
                        <option key={code} value={code} className="bg-[#111111] text-white">
                          {code}
                        </option>
                      ))}
                    </select>
                    <input name="phone" type="tel" placeholder="Phone Number*" className="min-w-0 flex-1 bg-transparent px-3 text-white placeholder-white/30 focus:outline-none" required />
                  </div>
                </div>
                <input name="subject" type="text" placeholder="Subject*" className="contact-input" required />
                <textarea name="message" placeholder="Message*" rows={3} className="contact-input min-h-[65px] resize-none" required />
                <label className="group flex h-[64px] w-full cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-white/5 transition-all hover:border-samarix/50 hover:bg-white/5">
                  <div className="flex items-center gap-3 text-white/40 transition-colors group-hover:text-samarix">
                    <UploadIcon />
                    <span className="text-[10px] font-medium text-white/60 transition-colors group-hover:text-white">
                      Upload Project Files (Max 20MB)
                    </span>
                  </div>
                  <input type="file" className="hidden" multiple aria-label="Upload project files" />
                </label>
                <button type="submit" className="submit-inquiry-btn mt-[2px] h-[39px] w-full rounded-full border border-samarix bg-transparent font-semibold text-white transition-all duration-300 hover:bg-samarix">
                  Submit Inquiry
                </button>
                {formStatus && (
                  <p className="text-center text-[10px] font-medium text-white/60" role="status">
                    {formStatus}
                  </p>
                )}
              </form>

              <div className="mt-[17px] border-t border-white/10 pt-[17px]">
                <p className="mb-2 text-[10px] font-medium text-white/80">Hate contact forms? Direct Contact.</p>
                <a href={`mailto:${CONTACT_EMAIL}`} className="flex w-fit items-center gap-2 text-[10px] text-white/60 transition-colors hover:text-samarix">
                  <span>✉</span>
                  <span>{CONTACT_EMAIL}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StarIcon() {
  return (
    <svg aria-hidden="true" className="h-3.5 w-3.5 fill-samarix text-samarix" viewBox="0 0 24 24">
      <path d="m12 2 2.9 6 6.6.9-4.8 4.7 1.1 6.6L12 17.1l-5.8 3.1 1.1-6.6-4.8-4.7 6.6-.9L12 2Z" />
    </svg>
  );
}

function QuoteIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M14.017 18 14.017 10.609C14.017 4.905 17.748 1.039 23 0L23.995 2.151C21.563 3.068 20 5.789 20 8H24V18H14.017ZM0 18V10.609C0 4.905 3.748 1.038 9 0L9.996 2.151C7.563 3.068 6 5.789 6 8H9.983L9.983 18 0 18Z" />
    </svg>
  );
}

function TestimonialCard({ testimonial }: { testimonial: (typeof testimonialRowOne)[number] }) {
  return (
    <article className="testimonial-card brand-glass group relative flex h-[240px] w-[300px] shrink-0 cursor-pointer flex-col justify-between p-6 transition-colors duration-500 hover:bg-white/[0.06] md:h-[260px] md:w-[380px]">
      <div className="absolute right-4 top-4 text-samarix opacity-10 transition-opacity duration-500 group-hover:opacity-20">
        <QuoteIcon />
      </div>

      <div>
        <div className="mb-4 flex gap-1">
          {Array.from({ length: 5 }, (_, index) => (
            <StarIcon key={index} />
          ))}
        </div>
        <p className="line-clamp-3 text-[13px] font-semibold leading-[1.62] text-white/72 md:line-clamp-4">
          "{testimonial.content}"
        </p>
      </div>

      <div className="relative z-10 mt-auto flex items-center gap-3 border-t border-samarix/10 pt-4">
        <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full border border-white/10">
          <img src={testimonial.image} alt={testimonial.name} className="h-full w-full object-cover" />
        </div>
        <div className="flex flex-col">
          <span className="text-[12px] font-bold leading-tight text-white">{testimonial.name}</span>
          <span className="mt-0.5 text-[10px] leading-tight text-white/50">{testimonial.role}</span>
        </div>
      </div>
    </article>
  );
}

function TestimonialsSection() {
  return (
    <section className="brand-section testimonial-section flex w-full flex-col justify-center overflow-hidden pb-8 pt-4 lg:pb-16 lg:pt-6">
      <div className="relative z-10 flex h-full w-full max-w-full flex-col justify-center">
        <div className="testimonial-heading mx-auto mb-8 w-full max-w-7xl shrink-0 px-6 text-center lg:mb-[38px] lg:px-8">
          <div className="mb-4 flex justify-center">
            <span className="testimonial-eyebrow">Testimonials</span>
          </div>
          <h2 className="testimonial-title mb-4 flex items-center justify-center leading-[0.94]">
            <span className="testimonial-title-main">Trusted by Growing Brands</span>
          </h2>
          <p className="testimonial-copy mx-auto max-w-2xl">
            Clear communication, polished delivery, and measurable digital outcomes from teams that chose Samarix.
          </p>
        </div>

        <div className="relative flex w-full max-w-[100vw] flex-col gap-4 overflow-hidden md:gap-6">
          <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-20 w-24 bg-gradient-to-r from-[#080808] to-transparent md:w-48" />
          <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-20 w-24 bg-gradient-to-l from-[#080808] to-transparent md:w-48" />

          <div className="testimonial-marquee testimonial-marquee-left flex w-max gap-4 pr-4 hover:[animation-play-state:paused] md:gap-6 md:pr-6">
            {[...testimonialRowOne, ...testimonialRowOne].map((testimonial, index) => (
              <TestimonialCard key={`row1-${testimonial.id}-${index}`} testimonial={testimonial} />
            ))}
          </div>
          <div className="testimonial-marquee testimonial-marquee-right flex w-max gap-4 pr-4 hover:[animation-play-state:paused] md:gap-6 md:pr-6">
            {[...testimonialRowTwo, ...testimonialRowTwo].map((testimonial, index) => (
              <TestimonialCard key={`row2-${testimonial.id}-${index}`} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CalendarIcon() {
  return (
    <svg aria-hidden="true" className="h-[14px] w-[14px] stroke-[1.5]" viewBox="0 0 24 24" fill="none">
      <path d="M8 2v4M16 2v4M3.5 9.5h17" stroke="currentColor" strokeLinecap="round" />
      <rect x="4" y="5" width="16" height="16" rx="3" stroke="currentColor" />
    </svg>
  );
}

function FooterGlobeIcon() {
  return (
    <svg aria-hidden="true" className="h-[14px] w-[14px]" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9.2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 12h18M12 2.8c3 3.4 3 15 0 18.4M12 2.8c-3 3.4-3 15 0 18.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function StudioArrowIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none">
      <path d="M5 12h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="m13 6 6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function HomeStudioSection({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return (
    <section id="blog" className="brand-section studio-section flex w-full justify-center overflow-hidden border-t border-white/10 px-6 py-8 lg:px-8 lg:py-16">
      <div className="brand-container flex w-full max-w-full flex-col gap-12 lg:gap-20">
        <div className="studio-heading-grid grid w-full grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="studio-kicker flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-samarix" />
              From the Studio
            </div>
          </div>
          <div className="studio-heading-copy flex flex-col lg:col-span-8">
            <h2 className="studio-title max-w-full break-words">
              <span className="studio-title-main">What We Learn While</span>
              <span className="studio-title-accent">Building for Clients.</span>
            </h2>
            <p className="studio-copy max-w-2xl">
              No fluff. No recycled playbooks. Just practical lessons from launches, redesigns, and campaigns that had to perform.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
          {blogPosts.map((post, index) => {
            const id = post.log.replace('LOG-', '');
            return (
              <article
                key={post.log}
                className="studio-card group flex cursor-pointer flex-col"
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => {
                  window.history.pushState(null, '', `/blog/${id}`);
                  onNavigate('blogDetail');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                <div className="brand-pill mb-6 flex items-center justify-between p-2 pr-6 transition-colors duration-300 group-hover:bg-white/10">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 overflow-hidden rounded-full border border-samarix/20">
                      <img
                        src="https://api.dicebear.com/7.x/avataaars/svg?seed=samarix"
                        alt="Samarix Studio"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium tracking-wide text-white">Samarix Studio</span>
                      <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-samarix">Strategy & Engineering</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-[#fff5e1]/40">
                    <CalendarIcon />
                    <span className="text-[11px] font-medium uppercase tracking-wider">2026-04-15</span>
                  </div>
                </div>

                <div className="studio-image-placeholder relative mb-6 grid aspect-[4/3] w-full place-items-center overflow-hidden bg-[#f5f6f8]">
                  <img
                    src={assetImages[(index + 9) % assetImages.length]}
                    alt={post.title}
                    className="h-full w-full object-contain p-3 opacity-100 transition duration-700 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="px-[6px]">
                  <h3 className="text-[20px] font-semibold leading-[1.18] tracking-[-0.02em] text-white transition-colors duration-300 group-hover:text-samarix">
                    {post.title}
                  </h3>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FooterCtaBadge() {
  return (
    <div className="footer-cta-badge" aria-hidden="true">
      <svg viewBox="0 0 100 100" fill="none">
        <defs>
          <path
            id="footer-cta-badge-path"
            d="M50 11a39 39 0 1 1 0 78a39 39 0 0 1 0-78"
          />
        </defs>
        <text className="footer-cta-badge-text">
          <textPath href="#footer-cta-badge-path" startOffset="2%">
            CONVERT • GROW • OPTIMIZE • STRATEGIZE •
          </textPath>
        </text>
        <text className="footer-cta-badge-text footer-cta-badge-text-clean">
          <textPath href="#footer-cta-badge-path" startOffset="0%">
            CONVERT - GROW - OPTIMIZE - STRATEGIZE -
          </textPath>
        </text>
        <circle cx="50" cy="50" r="15" stroke="currentColor" strokeWidth="3" />
        <path d="M35 50h30M50 35c5.2 5.6 5.2 24.4 0 30M50 35c-5.2 5.6-5.2 24.4 0 30" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </div>
  );
}

function FooterCtaSection() {
  return (
    <section className="footer-cta" id="contact">
      <div className="footer-cta-inner">
        <FooterCtaBadge />
        <p className="footer-cta-label">LET'S BUILD</p>
        <h2 className="footer-cta-title">
          <span>Let us help your company</span>
          <span>
            accelerate <em>years ahead.</em>
          </span>
        </h2>
        <a className="footer-cta-button" href={`mailto:${CONTACT_EMAIL}`}>
          CONTACT US
        </a>
      </div>
    </section>
  );
}

function ContactFooter({ showMaps = true, onNavigate }: { showMaps?: boolean; onNavigate?: (page: Page) => void }) {
  const quickLinks = ['About', 'Services', 'Projects', 'Blogs', 'Contact'];
  const footerServices = ['Web Applications', 'Mobile Apps', 'SEO & Growth', 'Design Systems'];
  const handleFooterNavigate = (event: MouseEvent<HTMLAnchorElement>, page: Page, path: string) => {
    if (!onNavigate) return;
    event.preventDefault();
    navigateToPage(onNavigate, page, path);
  };

  return (
    <footer className="relative overflow-hidden bg-ink pb-0 pt-[88px] lg:pt-[88px]">
      <BackgroundVideo overlay={0.92} />

      {showMaps && (
        <div className="relative z-10 mx-auto w-full max-w-[878px] px-6 lg:px-0">
          <div className="grid gap-[18px] md:grid-cols-2">
            <iframe
              title="Samarix Texas office map"
              src="https://maps.google.com/maps?q=320%20Decker%20Dr%20Suite%20100%2C%20Irving%2C%20TX%2075062%2C%20USA&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="h-[300px] w-full overflow-hidden rounded-[8px] border-0 bg-[#d7d7d7]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <iframe
              title="Samarix Pakistan office map"
              src="https://maps.google.com/maps?q=Dawood%20Super%20Market%2C%20Auto%20Bahn%20Rd%2C%20Latifabad%2C%20Hyderabad%2C%20Pakistan&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="h-[300px] w-full overflow-hidden rounded-[8px] border-0 bg-[#d7d7d7]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      )}

      <div className={`footer-main-wrap relative z-10 mx-auto w-full px-6 lg:px-0 ${showMaps ? 'mt-[58px]' : 'mt-0'}`}>
        <div className="footer-main-grid grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[260px_120px_190px_230px] lg:justify-between lg:gap-0">
          <div>
            <img
              src="https://samarix.com/assets/samarix_logo.png"
              alt="Samarix"
              className="footer-logo mb-[32px] h-[36px] w-auto object-contain"
            />
            <h3 className="footer-heading mb-[28px] text-[12px] font-bold uppercase tracking-[0.2em] text-samarix">
              About Samarix
            </h3>
            <p className="footer-about-copy max-w-[282px] text-[16px] font-medium leading-[1.55] text-white/85">
              We provide Software Development, Web Designing & Development, Graphic Designing, Digital Marketing Services Worldwide.
            </p>
          </div>

          <div>
            <h3 className="footer-heading mb-[31px] text-[12px] font-bold uppercase tracking-[0.2em] text-samarix">
              Quick Links
            </h3>
            <ul className="footer-link-list space-y-[24px]">
              {quickLinks.map((item) => {
                const target = navTargets[item];

                return (
                  <li key={item}>
                    <a
                      href={target.path}
                      onClick={(event) => {
                        if (!onNavigate) return;
                        event.preventDefault();
                        navigateToPage(onNavigate, target.page, target.path);
                      }}
                      className="footer-link text-[16px] font-medium text-white/90 transition hover:text-samarix"
                    >
                      {item}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading mb-[31px] text-[12px] font-bold uppercase tracking-[0.2em] text-samarix">
              Services
            </h3>
            <ul className="footer-link-list space-y-[24px]">
              {footerServices.map((item) => (
                <li key={item}>
                  <a
                    href="/services"
                    onClick={(event) => {
                      if (!onNavigate) return;
                      event.preventDefault();
                      navigateToPage(onNavigate, 'services', pagePaths.services);
                    }}
                    className="footer-link text-[16px] font-medium text-white/90 transition hover:text-samarix"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading mb-[31px] text-[12px] font-bold uppercase tracking-[0.2em] text-samarix">
              Contact Us
            </h3>
            <ul className="footer-link-list space-y-[24px] text-[16px] font-medium text-white/90">
              <li><a href={`mailto:${CONTACT_EMAIL}`} className="transition hover:text-samarix">{CONTACT_EMAIL}</a></li>
              <li><a href={`mailto:${SUPPORT_EMAIL}`} className="transition hover:text-samarix">{SUPPORT_EMAIL}</a></li>
              <li><a href="tel:+14844225944" className="transition hover:text-samarix">+1 (484) 422-5944</a></li>
              <li><a href="tel:+923072635604" className="transition hover:text-samarix">+92 307 2635604</a></li>
            </ul>
            <div className="footer-socials mt-[30px] flex gap-[24px]">
              {socialLinks.map((item) => (
                <a
                  key={item.type}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.type}
                  className="grid h-[40px] w-[40px] place-items-center rounded-full border border-white/15 bg-black/10 text-white/58 transition hover:border-samarix hover:text-samarix"
                >
                  <SocialIcon type={item.type as 'facebook' | 'instagram' | 'linkedin'} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom-bar flex flex-col gap-5 pt-6 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p className="footer-copyright flex items-center gap-3">
            <span className="footer-globe-wrap"><FooterGlobeIcon /></span>
            <span className="footer-copy-mark">©</span>
            <span>2025 Samarix All Rights Reserved</span>
          </p>
          <div className="footer-legal-links flex gap-9">
            <a
              href="/terms"
              onClick={(event) => {
                if (!onNavigate) return;
                handleFooterNavigate(event, 'terms', pagePaths.terms);
              }}
              className="footer-legal-link transition hover:text-samarix"
            >
              Terms & Conditions
            </a>
            <a
              href="/privacy"
              onClick={(event) => {
                if (!onNavigate) return;
                handleFooterNavigate(event, 'privacy', pagePaths.privacy);
              }}
              className="footer-legal-link transition hover:text-samarix"
            >
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function ServicesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18, rootMargin: '0px 0px -90px 0px' },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="services" className="relative flex w-full flex-col overflow-hidden bg-ink py-8 lg:py-16">
      <BackgroundVideo overlay={0.9} />

      <div className="relative z-10 mx-auto flex h-full w-full max-w-none flex-col px-6 lg:px-8">
        <div className={`services-heading-reveal mb-12 shrink-0 text-center lg:mb-16 ${isVisible ? 'is-visible' : ''}`}>
          <h2 className="mb-4 flex flex-wrap justify-center gap-4 text-[clamp(48px,6vw,72px)] leading-[1.1] lg:mb-6">
            <span className="font-sans font-extrabold text-[#f7f7f8]">Our</span>
            <span className="font-script font-medium italic text-samarix">Services</span>
          </h2>
          <p className="mx-auto max-w-3xl text-lg leading-[1.7] text-white/50 lg:text-xl">
            From first sketch to production launch, we handle the heavy lifting so your team can
            focus on the business.
          </p>
        </div>

        <div className="services-card-grid grid flex-1 grid-cols-1 gap-[16px] pb-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <article
              key={service.title}
              className={`service-card service-card-${index} service-card-reveal group relative min-h-[173px] overflow-hidden ${isVisible ? 'is-visible' : ''}`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="absolute inset-0 z-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 service-card-glow" />
              <div className="relative z-20 flex h-full w-full flex-col px-[16px] py-[16px]">
                <h3 className="service-title mb-3 max-w-[calc(100%-10px)] text-[14px] font-extrabold leading-[1.16] text-white">
                  <span className="mr-2 font-semibold text-samarix">
                    {String(index + 1).padStart(2, '0')}.
                  </span>
                  {service.title}
                </h3>
                <p className="sr-only">
                  {service.description}
                </p>
              </div>
              <div className="pointer-events-none absolute inset-0 z-10 transition duration-700 group-hover:-translate-y-[3px] group-hover:scale-[1.05]">
                <div className={`service-illustration service-illustration-${index} absolute transition-all duration-700`}>
                  <ServiceIllustration index={index} />
                </div>
              </div>
              <span className="absolute right-2 top-2 h-[3px] w-[3px] bg-white opacity-0 transition-opacity group-hover:opacity-80" />
              <span className="absolute bottom-2 left-2 h-[3px] w-[3px] bg-white opacity-0 transition-opacity group-hover:opacity-80" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesRadarPanel() {
  return (
    <div className="services-radar-panel" aria-hidden="true">
      <svg className="services-radar-svg" viewBox="0 0 321 285" fill="none">
        <defs>
          <radialGradient id="servicesRadarPanelGlow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(186 92) rotate(90) scale(167 142)">
            <stop stopColor="#f37022" stopOpacity=".14" />
            <stop offset=".58" stopColor="#f37022" stopOpacity=".035" />
            <stop offset="1" stopColor="#0f0f0e" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="servicesRadarSweepFill" x1="126" y1="54" x2="292" y2="126" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8b4a24" stopOpacity=".54" />
            <stop offset=".5" stopColor="#7b3b1d" stopOpacity=".47" />
            <stop offset="1" stopColor="#5b2d1a" stopOpacity=".28" />
          </linearGradient>
          <linearGradient id="servicesRadarNeedleFill" x1="184" y1="169" x2="252" y2="59" gradientUnits="userSpaceOnUse">
            <stop stopColor="#f37022" stopOpacity=".82" />
            <stop offset="1" stopColor="#ff7a1d" />
          </linearGradient>
        </defs>
        <rect x="1" y="0.5" width="319" height="283" rx="12" fill="#171615" />
        <rect x="1" y="0.5" width="319" height="283" rx="12" fill="url(#servicesRadarPanelGlow)" />
        <path d="M0 130H321V285H0V130Z" fill="#121211" fillOpacity=".38" />
        <line x1="56" y1="169" x2="313" y2="169" stroke="white" strokeOpacity=".07" strokeWidth="1.2" />
        <line x1="185" y1="43" x2="185" y2="169" stroke="white" strokeOpacity=".07" strokeWidth="1.2" />
        <circle cx="185" cy="169" r="112" stroke="white" strokeOpacity=".085" strokeWidth="1.2" strokeDasharray="5 6" />
        <circle cx="185" cy="169" r="80" stroke="white" strokeOpacity=".13" strokeWidth="1.35" />
        <circle cx="185" cy="169" r="48" stroke="white" strokeOpacity=".14" strokeWidth="1.35" />
        <path d="M124 58A126 126 0 0 1 299 130H185Z" fill="url(#servicesRadarSweepFill)" />
        <path d="M124 58A126 126 0 0 1 299 130" stroke="#7b3b1d" strokeOpacity=".28" strokeWidth="1.2" />
        <line x1="185" y1="169" x2="251" y2="59" stroke="url(#servicesRadarNeedleFill)" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="218" cy="115" r="6.6" fill="#171615" stroke="white" strokeWidth="2.4" />
        <circle cx="218" cy="115" r="2.7" fill="#f37022" fillOpacity=".42" />
        <circle cx="195" cy="82" r="2.5" fill="white" fillOpacity=".42" />
        <circle cx="138" cy="137" r="3.2" fill="white" fillOpacity=".48" />
      </svg>
    </div>
  );
}

function AnimatedServiceDiagram({ index }: { index: number }) {
  if (index === 0) return <ServicesRadarPanel />;

  return (
    <div className={`services-diagram services-diagram-${index}`} aria-hidden="true">
      <svg viewBox="0 0 400 400" fill="none">
        <defs>
          <radialGradient id={`serviceGlow${index}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.12)" />
            <stop offset="100%" stopColor="rgba(10,10,10,0)" />
          </radialGradient>
          <linearGradient id={`serviceCard${index}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.08)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.01)" />
          </linearGradient>
        </defs>
        <circle cx="200" cy="200" r="150" fill={`url(#serviceGlow${index})`} />

        {index === 1 && (
          <>
            <g className="services-floating-card card-ai" transform="rotate(-13 81 55)">
              <rect x="23" y="20" width="117" height="70" rx="13" fill="rgba(255,255,255,.055)" stroke="white" strokeOpacity=".2" />
              <text x="81" y="55" textAnchor="middle" dominantBaseline="middle" fill="rgba(255,255,255,.5)" fontSize="17" fontFamily="Barlow, sans-serif" fontWeight="700">Alt</text>
            </g>
            <g className="services-floating-card card-list">
              <rect x="-2" y="203" width="147" height="100" rx="12" fill="rgba(255,255,255,.055)" stroke="white" strokeOpacity=".17" />
              <path d="M13 236h65M13 260h102M13 282h82" stroke="white" strokeOpacity=".16" strokeWidth="8.5" strokeLinecap="round" />
            </g>
            <rect className="services-diagram-layer layer-a services-web-main-card" x="117" y="5" width="197" height="335" rx="25" fill="rgba(24,24,24,.9)" stroke="white" strokeOpacity=".18" />
            <rect className="services-web-top-slot" x="152" y="40" width="128" height="57" rx="13" fill="white" fillOpacity=".055" stroke="white" strokeOpacity=".08" />
            <path className="services-web-orange-bar" d="M175 69h82" stroke="#f37022" strokeWidth="7" strokeLinecap="round" />
            <rect className="services-web-body-slot" x="152" y="117" width="128" height="185" rx="17" fill="white" fillOpacity=".042" stroke="white" strokeOpacity=".07" />
            <circle className="services-diagram-node node-a" cx="216" cy="203" r="34" fill="white" fillOpacity=".13" />
            <path className="services-web-plus" d="M216 185v36M198 203h36" stroke="white" strokeOpacity=".82" strokeWidth="4.3" strokeLinecap="round" />
            <g className="services-floating-card card-f4" transform="rotate(15 293 368)">
              <rect x="246" y="339" width="94" height="58" rx="11" fill="rgba(38,38,38,.72)" stroke="white" strokeOpacity=".24" />
              <text x="293" y="368" textAnchor="middle" dominantBaseline="middle" fill="rgba(255,255,255,.62)" fontSize="14" fontFamily="Barlow, sans-serif" fontWeight="700">F4</text>
            </g>
          </>
        )}

        {index === 2 && (
          <>
            <ellipse cx="208" cy="185" rx="122" ry="66" fill="white" fillOpacity=".047" />
            <rect className="services-diagram-layer layer-a services-marketing-back-card" x="58" y="48" width="184" height="124" rx="13" fill="rgba(18,18,18,.72)" stroke="white" strokeOpacity=".24" />
            <rect className="services-diagram-layer layer-b services-marketing-front-card" x="95" y="84" width="218" height="146" rx="13" fill="rgba(18,18,18,.86)" stroke="white" strokeOpacity=".34" />
            <circle cx="140" cy="124" r="19" fill="white" fillOpacity=".065" stroke="white" strokeOpacity=".11" />
            <path d="M174 117h90M174 136h62" stroke="white" strokeOpacity=".23" strokeWidth="7" strokeLinecap="round" />
            <rect x="117" y="174" width="172" height="38" rx="9" fill="white" fillOpacity=".042" />
            <rect className="services-marketing-button" x="130" y="246" width="82" height="32" rx="16" fill="white" fillOpacity=".115" stroke="white" strokeOpacity=".34" />
            <path d="M154 262h36" stroke="white" strokeOpacity=".9" strokeWidth="5" strokeLinecap="round" />
          </>
        )}

        {index === 3 && (
          <>
            <rect className="services-diagram-layer layer-a services-mobile-curve-card" x="104" y="62" width="184" height="184" rx="14" fill="rgba(27,27,27,.9)" stroke="white" strokeOpacity=".28" />
            <g className="services-mobile-inner-diagram">
              <path d="M126 106h138M126 151h138M126 196h138M148 82v140M193 82v140M238 82v140" stroke="white" strokeOpacity=".04" strokeWidth="1" />
              <path className="services-mobile-handle-line" d="M120 106 166 76M242 154 196 216" stroke="white" strokeOpacity=".46" strokeWidth="1.35" strokeDasharray="4 5" />
              <path className="services-mobile-curve" d="M120 106 C148 114, 160 178, 193 184 C213 188, 227 170, 242 154" stroke="#f37022" strokeWidth="3.1" strokeLinecap="round" fill="none" />
              <rect x="115.5" y="101.5" width="9" height="9" fill="white" fillOpacity=".9" />
              <rect x="237.5" y="149.5" width="9" height="9" fill="white" fillOpacity=".9" />
              <circle cx="166" cy="76" r="3.2" fill="white" fillOpacity=".9" />
              <circle cx="196" cy="216" r="3.2" fill="white" fillOpacity=".9" />
            </g>
          </>
        )}

        {index === 4 && (
          <>
            <rect className="services-diagram-layer layer-a services-design-browser" x="62" y="76" width="224" height="190" rx="12" fill="rgba(18,18,18,.86)" stroke="white" strokeOpacity=".21" />
            <rect className="services-design-topbar" x="78" y="94" width="190" height="32" rx="6" fill="white" fillOpacity=".045" />
            <rect className="services-design-hero-block" x="78" y="142" width="120" height="112" rx="8" fill="white" fillOpacity=".07" />
            <rect className="services-design-side-block side-a" x="210" y="142" width="62" height="53" rx="7" fill="white" fillOpacity=".046" />
            <rect className="services-design-side-block side-b" x="210" y="204" width="62" height="53" rx="7" fill="white" fillOpacity=".042" />
            <g className="services-design-chip">
              <rect x="224" y="44" width="60" height="32" rx="6" fill="rgba(243,112,34,.11)" stroke="#f37022" strokeOpacity=".68" />
              <circle cx="240" cy="60" r="3.1" fill="#f37022" />
              <path d="M254 60h17" stroke="white" strokeOpacity=".82" strokeWidth="3" strokeLinecap="round" />
            </g>
          </>
        )}

        {index === 5 && (
          <>
            <defs>
              <linearGradient id="servicesGraphicPanel" x1="6" y1="6" x2="104" y2="72" gradientUnits="userSpaceOnUse">
                <stop stopColor="rgba(255,255,255,.08)" />
                <stop offset=".56" stopColor="rgba(255,255,255,.038)" />
                <stop offset="1" stopColor="rgba(255,255,255,.016)" />
              </linearGradient>
              <radialGradient id="servicesGraphicKnob" cx="32%" cy="28%" r="74%">
                <stop stopColor="#ffbd82" />
                <stop offset=".42" stopColor="#f37022" stopOpacity=".98" />
                <stop offset="1" stopColor="#f37022" stopOpacity=".06" />
              </radialGradient>
              <radialGradient id="servicesGraphicGaugeGlow" cx="50%" cy="50%" r="70%">
                <stop stopColor="#f37022" stopOpacity=".24" />
                <stop offset="1" stopColor="#f37022" stopOpacity="0" />
              </radialGradient>
            </defs>
            <g transform="translate(74 82) scale(2.25)">
              <rect x="5.5" y="5.5" width="99" height="72" rx="7" fill="url(#servicesGraphicPanel)" stroke="white" strokeOpacity=".15" />
              <path d="M14.5 15.7h39.5M14.5 22.5h24" stroke="white" strokeOpacity=".64" strokeWidth="3.2" strokeLinecap="round" />
              <g className="graphic-list">
                <rect x="14.5" y="33.1" width="4.6" height="4.6" rx="1" fill="#f37022" fillOpacity=".86" />
                <path d="M24.5 35.4h28" stroke="white" strokeOpacity=".21" strokeWidth="2.05" strokeLinecap="round" />
                <rect x="14.5" y="43.2" width="4.6" height="4.6" rx="1" fill="white" fillOpacity=".08" />
                <path d="M24.5 45.5h35.5" stroke="white" strokeOpacity=".17" strokeWidth="2.05" strokeLinecap="round" />
                <rect x="14.5" y="53.4" width="4.6" height="4.6" rx="1" fill="white" fillOpacity=".07" />
                <path d="M24.5 55.7h23" stroke="white" strokeOpacity=".15" strokeWidth="2.05" strokeLinecap="round" />
              </g>
              <g className="graphic-gauge">
                <circle cx="78.2" cy="36" r="26.8" fill="url(#servicesGraphicGaugeGlow)" />
                <circle cx="78.2" cy="36" r="21.5" fill="none" stroke="white" strokeOpacity=".052" strokeWidth="1.1" />
                <circle cx="78.2" cy="36" r="15.2" fill="none" stroke="white" strokeOpacity=".072" strokeWidth="1.05" />
                <path className="graphic-gauge-arc" d="M56.9 39.1A21.5 21.5 0 0 0 94.7 49.8" stroke="#f37022" strokeOpacity=".88" strokeWidth="3.5" strokeLinecap="round" />
                <path className="graphic-gauge-arc graphic-gauge-arc-short" d="M95.8 27.3A21.5 21.5 0 0 1 97.8 41.6" stroke="#f37022" strokeOpacity=".92" strokeWidth="3.5" strokeLinecap="round" />
                <circle className="graphic-gauge-dot" cx="78.2" cy="36" r="3.1" fill="#f37022" />
                <circle className="graphic-gauge-pulse" cx="78.2" cy="36" r="7.1" fill="none" stroke="#f37022" strokeOpacity=".11" strokeWidth="1" />
              </g>
              <g className="graphic-control">
                <rect x="27" y="63" width="55" height="17.2" rx="4.5" fill="white" fillOpacity=".055" stroke="white" strokeOpacity=".055" />
                <rect x="32" y="68" width="9" height="10.8" rx="2" fill="#f37022" />
                <path d="M47 68.9h29" stroke="white" strokeOpacity=".3" strokeWidth="1.9" strokeLinecap="round" />
                <path d="M47 74.2h17" stroke="white" strokeOpacity=".18" strokeWidth="1.65" strokeLinecap="round" />
                <circle className="graphic-knob" cx="80" cy="65.2" r="9.3" fill="url(#servicesGraphicKnob)" />
                <circle cx="80" cy="65.2" r="3.1" fill="#ffc08c" fillOpacity=".5" />
              </g>
            </g>
          </>
        )}

        {index >= 6 && (
          <>
            <rect className="services-diagram-layer layer-a" x="42" y="82" width="316" height="236" rx="18" fill={`url(#serviceCard${index})`} stroke="white" strokeOpacity=".14" />
            <path d="M70 138h78M70 166h120M70 194h94" stroke="white" strokeOpacity=".12" strokeWidth="6" strokeLinecap="round" />
            <path className="services-diagram-line" d="M70 260 C112 210, 150 288, 198 218 C232 168, 276 202, 326 142" stroke="#f37022" strokeWidth="5" strokeLinecap="round" />
            <circle className="services-diagram-node node-a" cx="70" cy="260" r="5" fill="#f37022" />
            <circle className="services-diagram-node node-b" cx="198" cy="218" r="5" fill="white" fillOpacity=".7" />
            <circle className="services-diagram-node node-c" cx="326" cy="142" r="5" fill="#f37022" />
            <rect className="services-diagram-chip chip-a" x="244" y="236" width="52" height="24" rx="8" fill="#f37022" fillOpacity=".16" stroke="#f37022" strokeOpacity=".42" />
          </>
        )}
      </svg>
    </div>
  );
}

function ServiceCapability({ service, index }: { service: (typeof services)[number]; index: number }) {
  const featureItems = ['Cloud-Native Architecture', 'Conversion Optimization', 'Deep-Tech Integration'];
  const isFullWidth = index === 0 || index === 7;
  const reverse = index % 2 === 1;

  return (
    <section className="services-capability group relative overflow-hidden border-t border-white/5 px-6 py-12 lg:px-8 lg:py-20">
      <div className="pointer-events-none absolute inset-0 opacity-5 transition-opacity duration-1000 group-hover:opacity-15">
        <div className={`absolute top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-samarix/20 blur-[120px] ${index % 2 ? 'left-[10%]' : 'right-[10%]'}`} />
      </div>

      <div
        className={`services-capability-content relative z-10 mx-auto max-w-7xl ${
          isFullWidth
            ? 'flex flex-col items-center text-center'
            : 'flex flex-col items-center gap-16 lg:flex-row lg:gap-[104px]'
        }`}
      >
        <div
          className={`services-copy-block flex flex-col ${
            isFullWidth
              ? 'order-1 mb-16 max-w-4xl items-center'
              : `order-2 max-w-[560px] flex-1 ${reverse ? 'lg:order-2' : 'lg:order-1'}`
          }`}
        >
          <div className={`services-heading-mark mb-6 flex items-center gap-4 ${isFullWidth ? 'justify-center' : ''}`}>
            <span className="services-number transition-opacity duration-1000">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="services-number-line h-px w-16 bg-samarix/30" />
          </div>
          <h2 className="services-capability-title mb-2 text-[clamp(34px,4vw,54px)] font-bold leading-[1.08] tracking-tight text-white">
            {service.title}
          </h2>
          <h3 className="services-subtitle font-script mb-4 text-xl italic text-samarix opacity-80 lg:text-2xl">
            Digital Innovation & Engineering
          </h3>
          <p className={`services-description mb-8 max-w-3xl text-lg leading-relaxed text-white/60 lg:text-xl ${isFullWidth ? '' : 'lg:hidden'}`}>
            {service.description}
          </p>
          <div className={`services-feature-grid grid grid-cols-1 gap-x-9 gap-y-4 md:grid-cols-2 ${isFullWidth ? 'mx-auto max-w-2xl' : ''}`}>
            {featureItems.map((feature) => (
              <div key={feature} className="services-feature-item flex items-center gap-3">
                <div className="services-feature-icon flex h-5 w-5 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-colors group-hover:border-samarix/30">
                  <svg aria-hidden="true" className="h-3 w-3 text-samarix" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2" />
                    <circle cx="12" cy="12" r="2.5" fill="currentColor" />
                  </svg>
                </div>
                <span className="services-feature-label text-sm font-medium text-white/50">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <div
          className={`services-visual-wrap flex w-full justify-center ${
            isFullWidth
              ? 'order-2 max-w-5xl'
              : `order-1 max-w-[500px] flex-1 ${reverse ? 'lg:order-1' : 'lg:order-2'}`
          }`}
        >
          <div
            className={`services-illustration relative z-10 flex w-full items-center justify-center overflow-hidden rounded-[48px] border border-white/5 bg-[#0a0a0a]/30 p-8 shadow-[0_30px_100px_rgba(0,0,0,0.5)] lg:p-12 ${
              isFullWidth ? 'min-h-[500px] lg:min-h-[560px]' : 'min-h-[416px] lg:rounded-[38px]'
            }`}
          >
            <div className="absolute inset-0 grid grid-cols-4 divide-x divide-white/[0.025] opacity-60" />
            <AnimatedServiceDiagram index={index} />
            <div className="absolute left-8 top-8 h-2 w-2 rounded-full bg-samarix opacity-40 shadow-[0_0_10px_#F37022]" />
            <div className="absolute right-8 top-8 h-px w-16 bg-white opacity-10" />
            <div className="absolute bottom-8 left-8 h-px w-16 bg-white opacity-10" />
            <div className="absolute bottom-12 right-12 select-none text-[10px] font-bold uppercase tracking-[0.3em] text-white/10">
              Samarix // Cap-{String(index + 1).padStart(2, '0')}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutRadarVisual() {
  return (
    <div className="about-radar pointer-events-none absolute -bottom-8 -right-8 h-[180px] w-[180px] opacity-60 transition-all duration-1000 group-hover:opacity-100 lg:h-[480px] lg:w-[480px]">
      <svg viewBox="0 0 400 400" fill="none" aria-hidden="true" className="h-full w-full overflow-visible">
        <defs>
          <filter id="hyperGlowInnoClone" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="15" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <linearGradient id="orbitGradClone" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F37022" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#F37022" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g transform="translate(200 200)">
          <circle className="about-radar-glow-core" r="120" fill="url(#orbitGradClone)" filter="url(#hyperGlowInnoClone)" />

          <g className="about-radar-orbit-outer">
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 0 0"
              to="360 0 0"
              dur="20s"
              repeatCount="indefinite"
            />
            <circle r="140" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="10 20" />
            <circle r="138" fill="none" stroke="rgba(255,255,255,0.02)" strokeWidth="4" />
            <circle cx="140" cy="0" r="4" fill="#fff" filter="url(#hyperGlowInnoClone)" />
          </g>

          <g className="about-radar-orbit-inner">
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 0 0"
              to="-360 0 0"
              dur="15s"
              repeatCount="indefinite"
            />
            <circle r="100" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" strokeDasharray="5 15" />
            <circle cx="-100" cy="0" r="3" fill="#F37022" filter="url(#hyperGlowInnoClone)" />
          </g>

          <g className="about-radar-center-target transition-transform duration-1000 group-hover:scale-110">
            <circle r="44" fill="rgba(10,10,10,0.86)" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
            <circle r="27" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
            <circle r="13" fill="#F37022" filter="url(#hyperGlowInnoClone)" />
            <path className="about-radar-axis-pulse" d="M -36 0 L -48 0 M 36 0 L 48 0 M 0 -36 L 0 -48 M 0 36 L 0 48" stroke="#fff" strokeWidth="1.25" strokeLinecap="round" opacity="0.55" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function AboutQualityVisual() {
  return (
    <div className="about-quality-visual pointer-events-none absolute -bottom-2 -right-2 h-[100px] w-[100px] opacity-60 transition-all duration-700 group-hover:opacity-100 lg:h-[160px] lg:w-[160px]">
      <svg viewBox="0 0 200 200" fill="none" aria-hidden="true" className="h-full w-full overflow-visible">
        <defs>
          <filter id="glassRefractClone" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <linearGradient id="shieldGradClone" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.25)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.02)" />
          </linearGradient>
          <linearGradient id="lightSweepGradClone" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,255,255,0)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.5)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
        </defs>
        <g transform="translate(10 10) rotate(-5)">
          <path d="M 40 40 Q 100 20 160 40 L 160 110 Q 100 160 40 110 Z" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
          <path d="M 50 50 Q 100 35 150 50 L 150 100 Q 100 145 50 100 Z" fill="url(#shieldGradClone)" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" filter="url(#glassRefractClone)" />
          <path d="M 52 52 Q 100 38 148 52" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
          <path className="about-quality-check" d="M 80 95 L 95 110 L 130 75" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" filter="url(#glassRefractClone)" />
          <rect className="about-quality-sweep" x="-50" y="50" width="300" height="40" fill="url(#lightSweepGradClone)" opacity="0.3" transform="rotate(45)" />
        </g>
      </svg>
    </div>
  );
}

function AboutScaleVisual() {
  return (
    <div className="about-scale-visual pointer-events-none absolute -bottom-2 -right-2 h-[100px] w-[100px] opacity-60 transition-all duration-700 group-hover:opacity-100 lg:h-[160px] lg:w-[160px]">
      <div className="about-scale-orbit-layer">
        <span className="about-scale-orbit-ring about-scale-orbit-ring-a" />
        <span className="about-scale-orbit-ring about-scale-orbit-ring-b" />
        <span className="about-scale-orbit-ring about-scale-orbit-ring-c" />
      </div>
      <svg viewBox="0 0 200 200" fill="none" aria-hidden="true" className="relative z-10 h-full w-full overflow-visible">
        <defs>
          <filter id="prodGlowClone" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="15" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        <g transform="translate(100 100)">
          <circle r="60" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
          {[0, 72, 144, 216, 288].map((angle, index) => (
            <circle
              key={angle}
              className="about-scale-node"
              cx={Math.cos((angle * Math.PI) / 180) * 70}
              cy={Math.sin((angle * Math.PI) / 180) * 70}
              r="3"
              fill="#fff"
              style={{ animationDelay: `${index * 0.4}s` }}
            />
          ))}
          <circle r="15" fill="#F37022" filter="url(#prodGlowClone)" opacity="0.8" />
          <path d="M -8 -8 L 8 8 M 8 -8 L -8 8" stroke="#fff" strokeWidth="2" opacity="0.6" />
        </g>
      </svg>
    </div>
  );
}

function AboutCopilotVisual() {
  return (
    <div
      className="about-copilot-reference-visual"
      style={{
        position: 'absolute',
        pointerEvents: 'none',
        top: '50%',
        right: 42,
        bottom: 'auto',
        width: 260,
        height: 86,
        opacity: 0.95,
        transform: 'translateY(-50%)',
        zIndex: 8,
        overflow: 'visible',
        transition: 'opacity 700ms ease',
      }}
    >
      <svg viewBox="0 0 260 86" fill="none" aria-hidden="true" className="h-full w-full overflow-visible">
        <defs>
          <linearGradient id="copilotReferencePanel" x1="0" y1="42" x2="260" y2="42" gradientUnits="userSpaceOnUse">
            <stop stopColor="rgba(255,255,255,0.09)" />
            <stop offset="1" stopColor="rgba(255,255,255,0.018)" />
          </linearGradient>
          <radialGradient id="copilotReferenceWarm" cx="50%" cy="50%" r="50%">
            <stop stopColor="#f37022" stopOpacity=".025" />
            <stop offset=".72" stopColor="#f37022" stopOpacity=".006" />
            <stop offset="1" stopColor="#f37022" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g className="about-copilot-reference-diagram" opacity=".96">
          <ellipse className="about-copilot-warm-field" cx="133" cy="43" rx="78" ry="26" fill="url(#copilotReferenceWarm)" />
          <path className="about-copilot-loop about-copilot-loop-top" d="M60 43C92 20 170 20 200 43" stroke="rgba(255,255,255,0.26)" strokeWidth="1.7" strokeLinecap="round" />
          <path className="about-copilot-loop about-copilot-loop-bottom" d="M60 43C92 66 170 66 200 43" stroke="rgba(255,255,255,0.2)" strokeWidth="1.7" strokeLinecap="round" />
          <path className="about-copilot-center-line" d="M66 43H194" stroke="rgba(255,255,255,0.025)" strokeWidth="1" strokeLinecap="round" />
          <g className="about-copilot-left-node" transform="translate(24 31)">
            <rect width="36" height="24" rx="2.8" fill="rgba(12,12,12,0.9)" stroke="rgba(255,255,255,0.2)" />
            <circle cx="9" cy="12" r="3.1" fill="#f37022" fillOpacity=".9" />
            <path d="M16.5 9.5h12M16.5 15.5h8" stroke="rgba(255,255,255,0.32)" strokeWidth="1.7" strokeLinecap="round" />
          </g>

          <g className="about-copilot-right-node" transform="translate(200 31)">
            <rect width="36" height="24" rx="2.8" fill="rgba(12,12,12,0.9)" stroke="rgba(255,255,255,0.2)" />
            <rect x="8.5" y="7" width="19" height="10" rx="1.6" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.12)" />
            <rect x="11.5" y="10" width="6" height="5" rx="0.8" fill="rgba(255,255,255,0.46)" />
            <path d="M20 10.5h5.5M20 14.2h4" stroke="rgba(255,255,255,0.26)" strokeWidth="1.25" strokeLinecap="round" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function AboutValueVisual({ index }: { index: number }) {
  if (index === 0) return <AboutRadarVisual />;
  if (index === 1) return <AboutQualityVisual />;
  if (index === 2) return <AboutScaleVisual />;
  return <AboutCopilotVisual />;
}

function AnimatedStat({ value, label, index }: { value: string; label: string; index: number }) {
  const statRef = useRef<HTMLDivElement | null>(null);
  const [displayValue, setDisplayValue] = useState(0);
  const targetValue = Number.parseInt(value, 10);
  const suffix = value.replace(/[\d,.]/g, '');

  useEffect(() => {
    const element = statRef.current;
    if (!element || Number.isNaN(targetValue)) return;

    let animationFrame = 0;
    let startTime = 0;
    let startDelay = 0;
    let hasAnimated = false;

    const resetAnimation = () => {
      window.clearTimeout(startDelay);
      cancelAnimationFrame(animationFrame);
      startTime = 0;
      hasAnimated = false;
      setDisplayValue(0);
    };

    const animate = (time: number) => {
      if (!startTime) startTime = time;

      const duration = 2200;
      const progress = Math.min((time - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setDisplayValue(Math.round(targetValue * easedProgress));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.06) {
          resetAnimation();
          return;
        }

        if (entry.intersectionRatio < 0.16 || hasAnimated) return;

        hasAnimated = true;
        resetAnimation();
        hasAnimated = true;
        startDelay = window.setTimeout(() => {
          animationFrame = requestAnimationFrame(animate);
        }, index * 220);
      },
      { threshold: [0, 0.06, 0.16, 0.45, 0.75], rootMargin: '0px 0px -4% 0px' },
    );

    observer.observe(element);

    return () => {
      resetAnimation();
      observer.disconnect();
    };
  }, [index, targetValue]);

  return (
    <div
      ref={statRef}
      className={`flex flex-col items-start justify-center p-8 lg:p-12 ${
        index === 2 ? 'col-span-2 md:col-span-1' : 'border-b border-white/5 md:border-b-0 md:border-r'
      }`}
      aria-label={`${value} ${label}`}
    >
      <span
        className="about-stat-number mb-2 text-[3rem] font-bold leading-none text-samarix lg:text-[4rem]"
        style={{
          fontFamily: 'Inter, Roboto, Arial, sans-serif',
        }}
      >
        <span className={`about-stat-digits${index === 2 ? ' about-stat-digits-spaced' : ''}`}>
          {String(displayValue)
            .split('')
            .map((digit, digitIndex) => (
              <span className="about-stat-digit" key={`${digit}-${digitIndex}`}>
                {digit}
              </span>
            ))}
        </span>
        {suffix ? <span className="about-stat-suffix">{suffix}</span> : null}
      </span>
      <span
        className="about-stat-label inline-flex flex-col text-[13px] leading-[1.4] text-white/70"
        style={{
          fontFamily: 'Inter, Roboto, Arial, sans-serif',
          fontWeight: 650,
        }}
      >
        {label}
        <span
          aria-hidden="true"
          style={{
            display: 'block',
            width: '100%',
            maxWidth: 158,
            height: 2,
            marginTop: 8,
            borderRadius: 999,
            background: 'linear-gradient(90deg, rgba(0, 0, 0, 0.92), rgba(0, 0, 0, 0.16))',
          }}
        />
      </span>
    </div>
  );
}

export type { Page };

export {
  navItems,
  CONTACT_EMAIL,
  SUPPORT_EMAIL,
  WHATSAPP_URL,
  floatingWhatsappClass,
  pagePaths,
  navTargets,
  socialLinks,
  navigateToPage,
  projectCards,
  assetImageFiles,
  assetImages,
  heroVideoUrl,
  aboutItems,
  stats,
  aboutValues,
  aboutSpecialties,
  founders,
  contactBullets,
  services,
  projects,
  testimonialRowOne,
  testimonialRowTwo,
  projectDetails,
  archiveProjects,
  getProjectFallbackIndex,
  getProjectPath,
  blogPosts,
  blogDetails,
  getInitialPage,
  BackgroundVideo,
  Logo,
  ArrowIcon,
  CaseStudyArrowIcon,
  ClockMetaIcon,
  BookmarkMetaIcon,
  ShareNodeIcon,
  NextProjectArrowIcon,
  CheckIcon,
  UploadIcon,
  MiniIcon,
  ServiceIllustration,
  WhatsappIcon,
  FloatingWhatsappButton,
  SocialIcon,
  Header,
  ScrollProgressBar,
  PageTransitionOverlay,
  ImagePlaceholder,
  AnimatedBrandStat,
  HomeStatsShowcaseSection,
  AboutSection,
  ProjectRail,
  FeaturedProjects,
  FeaturedProjectImage,
  ProjectImage,
  FeaturedProjectsGrid,
  ContactSection,
  StarIcon,
  QuoteIcon,
  TestimonialCard,
  TestimonialsSection,
  CalendarIcon,
  FooterGlobeIcon,
  StudioArrowIcon,
  HomeStudioSection,
  FooterCtaBadge,
  FooterCtaSection,
  ContactFooter,
  ServicesSection,
  ServicesRadarPanel,
  AnimatedServiceDiagram,
  ServiceCapability,
  AboutRadarVisual,
  AboutQualityVisual,
  AboutScaleVisual,
  AboutCopilotVisual,
  AboutValueVisual,
  AnimatedStat,
};
