import {
    Video,
    Search,
    FileText,
    Target,
    ShieldCheck,
    Palette,
    TrendingUp,
    BarChart,
    Globe,
    Code,
    Database,
    Layout,
    Smartphone,
    Zap,
    Users
} from 'lucide-react';

export interface ServiceSection {
    title?: string;
    subtitle?: string;
    content: string;
    list?: string[];
    image?: string;
    type?: 'text' | 'list' | 'process' | 'grid' | 'highlight';
}

export interface ServiceFAQ {
    question: string;
    answer: string;
}

export interface ServiceData {
    id: string;
    slug: string;
    title: string;
    icon: any;
    image: string;
    tagline: string;
    heroDescription: string;
    /** Page headline, worded the way people search. */
    h1: string;
    seoTitle: string;
    metaDescription: string;
    /** Answers "what is this and who does it" in one paragraph that stands on its own. */
    summary: string;
    /** Project ids that show this service at work. */
    caseStudies: string[];
    sections: ServiceSection[];
    faqs: ServiceFAQ[];
    features: string[]; // For the grid card
    desc: string; // Short desc for the grid card
}

export const services: ServiceData[] = [
    // Priority 1: Core product-building service
    {
        id: 'android-ios-development',
        slug: 'android-ios-development',
        title: 'Android and iOS Development',
        icon: Smartphone,
        image: '/images/services/ui_ux_design_1768164866638.png',
        tagline: 'Transforming Ideas into Powerful Mobile Experiences',
        heroDescription: 'In a mobile-first world, your business needs to be in your customers’ pockets. We design and develop high-performance Android and iOS applications that offer seamless user experiences, robust functionality, and scalable architecture.',
        h1: 'Mobile app development in Delhi',
        seoTitle: 'Mobile App Development Company in Delhi | MarkTale',
        metaDescription: 'Android, iOS and Flutter app development company in Delhi NCR and Dubai. We design, build, launch and market apps like CabTale and Local Ride.',
        summary: 'MarkTale is a mobile app development company in New Delhi. We design, build and launch Android and iOS apps, native or with Flutter and React Native, and then market them. Past work includes CabTale, which passed 1 million downloads, and Local Ride, which completed over 100,000 rides.',
        caseStudies: ['cabtale', 'local-ride'],
        desc: "Developing high-performance, user-centric mobile applications for Android and iOS platforms.",
        features: ["Native Development", "Cross-Platform Solutions", "App Store Optimization"],
        sections: [
            {
                type: 'text',
                title: 'Mobile Excellence',
                content: 'We build apps that people love to use. From intuitive interfaces to lightning-fast performance, our mobile solutions are engineered to deliver value. Whether you need a native app for maximum performance or a cross-platform solution for faster time-to-market, we have the expertise to bring your vision to life.'
            },
            {
                type: 'list',
                title: 'Our Mobile Services',
                content: 'End-to-end mobile development capabilities.',
                list: [
                    'iOS App Development (Swift/SwiftUI)',
                    'Android App Development (Kotlin/Jetpack Compose)',
                    'Cross-Platform Development (React Native/Flutter)',
                    'App Maintenance & Updates',
                    'Mobile UI/UX Design'
                ]
            },
            {
                type: 'process',
                title: 'App Development Lifecycle',
                content: 'From napkin sketch to App Store launch.',
                list: [
                    'Strategy & Specs: Defining core features and user flows.',
                    'Design: Creating wireframes and high-fidelity mockups.',
                    'Development: Agile coding cycles with regular builds.',
                    'Testing: Rigorous QA across devices and OS versions.',
                    'Launch: Handling App Store and Play Store submission processes.'
                ]
            }
        ],
        faqs: [
            {
                question: 'Do you build for both iPhone and Android?',
                answer: 'Yes, we specialize in both native iOS and Android development, as well as cross-platform frameworks like React Native and Flutter.'
            },
            {
                question: 'How long does it take to build an app?',
                answer: 'A simple app can take 3-4 months, while more complex enterprise applications may take 6+ months.'
            },
            {
                question: 'How much does it cost to build an app in India?',
                answer: 'It depends on the number of screens, whether you need Android, iOS or both, and what the app connects to, such as payments, maps or live tracking. We scope the features with you first and then give a fixed quote, so you know the cost before any code is written.'
            },
            {
                question: 'Should I choose Flutter, React Native or a native app?',
                answer: 'Flutter and React Native share one codebase across Android and iOS, so they are usually faster and cheaper to launch. Native Swift or Kotlin makes sense when an app leans heavily on device hardware or needs the highest performance. We recommend one after we have seen your feature list.'
            },
            {
                question: 'Can you market the app after launch?',
                answer: 'Yes. The same team handles app store optimisation, launch campaigns and paid user acquisition.'
            }
        ]
    },
    // Priority 2: Foundational service - entry point for most clients
    {
        id: 'web-development',
        slug: 'web-development',
        title: 'Web Development Services',
        icon: Globe,
        image: '/images/services/web_development_1768164760639.png',
        tagline: 'Your Partner For High-Performing Web Development',
        heroDescription: 'We deliver web development services engineered for performance, scalability, and long-term business growth. Our approach blends technical excellence, conversion-focused design, and strategic architecture to create digital experiences that attract, engage, and convert.',
        h1: 'Website development in Delhi',
        seoTitle: 'Website Development Company in Delhi | MarkTale',
        metaDescription: 'Website design and development company in Delhi NCR and Dubai. Fast, SEO-ready business, Shopify and WordPress websites built to bring enquiries.',
        summary: 'MarkTale is a website design and development company in New Delhi. We build business websites, online stores and web apps with Next.js, WordPress, Shopify and WooCommerce. Every site is mobile-friendly, fast and set up for Google search from day one.',
        caseStudies: ['bg-foods', 'mentorleap', 'last-mile-care'],
        desc: "Building robust, scalable, and high-performance websites that serve as the foundation of your digital presence.",
        features: ["Responsive Design", "Custom Solutions", "Seamless Integration"],
        sections: [
            {
                type: 'text',
                title: 'Strategic Web Solutions',
                content: 'Our team works as a strategic extension of your business, aligning development decisions with your goals. From startups to enterprises, we craft custom web solutions that reflect your brand identity, support operational efficiency, and future-proof your digital presence. Every website we build is designed to perform flawlessly across devices, load at lightning speed, and support measurable outcomes—from lead generation to eCommerce revenue.'
            },
            {
                type: 'highlight',
                title: 'Start Your Project Today',
                content: 'A high-performing website begins with a clear strategy and a disciplined execution plan. We initiate every project with a deep understanding of your objectives, audience behavior, and competitive landscape. This foundation enables us to build secure, scalable, and SEO-ready websites that perform from day one. Our process is transparent and collaborative, ensuring timely delivery without compromising quality. Whether launching a new platform or modernizing an existing one, we help you move forward with confidence.'
            },
            {
                type: 'text',
                title: 'Is Your Website Driving Customers Away?',
                content: 'Slow load times, outdated interfaces, poor mobile responsiveness, and confusing navigation cost businesses valuable opportunities. A website that fails to communicate value or guide users effectively erodes trust and diminishes conversions. We eliminate friction points through performance optimization, UX refinement, and conversion-focused layouts. By improving page speed, accessibility, and content hierarchy, we transform underperforming websites into powerful acquisition and engagement tools.'
            },
            {
                type: 'list',
                title: 'What Sets Us Apart: A Team That Builds Winning Websites',
                content: 'Our strength lies in our multidisciplinary expertise. We combine front-end engineering, back-end development, UI/UX design, and technical SEO into a single, cohesive workflow. This integrated approach ensures every component of your website works together seamlessly. We do not rely on templates. Every solution is purpose-built to deliver results.',
                list: [
                    'Custom development tailored to your business logic',
                    'Clean, maintainable code for long-term scalability',
                    'SEO-first architecture that supports organic visibility',
                    'Security best practices to protect data and users',
                    'Performance optimization for faster load times and higher engagement'
                ]
            },
            {
                type: 'process',
                title: 'Our Proven Framework for High-Performing Websites',
                content: 'We follow a structured framework that transforms ideas into measurable outcomes:',
                list: [
                    'Discovery & Strategy: We define goals, success metrics, and technical requirements. Audience research and competitor analysis inform design and functionality decisions.',
                    'UX/UI Design: User journeys are mapped to reduce friction and guide actions. Visual design reinforces brand credibility while prioritizing usability and accessibility.',
                    'Development & Integration: Our developers implement robust architectures using modern frameworks and secure coding standards. Third-party integrations, APIs, and CMS configurations are executed with precision.',
                    'Quality Assurance & Optimization: Rigorous testing ensures cross-browser compatibility, responsive performance, and security compliance. Speed optimization and on-page SEO are finalized before launch.',
                    'Launch & Continuous Improvement: Post-launch monitoring and analytics guide ongoing enhancements, ensuring sustained performance and growth.'
                ]
            },
            {
                type: 'grid',
                title: 'Choosing the Right Platform to Match Your Vision',
                content: 'Selecting the right technology stack is critical. We recommend platforms based on your objectives, scalability needs, and operational workflows. Each platform is implemented with best practices to ensure speed, security, and maintainability.',
                list: [
                    'Custom Web Development for complex business logic and enterprise requirements',
                    'WordPress Development for flexible content management and SEO-friendly publishing',
                    'ECommerce Platforms such as Shopify or WooCommerce for conversion-driven online stores',
                    'Headless CMS Solutions for omnichannel content delivery and performance'
                ]
            },
            {
                type: 'text',
                title: 'A Strategic Blueprint for Websites That Convert',
                content: 'Conversion is not accidental—it is engineered. We design websites with clear value propositions, strategic calls-to-action, and data-driven layouts that guide users toward desired outcomes.'
            },
            {
                type: 'list',
                subtitle: 'Our conversion strategy includes:',
                content: 'This blueprint ensures your website functions as a reliable revenue and lead-generation asset. If you are a mid-sized or enterprise-level company looking for an effective and adaptable e-commerce solution, Magento and MarkTale’s expertise are the ideal combination for success.',
                list: [
                    'Intuitive navigation and content hierarchy',
                    'Persuasive messaging aligned with user intent',
                    'Optimized forms and checkout flows',
                    'Trust signals such as testimonials, certifications, and social proof',
                    'Analytics integration for continuous optimization'
                ]
            },
            {
                type: 'highlight',
                title: 'Results That Speak for Themselves',
                content: 'Our clients experience tangible improvements in performance and ROI. Faster load times reduce bounce rates, improved UX increases engagement, and SEO-optimized structures drive sustainable organic traffic. Common outcomes include: Higher search engine visibility, Increased conversion rates, Improved user retention, and Reduced maintenance costs through scalable architecture. These results are achieved through disciplined execution and a relentless focus on performance.'
            }
        ],
        faqs: [
            {
                question: 'How long does a web development project take?',
                answer: 'Project timelines vary based on complexity, features, and integrations. Most projects range from several weeks to a few months, with clear milestones throughout.'
            },
            {
                question: 'Do you provide SEO-ready websites?',
                answer: 'Yes. Every website is built with technical SEO best practices, including clean URLs, optimized page speed, mobile responsiveness, and structured data readiness.'
            },
            {
                question: 'Can you redesign an existing website?',
                answer: 'We specialize in website redesigns that improve performance, usability, and conversions while preserving brand equity.'
            },
            {
                question: 'Is ongoing support available after launch?',
                answer: 'We offer maintenance, performance monitoring, and continuous optimization to ensure long-term success.'
            },
            {
                question: 'Do you build secure websites?',
                answer: 'Security is embedded into our development process, including SSL implementation, secure authentication, and regular updates.'
            },
            {
                question: 'How much does a website cost in India?',
                answer: 'The price depends on the number of pages, whether you sell online, and the integrations you need. A small business website costs far less than a custom store or web app. Tell us what you need and we will send a clear quote with no hidden fees.'
            },
            {
                question: 'Which is better for my website: WordPress, Shopify or custom?',
                answer: 'Shopify suits most online stores. WordPress suits content-heavy sites your own team will edit. Custom development with a framework such as Next.js suits sites that need speed, unusual features or room to grow.'
            }
        ]
    },
    // Priority 3: Strategy before execution
    {
        id: 'market-research',
        slug: 'market-research',
        title: 'Market Research',
        icon: Search,
        image: '/images/services/market_research_1768164791783.png',
        tagline: 'Data-Driven Insights for Confident Decisions',
        heroDescription: 'Stop guessing and start knowing. Our in-depth market research services provide the concrete data and behavioral insights you need to de-risk your business decisions, identify new opportunities, and outmaneuver the competition.',
        h1: 'Market research in Delhi',
        seoTitle: 'Market Research Company in Delhi NCR | MarkTale',
        metaDescription: 'Market research company in Delhi for surveys, focus groups, competitor analysis and trend research. Clear findings you can act on before you launch.',
        summary: 'MarkTale is a market research company in New Delhi. We run consumer surveys, focus groups, interviews and competitor analysis, then turn the findings into a clear recommendation: who to sell to, what to say and how to price it.',
        caseStudies: ['dee-cee-accessories', 'cabtale'],
        desc: "In-depth understanding of audience needs, pain points, and preferences through qualitative and quantitative analysis.",
        features: ["Qualitative Research", "Quantitative Analysis", "Observational Studies"],
        sections: [
            {
                type: 'text',
                title: 'Uncovering the Truth Behind the Trends',
                content: 'We go beyond surface-level data. Our researchers dive deep into consumer psychology, market dynamics, and competitive landscapes. We use a blend of traditional and modern methodologies to uncover actionable insights that drive product innovation and marketing strategy.'
            },
            {
                type: 'grid',
                title: 'Research Methodologies',
                content: 'We employ a diverse toolkit to gather the most accurate data.',
                list: [
                    'Consumer Surveys & Polls for broad quantitative data',
                    'Focus Groups & Interviews for deep qualitative insights',
                    'Competitive Intelligence to benchmark against industry leaders',
                    'Trend Analysis to predict future market shifts'
                ]
            },
            {
                type: 'highlight',
                title: 'The Value of Insight',
                content: 'Data without interpretation is noise. We translate complex data sets into clear, strategic recommendations. Whether you are launching a new product or entering a new market, our research provides the roadmap for success.'
            }
        ],
        faqs: [
            {
                question: 'What industries do you cover?',
                answer: 'We have experience across various sectors including technology, retail, healthcare, and finance.'
            },
            {
                question: 'How do you ensure data accuracy?',
                answer: 'We use verified sample panels and rigorous statistical validation methods to ensure high-confidence results.'
            },
            {
                question: 'When should a business do market research?',
                answer: 'Before launching a product, entering a new city or country, changing prices or rebranding. It costs less to learn that an idea needs changing before the launch than after it.'
            },
            {
                question: 'What do I get at the end of a research project?',
                answer: 'A report in plain language with the data behind it, what it means for your business and what we suggest you do next.'
            }
        ]
    },
    // Priority 4: Converts research into actionable strategy
    {
        id: 'marketing-plan-development',
        slug: 'marketing-plan-development',
        title: 'Marketing Plan Development',
        icon: FileText,
        image: '/images/services/marketing_strategy_1768164808685.png',
        tagline: 'Strategic Blueprints for Sustainable Growth',
        heroDescription: 'A goal without a plan is just a wish. We develop comprehensive, data-backed marketing strategies that align with your business objectives, so every rupee spent contributes to your bottom line.',
        h1: 'Marketing strategy and planning',
        seoTitle: 'Marketing Strategy Agency in Delhi | Marketing Plans',
        metaDescription: 'Marketing strategy agency in Delhi. Get a marketing plan with target audience, channels, budget, content calendar and KPIs, ready for your team to run.',
        summary: 'MarkTale builds marketing plans for startups and growing businesses in India and the UAE. A plan covers your market, your audience, the channels to use, how to split the budget, a content calendar and the numbers that show whether it works.',
        caseStudies: ['local-ride', 'cabtale'],
        desc: "Strategic, data-driven approach to marketing, blending traditional and digital techniques to create customized solutions.",
        features: ["Comprehensive Planning", "Data-Driven Insights", "Creative Ideation"],
        sections: [
            {
                type: 'text',
                title: 'Holistic Strategy for a Fragmented World',
                content: 'In today’s omnichannel environment, consistency is key. We create integrated marketing plans that synchronize your messaging across all touchpoints—from social media and email to PR and offline advertising. Our plans are flexible, measurable, and designed to scale.'
            },
            {
                type: 'list',
                title: 'What Our Plans Include',
                content: 'Detailed roadmaps covering every aspect of your marketing ecosystem.',
                list: [
                    'Executive Summary & Market Analysis',
                    'Target Audience Personas & Journey Mapping',
                    'Channel Strategy & Budget Allocation',
                    'Content Calendar & Creative Direction',
                    'KPI Definition & Measurement Frameworks'
                ]
            },
            {
                type: 'highlight',
                title: 'Execution-Ready',
                content: 'We don’t just hand you a document and walk away. Our plans are practical and execution-ready, detailing day-to-day tactics and long-term milestones to ensure your team can hit the ground running.'
            }
        ],
        faqs: [
            {
                question: 'Is this suitable for startups?',
                answer: 'Absolutely. A solid marketing plan is even more critical for startups to ensure efficient use of limited resources.'
            },
            {
                question: 'Do you help with execution?',
                answer: 'Yes, we can seamlessly transition from planning to full-service execution as your marketing partner.'
            },
            {
                question: 'What should a marketing plan include?',
                answer: 'A market and competitor analysis, clear audience profiles, the channels you will use, a budget for each, a content calendar, and the KPIs you will measure. Ours include all of these.'
            },
            {
                question: 'Do you write go-to-market plans for new products?',
                answer: 'Yes. For Local Ride we led product strategy, brand identity and the go-to-market plan, including a city-by-city launch.'
            }
        ]
    },
    // Priority 5: Execution phase focused on ROI
    {
        id: 'performance-marketing',
        slug: 'performance-marketing',
        title: 'Performance Marketing',
        icon: TrendingUp,
        image: '/images/services/performance_marketing_1768164883170.png',
        tagline: 'Data-Focused Advertising for Maximum ROI',
        heroDescription: 'Stop wasting budget on impressions that don’t convert. Our performance marketing strategies are laser-focused on driving measurable actions—clicks, leads, and sales—at the lowest possible acquisition cost.',
        h1: 'Performance marketing agency in Delhi',
        seoTitle: 'Performance Marketing Agency in Delhi | Google & Meta Ads',
        metaDescription: 'Performance marketing agency in Delhi NCR and Dubai. We run Google Ads, Meta Ads and LinkedIn Ads that are measured in leads and sales, not clicks.',
        summary: 'MarkTale is a performance marketing agency in New Delhi. We plan and run paid campaigns on Google Ads, Facebook, Instagram and LinkedIn, and judge them by cost per lead, sales and return on ad spend. For MentorLeap, our work cut paid acquisition cost by 60%.',
        caseStudies: ['mentorleap', 'bg-foods'],
        desc: "Data-focused advertising campaigns optimized for maximum ROI and measurable impact.",
        features: ["Paid Search", "Social Ads", "Retargeting"],
        sections: [
            {
                type: 'text',
                title: 'Every Rupee Accountable',
                content: 'We manage campaigns across Google Ads, Meta (Facebook/Instagram), LinkedIn, and programmatic networks. By constantly A/B testing copy, creatives, and audiences, we ensure your budget is allocated to the highest-performing channels.'
            },
            {
                type: 'list',
                title: 'Channels We Master',
                content: 'Optimized for conversion.',
                list: [
                    'Search Engine Marketing (SEM/PPC)',
                    'Social Media Advertising',
                    'Display & Native Advertising',
                    'Conversion Rate Optimization (CRO)'
                ]
            }
        ],
        faqs: [
            {
                question: 'How do you charge?',
                answer: 'We typically work on a hybrid model of management fee plus a percentage of ad spend, incentivizing us to scale your success.'
            },
            {
                question: 'What is performance marketing?',
                answer: 'Performance marketing is paid advertising that is measured by results such as leads, sales or app installs, instead of by how many people saw the ad. Google Ads and Meta Ads are the most common channels.'
            },
            {
                question: 'Google Ads or Meta Ads: which should I use?',
                answer: 'Google Ads reaches people who are already searching for what you sell, so it suits services and urgent needs. Meta Ads creates interest among people who are not searching yet, so it suits visual products and new brands. Many businesses do best with both.'
            },
            {
                question: 'How soon do paid ads bring results?',
                answer: 'Ads can bring enquiries within days of going live. Expect the first few weeks to be spent testing audiences and creatives before costs settle.'
            }
        ]
    },
    // Priority 6: Long-term organic growth + measurement
    {
        id: 'seo-analytics',
        slug: 'seo-analytics',
        title: 'SEO & Analytics',
        icon: BarChart,
        image: '/images/services/seo_analytics_1768164897957.png',
        tagline: 'Visibility and Insights for Long-Term Growth',
        heroDescription: 'Ranking high is good; ranking for the right keywords is better. We implement white-hat SEO strategies to drive organic traffic, paired with advanced analytics to turn that traffic into actionable business intelligence.',
        h1: 'SEO services in Delhi',
        seoTitle: 'SEO Services in Delhi NCR | SEO Company | MarkTale',
        metaDescription: 'SEO company in Delhi NCR for local SEO, technical SEO, content and link building, with GA4 and Search Console reporting you can understand.',
        summary: 'MarkTale is an SEO company in New Delhi. We do technical SEO, on-page SEO, content, link building and local SEO, and report on it with Google Analytics and Search Console. We took Delhi059 to the top of Google Maps for “Indian restaurant” in its city with no ad spend.',
        caseStudies: ['delhi059', 'mentorleap', 'dee-cee-accessories'],
        desc: "Improving search engine visibility and deriving actionable insights from data to optimize performance.",
        features: ["Keyword Strategy", "Technical SEO", "Performance Tracking"],
        sections: [
            {
                type: 'text',
                title: 'Sustainable Organic Growth',
                content: 'We don’t chase algorithm fads. We build a solid foundation of technical health, authoritative content, and quality backlinks. Our analytics team then helps you make sense of the data, setting up custom dashboards to track the metrics that actually matter to your C-suite.'
            },
            {
                type: 'grid',
                title: 'SEO Pillars',
                content: 'Total site optimization.',
                list: [
                    'Technical SEO: Site speed, mobile usability, and schema markup.',
                    'On-Page SEO: Content optimization and keyword targeting.',
                    'Off-Page SEO: Link building and authority signaling.',
                    'Local SEO: Google Business Profile, reviews and map rankings.'
                ]
            }
        ],
        faqs: [
            {
                question: 'How long until I see results?',
                answer: 'SEO is a long-term strategy. Significant improvements usually take 3-6 months, but the ROI compounds over time.'
            },
            {
                question: 'How much do SEO services cost?',
                answer: 'It depends on how competitive your market is, the size of your website and how much content you need. Our monthly engagements typically start from ₹25,000. We audit the site first, so the quote matches the work.'
            },
            {
                question: 'Can you guarantee the first position on Google?',
                answer: 'No, and nobody honestly can, because Google decides the rankings. What we can commit to is the work: fixing technical problems, publishing useful content, earning good links and reporting on what changed.'
            },
            {
                question: 'What is local SEO?',
                answer: 'Local SEO helps nearby customers find you on Google Maps and in “near me” searches. It covers your Google Business Profile, your reviews, and keeping your name, address and phone number the same everywhere online.'
            },
            {
                question: 'Does SEO help my business appear in ChatGPT and Google AI Overviews?',
                answer: 'It helps. AI answers draw on pages that can be crawled, are clearly written and come from a trusted source, which is what good SEO produces. No agency can guarantee that an AI tool will mention you.'
            }
        ]
    },
    // Priority 7: Tactical service supporting performance + SEO
    {
        id: 'lead-generation',
        slug: 'lead-generation',
        title: 'Lead Generation',
        icon: Target,
        image: '/images/services/lead_generation_1768164831252.png',
        tagline: 'Fueling Your Sales Pipeline with Quality Prospects',
        heroDescription: 'Quantity is vanity; quality is sanity. Our lead generation strategies are hyper-focused on identifying and nurturing high-intent prospects who are ready to buy, maximizing your sales team’s efficiency and ROI.',
        h1: 'Lead generation company in Delhi',
        seoTitle: 'Lead Generation Company in Delhi NCR | MarkTale',
        metaDescription: 'B2B and B2C lead generation company in Delhi. We find and qualify buyers through Google Ads, LinkedIn, landing pages and email follow-up.',
        summary: 'MarkTale is a lead generation company in New Delhi for B2B and B2C businesses. We bring in enquiries through Google Ads, social media, LinkedIn, landing pages and email, then filter them so your sales team talks to people who are likely to buy.',
        caseStudies: ['local-ride', 'mentorleap'],
        desc: "Driving brand visibility and customer engagement to generate high-quality leads for your business.",
        features: ["Targeted Campaigns", "Conversion Optimization", "Pipeline Growth"],
        sections: [
            {
                type: 'text',
                title: 'Precision Targeting',
                content: 'We don’t rely on spray-and-pray tactics. Using advanced data profiling and intent monitoring, we pinpoint the exact decision-makers who need your solution. We engage them with personalized content that addresses their specific pain points, guiding them through the funnel until they are sales-ready.'
            },
            {
                type: 'grid',
                title: 'Lead Gen Channels',
                content: 'We leverage a mix of inbound and outbound channels.',
                list: [
                    'LinkedIn & B2B Social Selling',
                    'Content Syndication & Gated Assets',
                    'PPC & Display Retargeting',
                    'Email Marketing Automation'
                ]
            }
        ],
        faqs: [
            {
                question: 'How do you qualify leads?',
                answer: 'We use custom scoring models based on demographic fit and behavioral engagement (e.g., downloading a whitepaper, visiting pricing pages).'
            },
            {
                question: 'What is the difference between B2B and B2C lead generation?',
                answer: 'B2B leads are usually fewer, worth more and take longer to close, so LinkedIn, search ads and email follow-up work well. B2C leads come in larger numbers and decide faster, so Meta Ads, Google Ads and WhatsApp are often the better fit.'
            },
            {
                question: 'How do the leads reach my team?',
                answer: 'Through whatever you already use: email, WhatsApp, a spreadsheet or your CRM. We agree on this before the campaign starts, because a quick reply matters as much as the lead.'
            }
        ]
    },
    // Priority 8: Supporting service feeding marketing channels
    {
        id: 'video-content-creation',
        slug: 'video-content-creation',
        title: 'Video Content Creation',
        icon: Video,
        image: '/images/services/video_content_1768164776471.png',
        tagline: 'Visual Storytelling That Captivates and Converts',
        heroDescription: 'In a digital landscape dominated by short attention spans, video is the most powerful tool to engage your audience. We produce high-quality, narrative-driven video content that not only showcases your brand but creates meaningful emotional connections with your customers.',
        h1: 'Video production in Delhi',
        seoTitle: 'Video Production Company in Delhi | Reels & Brand Films',
        metaDescription: 'Video production company in Delhi NCR for brand films, corporate videos, product demos, ads and Instagram Reels, from script to final edit.',
        summary: 'MarkTale is a video production company in New Delhi. We make brand films, corporate videos, product demos, ad films, testimonials and Instagram Reels, and handle the script, shoot, edit, motion graphics and colour in one team.',
        caseStudies: ['last-mile-care', 'delhi059'],
        desc: "Crafting captivating video content is crucial for brands to engage their audience and showcase their products in a compelling manner.",
        features: ["High-quality production", "Storytelling", "Meaningful connections"],
        sections: [
            {
                type: 'text',
                title: 'Cinematic Excellence Meets Marketing Strategy',
                content: 'Video is more than just moving images; it is a strategic asset. Our production team blends cinematic excellence with marketing psychology to create videos that stop the scroll. From corporate documentaries to snappy social media reels, we tailor every frame to resonate with your target demographic.'
            },
            {
                type: 'list',
                title: 'Our Production Capabilities',
                content: 'We handle the entire production lifecycle, ensuring a seamless experience from concept to final cut.',
                list: [
                    'Concept Development & Scriptwriting',
                    'On-location & Studio Filming',
                    'Drone & Aerial Cinematography',
                    'Motion Graphics & Animation',
                    'Post-Production, Editing & Color Grading'
                ]
            },
            {
                type: 'process',
                title: 'From Concept to Screen',
                content: 'Our disciplined process ensures your vision is translated perfectly onto the screen.',
                list: [
                    'Pre-Production: Storyboarding, casting, and location scouting to set the stage.',
                    'Production: utilizing state-of-the-art 4K cameras and lighting for professional quality.',
                    'Post-Production: Editing, sound design, and VFX to bring the story to life.',
                    'Distribution Strategy: Formatting and optimizing content for TV, Web, or Social Media platforms.'
                ]
            }
        ],
        faqs: [
            {
                question: 'What types of videos do you produce?',
                answer: 'We produce a wide range of content including brand films, product demos, testimonials, social media shorts, and corporate training videos.'
            },
            {
                question: 'Do you provide scripts?',
                answer: 'Yes, our creative team handles scriptwriting and storyboarding to ensure your message is clear and compelling.'
            },
            {
                question: 'How long does production take?',
                answer: 'Timelines vary by project scope, but typically range from 2 to 6 weeks from concept to final delivery.'
            },
            {
                question: 'How much does a corporate video cost?',
                answer: 'It depends on the length, number of shoot days, locations, cast and how much animation it needs. Share the idea and where the video will be used, and we will quote for that scope.'
            },
            {
                question: 'Do you make Instagram Reels and short videos?',
                answer: 'Yes. We plan, shoot and edit vertical videos for Instagram Reels, YouTube Shorts and ads, one at a time or as a monthly set.'
            }
        ]
    },
    // Priority 9: Maintenance + brand trust
    {
        id: 'online-reputation-management',
        slug: 'online-reputation-management',
        title: 'Online Reputation Management',
        icon: ShieldCheck,
        image: '/images/services/online_reputation_management_1768164848177.png',
        tagline: 'Protecting and Enhancing Your Digital Legacy',
        heroDescription: 'Your reputation is your most valuable asset. We help you build, monitor, and protect your brand’s online image, ensuring that when customers search for you, they see the best version of your business.',
        h1: 'Online reputation management',
        seoTitle: 'Online Reputation Management (ORM) Company in Delhi',
        metaDescription: 'Online reputation management company in Delhi. We monitor mentions, handle reviews, respond to criticism and improve what people find on Google.',
        summary: 'Online reputation management (ORM) is the work of monitoring and improving what people find when they look up your business. MarkTale handles reviews, brand mentions, search results and crisis response for companies in India and the UAE.',
        caseStudies: ['delhi059'],
        desc: "Protecting and enhancing your brand's image across digital channels to build trust and credibility.",
        features: ["Brand Monitoring", "Review Management", "Crisis Response"],
        sections: [
            {
                type: 'text',
                title: 'Trust is the New Currency',
                content: 'A single negative review or misleading article can cost you customers. Our ORM experts work around the clock to monitor brand sentiment, suppress negative results, and amplify positive customer experiences. We turn your reputation into a competitive advantage.'
            },
            {
                type: 'list',
                title: 'Our ORM Services',
                content: 'Comprehensive protection for your brand.',
                list: [
                    '24/7 Sentiment Monitoring',
                    'Review Generation & Management',
                    'Crisis Communication & PR',
                    'Search Result Suppression & SEO'
                ]
            }
        ],
        faqs: [
            {
                question: 'Can you remove bad reviews?',
                answer: 'No one can delete a genuine review. We report the ones that break the platform’s rules, reply well to the rest, and help more of your real customers share their experience.'
            },
            {
                question: 'How do I get more Google reviews?',
                answer: 'Ask happy customers at the right moment and make it easy with a direct link or QR code. We built a review request into the dining experience at Delhi059, which now has more than 650 Google reviews. Paying for reviews is against Google’s rules, so we do not offer it.'
            },
            {
                question: 'How should a business reply to a bad review?',
                answer: 'Reply quickly and politely, say what you will do about the problem, and move the details to a private channel. Future customers read the reply as closely as the review.'
            }
        ]
    },
    // Social media and branding: sold in every plan, so each gets its own page
    {
        id: 'social-media-marketing',
        slug: 'social-media-marketing',
        title: 'Social Media Marketing',
        icon: Users,
        image: '/images/service-marketing.png',
        tagline: 'Content people follow, and act on',
        heroDescription: 'We set up, plan and run your social media so it looks like one brand and gives people a reason to get in touch. Posts, reels, captions, community and paid boosts come from the same team.',
        h1: 'Social media marketing in Delhi',
        seoTitle: 'Social Media Marketing Agency in Delhi NCR | MarkTale',
        metaDescription: 'Social media marketing agency in Delhi NCR and Dubai. Strategy, reels, creatives and community management for Instagram, Facebook and LinkedIn.',
        summary: 'MarkTale is a social media marketing agency in New Delhi. We plan, create and manage content for Instagram, Facebook, LinkedIn and YouTube, including reels, graphics, captions, replies, influencer campaigns and paid promotion.',
        caseStudies: ['delhi059', 'last-mile-care', 'dee-cee-accessories'],
        desc: "Planning, creating and running social media that keeps your brand visible and brings in enquiries.",
        features: ["Content Calendar", "Reels and Creatives", "Community Management"],
        sections: [
            {
                type: 'text',
                title: 'A plan before the posts',
                content: 'We start with who you want to reach and what you want them to do. That decides the platforms, the topics and how often you post. You approve a monthly calendar before anything goes live, so there are no surprises on your page.'
            },
            {
                type: 'list',
                title: 'What we take care of',
                content: 'Everything needed to run your accounts, together or one part at a time.',
                list: [
                    'Profile setup and optimisation',
                    'Monthly content calendar',
                    'Graphics, carousels, reels and captions',
                    'Replies to comments and messages',
                    'Influencer and creator campaigns',
                    'Paid campaigns on Instagram, Facebook and LinkedIn',
                    'A monthly report on reach, engagement and enquiries'
                ]
            },
            {
                type: 'process',
                title: 'How a month runs',
                content: 'The same rhythm every month, improved by what the last one taught us.',
                list: [
                    'Plan: We agree on goals, topics and offers, and send the calendar for approval.',
                    'Create: Our designers, writers and editors make the posts and reels.',
                    'Publish: Content goes out on schedule, and we answer the people who respond.',
                    'Review: We show what worked, drop what did not and plan the next month.'
                ]
            }
        ],
        faqs: [
            {
                question: 'Which social media platform is best for my business?',
                answer: 'Instagram and Facebook suit most consumer brands, restaurants and shops. LinkedIn suits B2B companies and founders. YouTube works when your product needs explaining. It is better to run one or two well than five badly.'
            },
            {
                question: 'How much does social media marketing cost?',
                answer: 'It depends on the number of platforms, posts and videos each month, and whether you also run ads. Our monthly engagements typically start from ₹25,000.'
            },
            {
                question: 'Do you create the content, or do we?',
                answer: 'We do: ideas, graphics, reels and captions. We ask you for photos, product details and quick approvals, because real pictures of your business do better than stock images.'
            }
        ]
    },
    {
        id: 'branding',
        slug: 'branding',
        title: 'Branding and Design',
        icon: Palette,
        image: '/images/services/marketing-strategy.png',
        tagline: 'Look like the business you want to become',
        heroDescription: 'A brand is what people remember when you are not in the room. We work out what yours should stand for, then design the name, logo, colours and voice that carry it everywhere.',
        h1: 'Branding agency in Delhi',
        seoTitle: 'Branding Agency in Delhi | Logo & Brand Identity Design',
        metaDescription: 'Branding agency in Delhi NCR and Dubai for startups and growing businesses. Brand strategy, logo design, visual identity and guidelines in one team.',
        summary: 'MarkTale is a branding agency in New Delhi. We create brand strategy, names, logos, visual identities and guidelines for startups and established businesses, then carry the brand through the website, social media and campaigns.',
        caseStudies: ['mentorleap', 'bg-foods', 'local-ride'],
        desc: "Brand strategy, logo and visual identity that make a business easy to recognise and easy to trust.",
        features: ["Brand Strategy", "Logo and Identity", "Brand Guidelines"],
        sections: [
            {
                type: 'text',
                title: 'Strategy before the logo',
                content: 'A logo on its own cannot fix an unclear business. We first settle who you serve, what you do better and how you want to sound. The design then has something to say, and your website, packaging and ads all say the same thing.'
            },
            {
                type: 'list',
                title: 'What you get',
                content: 'A complete identity that your team and your vendors can use without guessing.',
                list: [
                    'Brand positioning and messaging',
                    'Logo design and variations',
                    'Colours, typography and visual style',
                    'Tone of voice',
                    'Brand guidelines document',
                    'Social media, packaging and marketing design'
                ]
            },
            {
                type: 'process',
                title: 'How we build a brand',
                content: 'From first conversation to a brand in use.',
                list: [
                    'Discover: We study your business, your customers and your competitors.',
                    'Define: We write the positioning and the message in plain words.',
                    'Design: We develop the logo and identity, and refine them with you.',
                    'Deliver: You receive the files and guidelines, and we apply them to your website and social media.'
                ]
            }
        ],
        faqs: [
            {
                question: 'What is the difference between branding and marketing?',
                answer: 'Branding decides who you are and how people recognise you. Marketing takes that to the right people and gives them a reason to buy. Branding comes first, because it makes every campaign after it work harder.'
            },
            {
                question: 'Can you rebrand an existing business?',
                answer: 'Yes. We keep what your customers already recognise and trust, and change what is holding you back. MentorLeap is an example: we rebuilt its brand story and its website together.'
            },
            {
                question: 'Do you offer branding packages for startups?',
                answer: 'Yes. Our Startup Building Plan covers brand setup, website, domain and hosting, social media setup, content and SEO basics in one package.'
            }
        ]
    }
];

export function getAllServiceSlugs() {
    return services.map(service => service.slug);
}

export function getServiceBySlug(slug: string) {
    return services.find(service => service.slug === slug);
}
