export type Language = 'EN' | 'BN';
export type Theme = 'light' | 'dark';

export interface Translation {
  nav: {
    services: string;
    team: string;
    insights: string;
    contact: string;
  };
  hero: {
    slides: {
      title: string;
      subtitle: string;
      cta: string;
    }[];
  };
  trust: {
    label: string;
  };
  capabilities: {
    title: string;
    items: {
      title: string;
      desc: string;
    }[];
  };
  industries: {
    title: string;
    items: string[];
  };
  proof: {
    title: string;
    stats: {
      label: string;
      value: string;
    }[];
  };
  insights: {
    title: string;
    items: {
      category: string;
      title: string;
      date: string;
    }[];
  };
  team: {
    title: string;
    subtitle: string;
  };
  leadershipNote: {
    quote: string;
    author: string;
    role: string;
  };
  form: {
    title: string;
    subtitle: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    submit: string;
    submitting: string;
    success: string;
    error: string;
  };
  footer: {
    copyright: string;
    privacy: string;
    terms: string;
  };
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  specialty: string;
  image: string;
}
