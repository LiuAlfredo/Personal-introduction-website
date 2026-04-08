'use client';

import { Mail } from 'lucide-react';

const GithubIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const TwitterIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const navItems = [
  { name: 'About', id: 'about' },
  { name: 'Projects', id: 'projects' },
  { name: 'Achievements', id: 'achievements' },
  { name: 'WIP', id: 'wip' },
  // { name: 'Arcade', id: 'arcade' },
];

export default function Sidebar({ activeSection }: { activeSection: string }) {
  // 点击导航时平滑滚动到右侧对应的版块
  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[40%] lg:flex-col lg:justify-between lg:py-24">
      <div>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-800 sm:text-5xl">
          Liu Zheng
        </h1>
        <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-600 sm:text-xl">
          全栈软件开发工程师
        </h2>
        <p className="mt-4 max-w-xs leading-normal text-slate-500">
          我致力于打通全栈应用、跨端开发与软硬件底层联动的全链路，构建像素级精准、体验流畅可控且兼具工业级严谨与设计美学的数字产品体验。欢迎来到我的全栈开发游乐场。
        </p>

        {/* 动态导航 (ScrollSpy 驱动) */}
        <nav className="nav hidden lg:block mt-16">
          <ul className="flex flex-col gap-4">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => handleScroll(item.id)}
                    className="group flex items-center py-2 focus-visible:outline-none"
                  >
                    <span
                      className={`mr-4 h-px transition-all duration-300 ${
                        isActive
                          ? 'w-16 bg-slate-800' // 激活时：横线变长变深
                          : 'w-8 bg-slate-400 group-hover:w-16 group-hover:bg-slate-500' // 未激活/Hover态
                      }`}
                    />
                    <span
                      className={`text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                        isActive
                          ? 'text-slate-800 font-extrabold' // 激活时：文字加黑加深
                          : 'text-slate-500 group-hover:text-slate-700'
                      }`}
                    >
                      {item.name}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* 底部社交链接 */}
      <ul className="mt-8 flex items-center gap-5 sm:gap-6 lg:mt-0">
        <li className="text-slate-400 hover:text-slate-800 transition-colors duration-300">
          <a href="https://github.com" target="_blank" rel="noreferrer"><GithubIcon className="h-6 w-6" /></a>
        </li>
        <li className="text-slate-400 hover:text-slate-800 transition-colors duration-300">
          <a href="https://twitter.com" target="_blank" rel="noreferrer"><TwitterIcon className="h-6 w-6" /></a>
        </li>
        <li className="text-slate-400 hover:text-slate-800 transition-colors duration-300">
          <a href="mailto:hello@example.com"><Mail className="h-6 w-6" /></a>
        </li>
      </ul>
    </header>
  );
}
