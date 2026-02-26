'use client';

import { useState, useEffect } from 'react';

const MAX_CHARS = 500;

export default function HelpRequestDialog({ isOpen, onClose, task, onSubmit }) {
  const [helpText, setHelpText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setHelpText('');
      setIsSubmitting(false);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const handleSubmit = async () => {
    if (!task) return;
    setIsSubmitting(true);
    try {
      await onSubmit(task, helpText.trim() || undefined);
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div
        className="relative w-full max-w-md rounded-xl border border-slate-600/60 bg-slate-900 shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="help-dialog-title"
      >
        <div className="p-6">
          <h2
            id="help-dialog-title"
            className="text-lg font-semibold text-slate-100 mb-1"
          >
            Request Help
          </h2>
          <p className="text-sm text-slate-400 mb-4">
            What do you need help with?
          </p>

          {/* Task title */}
          <div className="mb-4 rounded-lg bg-slate-800/80 px-4 py-3 border border-slate-700/50">
            <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
              Task
            </p>
            <p className="text-slate-200 font-medium">{task?.title}</p>
          </div>

          {/* Textarea */}
          <div className="mb-4">
            <label htmlFor="help-request-text" className="sr-only">
              Describe what help you need
            </label>
            <textarea
              id="help-request-text"
              value={helpText}
              onChange={(e) => setHelpText(e.target.value.slice(0, MAX_CHARS))}
              placeholder="e.g., Need help finding reputable plumbers in Hurst, TX area for water heater replacement"
              className="w-full h-28 px-4 py-3 rounded-lg bg-slate-800 border border-slate-600/60 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 resize-none"
              maxLength={MAX_CHARS}
              disabled={isSubmitting}
              autoFocus
            />
            <div className="mt-1 flex justify-end">
              <span className="text-xs text-slate-500">
                {helpText.length}/{MAX_CHARS}
              </span>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 justify-end">
            <button
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2 rounded-lg border border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-slate-100 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="px-4 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-500 transition-colors disabled:opacity-50 flex items-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                  Sending...
                </>
              ) : (
                <>
                  <span className="text-xs">✦</span> Request Help
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
