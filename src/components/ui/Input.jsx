import { forwardRef } from 'react';

const Input = forwardRef(function Input(
  { label, error, type = 'text', id, className = '', icon: Icon, ...props },
  ref
) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={id}
          className="block text-sm font-medium text-text"
        >
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted pointer-events-none" />
        )}
        {type === 'textarea' ? (
          <textarea
            ref={ref}
            id={id}
            rows={4}
            className={`
              w-full rounded-xl border bg-white px-4 py-3
              text-text placeholder:text-text-light
              transition-all duration-200
              focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500
              ${error ? 'border-emergency-500 ring-2 ring-emergency-500/20' : 'border-border'}
              ${Icon ? 'pl-11' : ''}
            `}
            {...props}
          />
        ) : type === 'select' ? (
          <select
            ref={ref}
            id={id}
            className={`
              w-full rounded-xl border bg-white px-4 py-3
              text-text transition-all duration-200
              focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500
              appearance-none cursor-pointer
              ${error ? 'border-emergency-500 ring-2 ring-emergency-500/20' : 'border-border'}
              ${Icon ? 'pl-11' : ''}
            `}
            {...props}
          />
        ) : (
          <input
            ref={ref}
            id={id}
            type={type}
            className={`
              w-full rounded-xl border bg-white px-4 py-3
              text-text placeholder:text-text-light
              transition-all duration-200
              focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500
              ${error ? 'border-emergency-500 ring-2 ring-emergency-500/20' : 'border-border'}
              ${Icon ? 'pl-11' : ''}
            `}
            {...props}
          />
        )}
      </div>
      {error && (
        <p className="text-sm text-emergency-500 mt-1">{error}</p>
      )}
    </div>
  );
});

export default Input;
