'use client';

import { motion, HTMLMotionProps } from 'framer-motion';

interface BentoCardProps extends HTMLMotionProps<"div"> {
  delay?: number;
}

export function BentoCard({ children, className = '', delay = 0, ...props }: BentoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }} // 卡片露出一点点时即可触发动画
      transition={{ duration: 0.5, delay }}
      className={`
        bg-white/50 backdrop-blur-lg border border-white/60 rounded-[2rem] p-8 
        shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-500 
        hover:-translate-y-1 hover:bg-white/60 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] 
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.div>
  );
}
