import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, X, ExternalLink } from 'lucide-react';

export interface ToastProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
  actionText?: string;
  onAction?: () => void;
  duration?: number;
}

export const Toast: React.FC<ToastProps> = ({
  isOpen,
  onClose,
  title,
  message,
  actionText,
  onAction,
  duration = 4500
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [isOpen, duration, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="toast-notification"
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
          className="fixed bottom-6 right-4 sm:right-6 z-50 max-w-sm w-[calc(100vw-2rem)] sm:w-auto bg-slate-900/95 border border-emerald-500/40 rounded-xl shadow-2xl shadow-emerald-950/40 backdrop-blur-md overflow-hidden"
          role="status"
          aria-live="polite"
        >
          {/* Subtle top accent bar */}
          <div className="h-1 w-full bg-slate-800">
            <motion.div
              initial={{ width: '100%' }}
              animate={{ width: '0%' }}
              transition={{ duration: duration / 1000, ease: 'linear' }}
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-400"
            />
          </div>

          <div className="p-4 flex items-start gap-3.5">
            {/* Subtle animated check badge */}
            <div className="relative shrink-0 mt-0.5">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.25, 1] }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-sm shadow-emerald-500/30"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.15, duration: 0.35, type: 'spring', stiffness: 300 }}
                >
                  <Check className="w-4 h-4 text-emerald-400 stroke-[3]" />
                </motion.div>
              </motion.div>

              {/* Pulsing subtle ring */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0.8 }}
                animate={{ scale: 1.5, opacity: 0 }}
                transition={{ duration: 1.2, repeat: Infinity, ease: 'easeOut' }}
                className="absolute inset-0 rounded-full bg-emerald-400/20 pointer-events-none"
              />
            </div>

            {/* Message Body */}
            <div className="flex-1 min-w-0 pr-1">
              <h4 className="text-xs font-bold text-white leading-tight">
                {title}
              </h4>
              <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">
                {message}
              </p>

              {actionText && onAction && (
                <button
                  onClick={onAction}
                  className="mt-2 text-[11px] font-semibold text-emerald-400 hover:text-emerald-300 transition-colors inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>{actionText}</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              )}
            </div>

            {/* Dismiss button */}
            <button
              id="toast-dismiss-btn"
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1 rounded-md hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
              aria-label="Close notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
