import React from 'react';
import { motion } from 'motion/react';

interface AnimatedCheckProps {
  size?: number;
  className?: string;
}

export const AnimatedCheck: React.FC<AnimatedCheckProps> = ({ 
  size = 56,
  className = ''
}) => {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      {/* Subtle expanding glow halo */}
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: [0.6, 1.35, 1.2], opacity: [0, 0.4, 0] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut' }}
        style={{ width: size * 1.3, height: size * 1.3 }}
        className="absolute rounded-full bg-emerald-500/25 blur-sm pointer-events-none"
      />

      <svg
        width={size}
        height={size}
        viewBox="0 0 52 52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10"
      >
        {/* Background circle */}
        <motion.circle
          cx="26"
          cy="26"
          r="23"
          fill="rgba(16, 185, 129, 0.12)"
          stroke="#10b981"
          strokeWidth="2.5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        />
        
        {/* Check mark tick */}
        <motion.path
          d="M15 27L22.5 34.5L37 19"
          stroke="#34d399"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.4, ease: 'easeOut' }}
        />
      </svg>
    </div>
  );
};
