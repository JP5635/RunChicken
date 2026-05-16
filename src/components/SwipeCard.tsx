import React from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import type { PanInfo } from 'framer-motion';
import type { Restaurant } from '../types';

interface SwipeCardProps {
  restaurant: Restaurant;
  onSwipe: (direction: 'left' | 'right') => void;
  isFront: boolean;
}

export const SwipeCard: React.FC<SwipeCardProps> = ({ restaurant, onSwipe, isFront }) => {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const opacity = useTransform(x, [-200, -150, 0, 150, 200], [0, 1, 1, 1, 0]);
  
  const likeOpacity = useTransform(x, [50, 150], [0, 1]);
  const nopeOpacity = useTransform(x, [-50, -150], [0, 1]);

  const handleDragEnd = (_: any, info: PanInfo) => {
    if (info.offset.x > 100) {
      onSwipe('right');
    } else if (info.offset.x < -100) {
      onSwipe('left');
    }
  };

  if (!isFront) {
    return (
      <div className="card" style={{ zIndex: 0 }}>
        <img src={restaurant.image} alt={restaurant.name} className="card-img" />
        <div className="card-info">
          <h2 className="card-title">{restaurant.name}</h2>
          <p className="card-desc">{restaurant.description}</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="card"
      style={{
        x,
        rotate,
        opacity,
        zIndex: 1,
      }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      whileDrag={{ scale: 1.05 }}
    >
      <motion.div 
        style={{ opacity: likeOpacity }}
        className="absolute top-10 left-10 border-4 border-green-500 text-green-500 font-bold text-4xl p-2 rounded-lg rotate-[-20deg] pointer-events-none z-10"
      >
        LIKE
      </motion.div>
      <motion.div 
        style={{ opacity: nopeOpacity }}
        className="absolute top-10 right-10 border-4 border-red-500 text-red-500 font-bold text-4xl p-2 rounded-lg rotate-[20deg] pointer-events-none z-10"
      >
        NOPE
      </motion.div>

      <img src={restaurant.image} alt={restaurant.name} className="card-img" />
      <div className="card-info">
        <h2 className="card-title">{restaurant.name}</h2>
        <p className="card-desc">{restaurant.description}</p>
        <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
          {restaurant.tags.map((tag: string) => (
            <span key={tag} style={{ 
              background: 'rgba(255,255,255,0.2)', 
              padding: '4px 10px', 
              borderRadius: '20px', 
              fontSize: '0.8rem' 
            }}>
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
