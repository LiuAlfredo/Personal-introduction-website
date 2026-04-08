'use client';

import React, { MouseEvent } from 'react';

export default function SpotlightWrapper({ children }: { children: React.ReactNode }) {
  // 高性能的光晕跟随魔法
  const handleMouseMove = ({ currentTarget, clientX, clientY }: MouseEvent) => {
    const { left, top } = currentTarget.getBoundingClientRect();
    const target = currentTarget as HTMLElement;
    // 使用相对于视口的位置坐标
    target.style.setProperty('--x', `${clientX - left}px`);
    target.style.setProperty('--y', `${clientY - top}px`);
  };

  return (
    <div
      className="relative min-h-screen w-full"
      onMouseMove={handleMouseMove}
    >
      {/* 光晕图层：使用半透明白色产生柔和发光感，且绝不阻挡鼠标事件 */}
      <div
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300 hidden lg:block"
        style={{
          background: 'radial-gradient(600px circle at var(--x, -100px) var(--y, -100px), rgba(255,255,255,0.4), transparent 40%)'
        } as React.CSSProperties}
      />
      {children}
    </div>
  );
}
