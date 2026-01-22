import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DICTIONARY } from '../constants';
import { z } from 'zod';

// Minimal Schema
const formSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

export const InquiryForm: React.FC = () => {
  const { language } = useApp();
  const t = DICTIONARY[language].form;
  
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setStatus('submitting');

    // Validation
    const result = formSchema.safeParse(formData);
    if (!result.success) {
      const formattedErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        formattedErrors[issue.path[0] as string] = issue.message;
      });
      setErrors(formattedErrors);
      setStatus('idle');
      return;
    }

    // Mock API Call
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      // In production: await fetch('/api/leads', { method: 'POST', body: JSON.stringify(formData) })
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-24 bg-brand-900 text-white relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-light mb-4">{t.title}</h2>
          <p className="text-brand-100/80">{t.subtitle}</p>
        </div>

        {status === 'success' ? (
          <div className="bg-green-500/20 border border-green-500 p-8 rounded text-center animate-fade-in">
             <h3 className="text-xl mb-2">✓ {t.success}</h3>
             <button onClick={() => setStatus('idle')} className="text-sm underline mt-4">Send another</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <input
                  type="text"
                  placeholder={t.namePlaceholder}
                  className={`w-full bg-brand-800/50 border ${errors.name ? 'border-red-400' : 'border-brand-700'} rounded p-4 placeholder-brand-300/50 focus:outline-none focus:border-white transition-colors`}
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
                {errors.name && <p className="text-red-300 text-xs mt-1">{errors.name}</p>}
              </div>
              <div>
                <input
                  type="email"
                  placeholder={t.emailPlaceholder}
                  className={`w-full bg-brand-800/50 border ${errors.email ? 'border-red-400' : 'border-brand-700'} rounded p-4 placeholder-brand-300/50 focus:outline-none focus:border-white transition-colors`}
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
                {errors.email && <p className="text-red-300 text-xs mt-1">{errors.email}</p>}
              </div>
            </div>
            <div>
              <textarea
                placeholder={t.messagePlaceholder}
                rows={4}
                className={`w-full bg-brand-800/50 border ${errors.message ? 'border-red-400' : 'border-brand-700'} rounded p-4 placeholder-brand-300/50 focus:outline-none focus:border-white transition-colors`}
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              />
              {errors.message && <p className="text-red-300 text-xs mt-1">{errors.message}</p>}
            </div>
            <div className="flex justify-center">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="bg-white text-brand-900 px-8 py-3 font-semibold rounded hover:bg-brand-50 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {status === 'submitting' ? t.submitting : t.submit}
              </button>
            </div>
            {status === 'error' && <p className="text-center text-red-300 mt-4">{t.error}</p>}
          </form>
        )}
      </div>
    </section>
  );
};
