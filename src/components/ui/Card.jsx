import { motion } from 'framer-motion';

export default function Card({
  children,
  className = '',
  hover = true,
  padding = 'p-6',
  ...props
}) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, boxShadow: '0 20px 25px -5px rgba(0,0,0,0.08)' } : {}}
      className={`
        bg-white rounded-2xl border border-border-light
        shadow-sm transition-all duration-300
        ${padding} ${className}
      `}
      {...props}
    >
      {children}
    </motion.div>
  );
}
