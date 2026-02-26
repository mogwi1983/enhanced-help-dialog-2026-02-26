'use client';

import { useState } from 'react';
import JamesTasksWithArchive from '@/components/dashboard/JamesTasks_with_archive';

const DEMO_TASKS = [
  { id: '1', title: 'research water heaters', needs_help: false },
  { id: '2', title: 'schedule plumber visit', needs_help: false },
  { id: '3', title: 'compare insurance quotes', needs_help: true, help_note: 'Need help finding reputable plumbers in Hurst, TX' },
];

export default function DashboardPage() {
  const [toasts, setToasts] = useState([]);

  const showToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  return (
    <main className="min-h-screen p-6 md:p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-slate-100 mb-6">Tasks</h1>
        <JamesTasksWithArchive
          initialTasks={DEMO_TASKS}
          showToast={showToast}
        />
      </div>

      {/* Toast container */}
      <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="px-4 py-2 rounded-lg bg-slate-800 border border-slate-600 text-slate-200 shadow-lg"
          >
            {t.message}
          </div>
        ))}
      </div>
    </main>
  );
}
