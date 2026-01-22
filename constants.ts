import { Translation, TeamMember } from './types';

export const DICTIONARY: Record<'EN' | 'BN', Translation> = {
  EN: {
    nav: {
      services: "Services",
      team: "Leadership",
      insights: "Insights",
      contact: "Inquiry",
    },
    hero: {
      slides: [
        {
          title: "Strategic Business Advisory",
          subtitle: "Navigating complex market dynamics with data-driven foresight and institutional rigor.",
          cta: "View Strategic Capabilities",
        },
        {
          title: "Global Legal Counsel",
          subtitle: "Mitigating risk and ensuring compliance across multi-jurisdictional regulatory frameworks.",
          cta: "Review Legal Frameworks",
        },
        {
          title: "Enterprise IT Solutions",
          subtitle: "Architecting resilient digital infrastructure for the next generation of scale.",
          cta: "Explore Digital Transformation",
        },
      ],
    },
    trust: {
      label: "Trusted by Fortune 500 Institutions & Governments",
    },
    capabilities: {
      title: "Core Competencies",
      items: [
        {
          title: "Advisory",
          desc: "Mergers & Acquisitions, Restructuring, and Market Entry Strategy.",
        },
        {
          title: "Legal",
          desc: "Corporate Governance, Intellectual Property, and Dispute Resolution.",
        },
        {
          title: "Technology",
          desc: "Cloud Architecture, Cybersecurity Audits, and Custom Enterprise ERP.",
        },
      ],
    },
    industries: {
      title: "Industry Depth",
      items: ["Financial Services", "Energy & Utilities", "Public Sector", "Healthcare & Life Sciences", "Manufacturing", "Telecommunications"],
    },
    proof: {
      title: "Impact by the Numbers",
      stats: [
        { value: "$50B+", label: "Transaction Value Advised" },
        { value: "35+", label: "Countries Served" },
        { value: "100%", label: "Regulatory Compliance Record" },
      ],
    },
    insights: {
      title: "Institutional Insights",
      items: [
        { category: "Market Outlook", title: "Navigating Geopolitical Shifts in 2025", date: "Oct 12, 2024" },
        { category: "Regulatory", title: "The Future of AI Governance & Liability", date: "Sep 28, 2024" },
        { category: "Tech Trends", title: "Enterprise Blockchain: Beyond the Hype", date: "Sep 15, 2024" },
      ],
    },
    team: {
      title: "Senior Leadership",
      subtitle: "Our engagements are led exclusively by partners with decades of domain authority.",
    },
    leadershipNote: {
      quote: "In an era of unprecedented volatility, true stewardship requires not just reaction, but architectural foresight. We build trust by engineering certainty.",
      author: "Dr. Alistair Vance",
      role: "Managing Partner",
    },
    form: {
      title: "Confidential Inquiry",
      subtitle: "Please provide details regarding your institutional requirements. All communications are encrypted and privileged.",
      namePlaceholder: "Full Name",
      emailPlaceholder: "Corporate Email",
      messagePlaceholder: "Nature of Inquiry",
      submit: "Initiate Dialogue",
      submitting: "Processing...",
      success: "Inquiry received. A partner will reach out within 24 hours.",
      error: "Transmission failed. Please verify your connection.",
    },
    footer: {
      copyright: "© 2024 Lumina Partners. All rights reserved.",
      privacy: "Privacy Policy",
      terms: "Terms of Engagement",
    },
  },
  BN: {
    nav: {
      services: "সেবাসমূহ",
      team: "নেতৃত্ব",
      insights: "অন্তর্দৃষ্টি",
      contact: "অনুসন্ধান",
    },
    hero: {
      slides: [
        {
          title: "কৌশলগত ব্যবসায়িক পরামর্শ",
          subtitle: "তথ্য-ভিত্তিক দূরদর্শিতা এবং প্রাতিষ্ঠানিক দক্ষতার সাথে জটিল বাজার ব্যবস্থা পরিচালনা।",
          cta: "কৌশলগত সক্ষমতা দেখুন",
        },
        {
          title: "গ্লোবাল আইনি পরামর্শ",
          subtitle: "ঝুঁকি হ্রাস করা এবং বহু-আঞ্চলিক আইনি কাঠামোর মধ্যে সম্মতি নিশ্চিত করা।",
          cta: "আইনি কাঠামো পর্যালোচনা",
        },
        {
          title: "এন্টারপ্রাইজ আইটি সলিউশন",
          subtitle: "ভবিষ্যতের স্কেলিংয়ের জন্য স্থিতিস্থাপক ডিজিটাল অবকাঠামো তৈরি করা।",
          cta: "ডিজিটাল রূপান্তর অন্বেষণ",
        },
      ],
    },
    trust: {
      label: "ফরচুন ৫০০ প্রতিষ্ঠান এবং সরকার দ্বারা বিশ্বস্ত",
    },
    capabilities: {
      title: "মূল দক্ষতাসমূহ",
      items: [
        {
          title: "পরামর্শ",
          desc: "একত্রীকরণ এবং অধিগ্রহণ, পুনর্গঠন এবং বাজার প্রবেশ কৌশল।",
        },
        {
          title: "আইনি",
          desc: "কর্পোরেট গভর্নেন্স, মেধা সম্পত্তি, এবং বিরোধ নিষ্পত্তি।",
        },
        {
          title: "প্রযুক্তি",
          desc: "ক্লাউড আর্কিটেকচার, সাইবার সিকিউরিটি অডিট, এবং কাস্টম এন্টারপ্রাইজ ইআরপি।",
        },
      ],
    },
    industries: {
      title: "শিল্প দক্ষতা",
      items: ["আর্থিক পরিষেবা", "শক্তি এবং ইউটিলিটি", "পাবলিক সেক্টর", "স্বাস্থ্যসেবা", "উৎপাদন", "টেলিযোগাযোগ"],
    },
    proof: {
      title: "সংখ্যার মাধ্যমে প্রভাব",
      stats: [
        { value: "$৫০ বিলিয়ন+", label: "লেনদেন মূল্য পরামর্শ" },
        { value: "৩৫+", label: "দেশ সমূহে সেবা প্রদান" },
        { value: "১০০%", label: "নিয়ন্ত্রক সম্মতি রেকর্ড" },
      ],
    },
    insights: {
      title: "প্রাতিষ্ঠানিক অন্তর্দৃষ্টি",
      items: [
        { category: "বাজার দৃষ্টিভঙ্গি", title: "২০২৫ সালে ভূ-রাজনৈতিক পরিবর্তনগুলি নেভিগেট করা", date: "১২ অক্টোবর, ২০২৪" },
        { category: "নিয়ন্ত্রক", title: "AI শাসনের ভবিষ্যত এবং দায়বদ্ধতা", date: "২৮ সেপ্টেম্বর, ২০২৪" },
        { category: "প্রযুক্তি প্রবণতা", title: "এন্টারপ্রাইজ ব্লকচেইন: প্রচারের বাইরে", date: "১৫ সেপ্টেম্বর, ২০২৪" },
      ],
    },
    team: {
      title: "সিনিয়র নেতৃত্ব",
      subtitle: "আমাদের কাজগুলি শুধুমাত্র কয়েক দশকের অভিজ্ঞতাসম্পন্ন অংশীদারদের দ্বারা পরিচালিত হয়।",
    },
    leadershipNote: {
      quote: "অভূতপূর্ব অস্থিরতার যুগে, প্রকৃত নেতৃত্বের জন্য কেবল প্রতিক্রিয়া নয়, স্থাপত্যগত দূরদর্শিতার প্রয়োজন। আমরা নিশ্চয়তা তৈরির মাধ্যমে বিশ্বাস গড়ে তুলি।",
      author: "ডঃ অ্যালিস্টেয়ার ভ্যান্স",
      role: "ম্যানেজিং পার্টনার",
    },
    form: {
      title: "গোপনীয় অনুসন্ধান",
      subtitle: "আপনার প্রাতিষ্ঠানিক প্রয়োজনীয়তা সম্পর্কে বিস্তারিত প্রদান করুন। সমস্ত যোগাযোগ এনক্রিপ্ট করা।",
      namePlaceholder: "পুরো নাম",
      emailPlaceholder: "কর্পোরেট ইমেল",
      messagePlaceholder: "অনুসন্ধানের প্রকৃতি",
      submit: "সংলাপ শুরু করুন",
      submitting: "প্রক্রিয়া করা হচ্ছে...",
      success: "অনুসন্ধান গ্রহণ করা হয়েছে। একজন অংশীদার ২৪ ঘন্টার মধ্যে যোগাযোগ করবেন।",
      error: "ট্রান্সমিশন ব্যর্থ হয়েছে। সংযোগ যাচাই করুন।",
    },
    footer: {
      copyright: "© ২০২৪ লুমিনা পার্টনারস। সর্বস্বত্ব সংরক্ষিত।",
      privacy: "গোপনীয়তা নীতি",
      terms: "নিয়ম ও শর্তাবলী",
    },
  },
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 1,
    name: "Dr. Alistair Vance",
    role: "Managing Partner, Advisory",
    specialty: "M&A Strategy",
    image: "https://picsum.photos/400/500?grayscale",
  },
  {
    id: 2,
    name: "Sarah Kabir, JD",
    role: "Partner, Legal Counsel",
    specialty: "Regulatory Compliance",
    image: "https://picsum.photos/401/500?grayscale",
  },
  {
    id: 3,
    name: "James Chen",
    role: "CTO & Principal",
    specialty: "Enterprise Architecture",
    image: "https://picsum.photos/402/500?grayscale",
  },
];
