import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, CheckCircle2, Clock, XCircle, AlertCircle } from 'lucide-react';

const statusConfig = {
  confirmed: { color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', icon: CheckCircle2 },
  'follow up': { color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20', icon: Clock },
  closed: { color: 'text-slate-400', bg: 'bg-slate-500/10', border: 'border-slate-500/20', icon: XCircle },
  default: { color: 'text-sky-400', bg: 'bg-sky-500/10', border: 'border-sky-500/20', icon: AlertCircle }
};

export default function StatusSelect({ value, onChange, disabled, isMock }) {
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = useRef(null);

  const safeValue = value ? String(value).toLowerCase() : 'default';
  const currentConfig = statusConfig[safeValue] || statusConfig.default;
  const Icon = currentConfig.icon;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selectRef.current && !selectRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (isMock || disabled) {
    return (
      <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium border ${currentConfig.bg} ${currentConfig.color} ${currentConfig.border} ${disabled ? 'opacity-50' : ''}`}>
        <Icon className="w-3.5 h-3.5" />
        {value || 'Unknown'}
      </div>
    );
  }

  return (
    <div className="relative" ref={selectRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition-all ${currentConfig.bg} ${currentConfig.color} ${currentConfig.border} hover:bg-opacity-20`}
      >
        <Icon className="w-3.5 h-3.5" />
        {value || 'Unknown'}
        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -5, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -5, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute z-50 mt-2 w-36 bg-slate-800 border border-white/10 rounded-xl shadow-xl shadow-black/50 overflow-hidden"
          >
            {['Confirmed', 'Follow up', 'Closed'].map((option) => {
              const optConfig = statusConfig[option.toLowerCase()] || statusConfig.default;
              const OptIcon = optConfig.icon;
              return (
                <button
                  key={option}
                  onClick={() => {
                    onChange(option);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center gap-2 px-3 py-2 text-xs font-medium transition-colors hover:bg-white/5 ${value === option ? 'bg-white/5' : ''} ${optConfig.color}`}
                >
                  <OptIcon className="w-3.5 h-3.5" />
                  {option}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
