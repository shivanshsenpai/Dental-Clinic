import { motion } from 'framer-motion';

const variants = {
  primary: 'bg-primary-500 hover:bg-primary-600 text-white shadow-md hover:shadow-lg',
  secondary: 'bg-white hover:bg-primary-50 text-primary-700 border border-primary-200 hover:border-primary-300 shadow-sm',
  emergency: 'bg-emergency-500 hover:bg-emergency-600 text-white shadow-md hover:shadow-lg',
  ghost: 'bg-transparent hover:bg-primary-50 text-primary-600',
  outline: 'bg-transparent border-2 border-white/30 text-white hover:bg-white/10',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  icon: Icon,
  onClick,
  type = 'button',
  disabled = false,
  ...props
}) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      className={`
        inline-flex items-center justify-center gap-2 font-semibold
        rounded-xl transition-all duration-200 cursor-pointer
        disabled:opacity-50 disabled:cursor-not-allowed
        font-[family-name:var(--font-display)]
        ${variants[variant]} ${sizes[size]} ${className}
      `}
      {...props}
    >
      {Icon && <Icon className="w-5 h-5" />}
      {children}
    </motion.button>
  );
}
