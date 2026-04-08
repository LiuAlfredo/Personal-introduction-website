'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import HomeTab from './tabs/HomeTab';
import ExperienceTab from './tabs/ExperienceTab';
import TechRadarTab from './tabs/TechRadarTab';
import ArcadeTab from './tabs/ArcadeTab';
import ResumeTab from './tabs/ResumeTab';

const TABS = [
  { id: 'home', label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'tech', label: 'Tech Radar' },
  { id: 'arcade', label: 'Arcade' },
  { id: 'resume', label: 'Resume' },
];

export default function MainContent() {
  const [activeTab, setActiveTab] = useState('home');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomeTab />;
      case 'experience':
        return <ExperienceTab />;
      case 'tech':
        return <TechRadarTab />;
      case 'arcade':
        return <ArcadeTab />;
      case 'resume':
        return <ResumeTab />;
      default:
        return <HomeTab />;
    }
  };

  return (
    <div className="w-full flex justify-center pb-32 pt-12 md:pt-24 px-4 sm:px-6 md:px-12 relative z-10 min-h-screen">
      <div className="w-full max-w-5xl flex flex-col gap-10">
        
        {/* Step 1: 顶部横向可滚动的 Tab 导航栏 */}
        <nav className="flex justify-center w-full relative z-20">
          <div className="flex space-x-1 sm:space-x-2 bg-white/40 backdrop-blur-md p-1.5 rounded-full border border-white/60 shadow-sm overflow-x-auto max-w-full custom-scrollbar">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-5 sm:px-8 py-3 text-sm sm:text-base font-bold transition-colors outline-none whitespace-nowrap rounded-full ${
                    isActive ? 'text-slate-900' : 'text-slate-500 hover:text-slate-800'
                  }`}
                  style={{ WebkitTapHighlightColor: 'transparent' }}
                >
                  {/* Framer Motion 丝滑背景色块 (Apple Style Indicator) */}
                  {isActive && (
                    <motion.div
                      layoutId="active-tab-indicator"
                      className="absolute inset-0 bg-white/50 backdrop-blur-lg border border-white/60 shadow-sm rounded-full"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  {/* 保证文字层级在特效上方 */}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Step 1: 内容区 AnimatePresence 包裹，切换时有淡入淡出与垂直位移效果 */}
        <main className="w-full relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              {renderTabContent()}
            </motion.div>
          </AnimatePresence>
        </main>
        
      </div>
    </div>
  );
}
