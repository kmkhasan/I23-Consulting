import React, { useState, useEffect, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, ContactShadows } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { DICTIONARY } from '../constants';
import { AdvisoryScene, LegalScene, ITScene } from './ThreeScenes';

export const Hero: React.FC = () => {
  const { language, theme } = useApp();
  const t = DICTIONARY[language].hero;
  const [activeSlide, setActiveSlide] = useState(0);

  // Auto-rotate slides
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % 3);
    }, 8000); // 8 seconds per slide
    return () => clearInterval(interval);
  }, []);

  const renderScene = () => {
    switch (activeSlide) {
      case 0: return <AdvisoryScene theme={theme} />;
      case 1: return <LegalScene theme={theme} />;
      case 2: return <ITScene theme={theme} />;
      default: return <AdvisoryScene theme={theme} />;
    }
  };

  return (
    <section className="relative h-screen min-h-[700px] w-full flex flex-col pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0 bg-slate-50 dark:bg-slate-950 transition-colors duration-500" />
      
      {/* Grid Background Pattern */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 h-full flex flex-col md:flex-row items-center">
        
        {/* Left: Text Content */}
        <div className="w-full md:w-1/2 flex flex-col justify-center space-y-8 z-20 pointer-events-none md:pointer-events-auto mt-10 md:mt-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <div className="inline-block px-3 py-1 text-xs font-bold tracking-widest uppercase bg-brand-50 text-brand-900 dark:bg-brand-900/30 dark:text-brand-300 rounded-sm">
                0{activeSlide + 1} / 03
              </div>
              <h1 className="text-5xl md:text-6xl font-light tracking-tight text-slate-900 dark:text-white leading-[1.1]">
                {t.slides[activeSlide].title}
              </h1>
              <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-md font-light">
                {t.slides[activeSlide].subtitle}
              </p>
              <button className="pointer-events-auto inline-flex items-center px-6 py-3 border border-slate-900 dark:border-white text-slate-900 dark:text-white font-medium hover:bg-slate-900 hover:text-white dark:hover:bg-white dark:hover:text-slate-900 transition-all duration-300">
                {t.slides[activeSlide].cta}
                <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Dots */}
          <div className="flex space-x-3 pointer-events-auto">
            {[0, 1, 2].map((idx) => (
              <button
                key={idx}
                onClick={() => setActiveSlide(idx)}
                className={`h-1 transition-all duration-300 ${activeSlide === idx ? 'w-8 bg-brand-800 dark:bg-brand-500' : 'w-4 bg-slate-300 dark:bg-slate-700'}`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Right: 3D Visualization */}
        <div className="w-full md:w-1/2 h-[50vh] md:h-full relative pointer-events-none">
          <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
            <Suspense fallback={null}>
              <ambientLight intensity={0.5} />
              <pointLight position={[10, 10, 10]} intensity={1} />
              <Environment preset="city" />
              
              <AnimatePresence mode='wait'>
                 {/* Note: AnimatePresence with R3F is complex, simple swapping here */}
                 {renderScene()}
              </AnimatePresence>
              
              <ContactShadows position={[0, -2, 0]} opacity={0.4} scale={10} blur={2.5} far={4} />
            </Suspense>
          </Canvas>
        </div>
      </div>
    </section>
  );
};
