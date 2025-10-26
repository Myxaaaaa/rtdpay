import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  gradient?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  hover = true,
  gradient = false,
}) => {
  return (
    <motion.div
      whileHover={hover ? { y: -5, scale: 1.02 } : {}}
      transition={{ duration: 0.3 }}
      className={clsx(
        'bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden',
        gradient && 'bg-gradient-to-br from-white to-gray-50',
        hover && 'hover:shadow-2xl',
        className
      )}
    >
      {children}
    </motion.div>
  );
};
