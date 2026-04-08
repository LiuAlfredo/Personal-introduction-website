'use client';

import { BentoCard } from '../BentoCard';
import { ArrowUpRight } from 'lucide-react';

export function ProjectsSection() {
  const projects = [
    {
      title: "Flow State Tasker",
      desc: "结合番茄工作法与游戏化机制的待办应用，让用户保持沉浸心流。",
      tags: ["Next.js", "Framer Motion", "Zustand"],
      span: "md:col-span-2",
    },
    {
      title: "Neon Portfolio",
      desc: "拥有深度 3D 渲染与物理引擎交互的个人网站版本。",
      tags: ["React", "Three.js"],
      span: "md:col-span-1",
    },
    {
      title: "Glass Gallery",
      desc: "纯 CSS 极简画廊，探讨毛玻璃与空间排版的艺术。",
      tags: ["Tailwind", "Vite"],
      span: "md:col-span-1",
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {projects.map((p, i) => (
        <BentoCard 
          key={i} 
          className={`group cursor-pointer flex flex-col justify-between ${p.span}`} 
          delay={i * 0.15}
        >
          {/* 右上角的悬浮斜向箭头 */}
          <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
             <ArrowUpRight className="text-slate-400 w-6 h-6 group-hover:text-blue-600" />
          </div>
          
          {/* 图片占位框 */}
          <div className="w-full h-40 bg-slate-100/50 rounded-xl mb-6 border border-slate-200/50" />
          
          <div>
            <h3 className="font-bold text-xl text-slate-800 mb-2 group-hover:text-blue-600 transition-colors">{p.title}</h3>
            <p className="text-slate-500 text-sm mb-6">{p.desc}</p>
          </div>
          
          {/* 精致的技术 Tags */}
          <div className="flex flex-wrap gap-2 mt-auto">
            {p.tags.map(tag => (
              <span key={tag} className="text-xs font-semibold bg-blue-50/80 text-blue-600 px-3 py-1 rounded-full border border-blue-100 drop-shadow-sm">
                {tag}
              </span>
            ))}
          </div>
        </BentoCard>
      ))}
    </div>
  );
}
