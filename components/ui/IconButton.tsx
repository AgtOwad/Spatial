import React from 'react';
import { motion } from 'framer-motion';

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ElementType;
  active?: boolean;
  variant?: 'default' | 'filled' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const IconButton: React.FC<IconButtonProps> = ({ 
  icon: Icon, 
  active, 
  variant = 'default', 
  size = 'md',
  className = "",
  ...props 
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  };

  const variantClasses = {
    default: 'bg-white border border-gray-200 text-gray-500 hover:text-gray-900 hover:bg-gray-50',
    filled: 'bg-gray-900 text-white hover:bg-gray-800 border-transparent',
    ghost: 'bg-transparent hover:bg-gray-100 text-gray-500 hover:text-gray-900',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`rounded-full flex items-center justify-center transition-colors shadow-sm ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      <Icon size={size === 'sm' ? 16 : size === 'md' ? 18 : 22} />
    </motion.button>
  );
};