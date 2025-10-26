import React from 'react';
import { motion } from 'framer-motion';

interface GradientBackgroundProps {
  className?: string;
}

export const GradientBackground: React.FC<GradientBackgroundProps> = ({ className }) => {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {/* Main gradient */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-secondary-50"
        animate={{
          background: [
            'linear-gradient(135deg, #f0f9ff 0%, #ffffff 50%, #fdf4ff 100%)',
            'linear-gradient(135deg, #fdf4ff 0%, #ffffff 50%, #f0f9ff 100%)',
            'linear-gradient(135deg, #f0f9ff 0%, #ffffff 50%, #fdf4ff 100%)',
          ],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
      
      {/* Floating orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-gradient-to-r from-primary-400/20 to-primary-600/20 blur-3xl"
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -50, 100, 0],
          scale: [1, 1.2, 0.8, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-gradient-to-r from-secondary-400/20 to-secondary-600/20 blur-3xl"
        animate={{
          x: [0, -80, 60, 0],
          y: [0, 60, -80, 0],
          scale: [1, 0.8, 1.3, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      
      <motion.div
        className="absolute top-1/2 left-1/2 w-64 h-64 rounded-full bg-gradient-to-r from-accent-400/15 to-accent-600/15 blur-2xl"
        animate={{
          x: [0, -40, 40, 0],
          y: [0, 40, -40, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  );
};
