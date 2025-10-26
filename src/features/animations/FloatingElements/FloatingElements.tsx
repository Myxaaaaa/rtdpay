import React from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Shield, Zap, Globe } from 'lucide-react';

const floatingIcons = [
  { Icon: CreditCard, delay: 0, x: 10, y: 20 },
  { Icon: Shield, delay: 0.5, x: 85, y: 15 },
  { Icon: Zap, delay: 1, x: 20, y: 80 },
  { Icon: Globe, delay: 1.5, x: 80, y: 75 },
];

interface FloatingElementsProps {
  className?: string;
}

export const FloatingElements: React.FC<FloatingElementsProps> = ({ className }) => {
  return (
    <div className={`absolute inset-0 pointer-events-none ${className}`}>
      {floatingIcons.map(({ Icon, delay, x, y }, index) => (
        <motion.div
          key={index}
          className="absolute"
          style={{
            left: `${x}%`,
            top: `${y}%`,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: [0, 0.3, 0.6, 0.3, 0],
            scale: [0, 1, 1.2, 1, 0],
            y: [0, -20, -40, -20, 0],
          }}
          transition={{
            duration: 4,
            delay: delay,
            repeat: Infinity,
            repeatDelay: 2,
          }}
        >
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500/20 to-secondary-500/20 backdrop-blur-sm border border-white/20 flex items-center justify-center">
            <Icon className="w-6 h-6 text-primary-600" />
          </div>
        </motion.div>
      ))}
    </div>
  );
};
