import React from 'react';
import { motion } from 'framer-motion';

export const ChickenLogo: React.FC<{ size?: number }> = ({ size = 80 }) => {
  return (
    <motion.div
      style={{
        width: size,
        height: size,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto'
      }}
      animate={{
        y: [0, -10, 0],
        rotate: [-2, 2, -2]
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    >
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Body */}
        <motion.circle 
          cx="50" cy="60" r="35" fill="white" stroke="#F0F0F0" strokeWidth="2"
        />
        
        {/* Comb (빨간 벼슬) */}
        <motion.path 
          d="M40 30C40 25 45 20 50 20C55 20 60 25 60 30" 
          stroke="#FF5A5A" strokeWidth="8" strokeLinecap="round"
          animate={{ scaleY: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />

        {/* Eyes */}
        <circle cx="38" cy="55" r="4" fill="#1A1A1B" />
        <circle cx="62" cy="55" r="4" fill="#1A1A1B" />
        
        {/* Beak (부리) */}
        <motion.path 
          d="M45 65L50 72L55 65" 
          fill="#FFCF33" 
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 0.5, repeat: Infinity }}
        />

        {/* Wings */}
        <motion.path 
          d="M15 60C10 60 5 65 5 70" 
          stroke="#F0F0F0" strokeWidth="4" strokeLinecap="round"
          animate={{ rotate: [-10, 10, -10] }}
          transition={{ duration: 0.8, repeat: Infinity }}
        />
        <motion.path 
          d="M85 60C90 60 95 65 95 70" 
          stroke="#F0F0F0" strokeWidth="4" strokeLinecap="round"
          animate={{ rotate: [10, -10, 10] }}
          transition={{ duration: 0.8, repeat: Infinity }}
        />

        {/* Feet */}
        <path d="M40 90L40 95" stroke="#FFCF33" strokeWidth="3" strokeLinecap="round" />
        <path d="M60 90L60 95" stroke="#FFCF33" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </motion.div>
  );
};
