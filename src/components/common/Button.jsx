import { motion } from 'framer-motion'

const variants = {
  primary: 'bg-saffron-500 hover:bg-saffron-600 text-white shadow-lg shadow-saffron-200 hover:shadow-saffron-300',
  secondary: 'bg-white hover:bg-ivory border border-saffron-300 text-saffron-600 hover:border-saffron-500',
  ghost: 'text-saffron-600 hover:text-saffron-700 hover:bg-saffron-50 border border-transparent hover:border-saffron-200',
  dark: 'bg-charcoal hover:bg-earth-800 text-ivory shadow-lg',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  type = 'button',
  icon,
  ...props
}) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`
        inline-flex items-center gap-2 font-body font-medium
        rounded-full transition-all duration-300 cursor-pointer
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      {...props}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </motion.button>
  )
}
