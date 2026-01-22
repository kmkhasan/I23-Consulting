import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { DICTIONARY, TEAM_MEMBERS } from './constants';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InquiryForm } from './components/InquiryForm';
import { motion } from 'framer-motion';

// --- Sections defined inline for file economy ---

const TrustStrip = () => {
  const { language } = useApp();
  // Placeholder logos - just simple text or SVG shapes for "institutional" feel
  const logos = ["Acme Corp", "Global Bank", "Sovereign Fund", "GovTech", "HealthPlus"];
  
  return (
    <section className="py-8 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-400 mb-6">
          {DICTIONARY[language].trust.label}
        </p>
        <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          {logos.map((logo, i) => (
             <span key={i} className="text-xl font-bold font-serif text-slate-400 dark:text-slate-600">{logo}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

const Capabilities = () => {
  const { language } = useApp();
  const t = DICTIONARY[language].capabilities;

  return (
    <section id="services" className="py-24 bg-slate-50 dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-light text-slate-900 dark:text-white mb-16 tracking-tight">
          {t.title}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {t.items.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group"
            >
              <div className="h-1 w-12 bg-slate-300 dark:bg-slate-700 group-hover:bg-brand-500 transition-colors mb-6" />
              <h3 className="text-xl font-medium text-slate-900 dark:text-white mb-3">{item.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Industries = () => {
  const { language } = useApp();
  const t = DICTIONARY[language].industries;
  
  return (
    <section className="py-24 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-900">
      <div className="max-w-7xl mx-auto px-6">
         <h2 className="text-3xl md:text-4xl font-light text-slate-900 dark:text-white mb-12 tracking-tight">
          {t.title}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
           {t.items.map((item, i) => (
             <div key={i} className="p-6 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors flex items-center justify-between group">
               <span className="text-slate-700 dark:text-slate-300 font-medium">{item}</span>
               <span className="text-brand-500 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
};

const Proof = () => {
  const { language } = useApp();
  const t = DICTIONARY[language].proof;
  
  return (
    <section className="py-24 bg-brand-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 border-b border-brand-700 pb-8">
           <h2 className="text-3xl md:text-4xl font-light tracking-tight">{t.title}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
           {t.stats.map((stat, i) => (
             <div key={i}>
                <div className="text-5xl md:text-6xl font-light mb-2">{stat.value}</div>
                <div className="text-brand-200 uppercase tracking-widest text-xs font-semibold">{stat.label}</div>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
};

const Insights = () => {
  const { language } = useApp();
  const t = DICTIONARY[language].insights;

  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900">
       <div className="max-w-7xl mx-auto px-6">
         <h2 className="text-3xl md:text-4xl font-light text-slate-900 dark:text-white mb-12 tracking-tight">
          {t.title}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {t.items.map((item, i) => (
             <div key={i} className="group cursor-pointer">
                <div className="aspect-video bg-slate-200 dark:bg-slate-800 mb-4 overflow-hidden">
                   <div className="w-full h-full bg-gradient-to-tr from-slate-200 to-slate-300 dark:from-slate-800 dark:to-slate-700 group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="text-xs font-bold text-brand-600 dark:text-brand-400 uppercase tracking-widest mb-2">{item.category}</div>
                <h3 className="text-xl font-medium text-slate-900 dark:text-white mb-2 group-hover:text-brand-700 dark:group-hover:text-brand-300 transition-colors">{item.title}</h3>
                <div className="text-slate-500 text-sm">{item.date}</div>
             </div>
           ))}
        </div>
       </div>
    </section>
  );
};

const Team = () => {
  const { language } = useApp();
  const t = DICTIONARY[language].team;

  return (
    <section id="team" className="py-24 bg-white dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 max-w-2xl">
           <h2 className="text-3xl md:text-4xl font-light text-slate-900 dark:text-white mb-4 tracking-tight">
            {t.title}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            {t.subtitle}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TEAM_MEMBERS.map((member) => (
            <div key={member.id} className="group cursor-pointer">
              <div className="overflow-hidden mb-4 relative aspect-[4/5] bg-slate-200">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{member.name}</h3>
              <p className="text-brand-800 dark:text-brand-400 text-sm font-medium mb-1">{member.role}</p>
              <span className="inline-block px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs rounded mt-2">
                {member.specialty}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const LeadershipNote = () => {
  const { language } = useApp();
  const t = DICTIONARY[language].leadershipNote;
  
  return (
    <section className="py-24 bg-slate-100 dark:bg-slate-900/50">
       <div className="max-w-4xl mx-auto px-6 text-center">
          <svg className="w-12 h-12 text-brand-300 dark:text-brand-800 mx-auto mb-8" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.896 14.325 15.923 14.941 15.08C15.557 14.238 16.519 13.513 17.828 12.906L15.155 9.06C13.439 10.51 12.581 12.234 12.581 14.234L12.581 21L14.017 21ZM5.017 21L5.017 18C5.017 16.896 5.325 15.923 5.941 15.08C6.557 14.238 7.519 13.513 8.828 12.906L6.155 9.06C4.439 10.51 3.581 12.234 3.581 14.234L3.581 21L5.017 21Z"/></svg>
          <blockquote className="text-2xl md:text-3xl font-serif text-slate-800 dark:text-slate-200 italic mb-8 leading-relaxed">
            "{t.quote}"
          </blockquote>
          <div>
             <div className="font-bold text-slate-900 dark:text-white">{t.author}</div>
             <div className="text-slate-500 text-sm">{t.role}</div>
          </div>
       </div>
    </section>
  );
}

const Footer = () => {
  const { language } = useApp();
  const t = DICTIONARY[language].footer;

  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm">
        <div className="mb-4 md:mb-0">{t.copyright}</div>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-white transition-colors">{t.privacy}</a>
          <a href="#" className="hover:text-white transition-colors">{t.terms}</a>
        </div>
      </div>
    </footer>
  );
};

const MainApp = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <TrustStrip />
        <Capabilities />
        <Industries />
        <Proof />
        <Insights />
        <Team />
        <LeadershipNote />
        <InquiryForm />
      </main>
      <Footer />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <MainApp />
    </AppProvider>
  );
};

export default App;
