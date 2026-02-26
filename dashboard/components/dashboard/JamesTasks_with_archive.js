'use client';

import { useState, useCallback } from 'react';
import HelpRequestDialog from './HelpRequestDialog';

export default function JamesTasksWithArchive({
  initialTasks = [],
  onRequestHelp: onRequestHelpProp,
  showToast: showToastProp,
}) {
  const [tasks, setTasks] = useState(initialTasks);
  const [helpDialogOpen, setHelpDialogOpen] = useState(false);
  const [helpDialogTask, setHelpDialogTask] = useState(null);

  const showToast = useCallback(
    (message, type = 'info') => {
      if (showToastProp) {
        showToastProp(message, type);
      } else {
        console.log(`[Toast] ${message}`);
      }
    },
    [showToastProp]
  );

  async function handleRequestHelp(task, helpText) {
    const helpNote =
      helpText ||
      `Help requested via dashboard at ${new Date().toLocaleString()}`;

    setTasks((prev) =>
      prev.map((t) => (t.id === task.id ? { ...t, needs_help: true } : t))
    );

    try {
      // Update database with detailed help request
      const taskRes = await fetch('/api/tasks', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: task.id,
          needs_help: true,
          help_note: helpNote,
        }),
      });

      if (!taskRes.ok) {
        throw new Error('Failed to update task');
      }

      // Send real-time notification to Samantha via Telegram
      await fetch('/api/notify-samantha', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          taskTitle: task.title,
          helpNote: helpText || helpNote,
          taskId: task.id,
        }),
      });

      if (onRequestHelpProp) {
        onRequestHelpProp(task, helpText);
      }

      showToast(`✦ Help requested for "${task.title}"`);
    } catch {
      setTasks((prev) =>
        prev.map((t) => (t.id === task.id ? { ...t, needs_help: false } : t))
      );
      showToast('Failed to request help', 'error');
    }
  }

  function openHelpDialog(task) {
    setHelpDialogTask(task);
    setHelpDialogOpen(true);
  }

  function closeHelpDialog() {
    setHelpDialogOpen(false);
    setHelpDialogTask(null);
  }

  async function handleHelpDialogSubmit(task, helpText) {
    await handleRequestHelp(task, helpText);
    // Dialog calls onClose after submit; we close here as fallback
    closeHelpDialog();
  }

  return (
    <>
      <div className="space-y-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="rounded-xl border border-slate-600/50 bg-slate-800/40 p-4 hover:border-slate-500/50 transition-colors"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <h3 className="font-medium text-slate-200 truncate">
                  {task.title}
                </h3>
                {task.needs_help && (
                  <span className="inline-flex items-center gap-1 mt-2 text-xs px-2 py-1 rounded-md bg-purple-500/20 text-purple-300 border border-purple-500/40">
                    <span>✦</span> Help requested
                  </span>
                )}
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  openHelpDialog(task);
                }}
                className="shrink-0 text-xs px-3 py-1.5 rounded-lg border border-purple-500/40 text-purple-300 hover:text-white hover:bg-purple-500/20 hover:border-purple-500/60 transition-colors flex items-center gap-1"
                title="Ask Samantha for help with this task"
              >
                <span className="text-xs">✦</span> Help
              </button>
            </div>
          </div>
        ))}
      </div>

      <HelpRequestDialog
        isOpen={helpDialogOpen}
        onClose={closeHelpDialog}
        task={helpDialogTask}
        onSubmit={handleHelpDialogSubmit}
      />
    </>
  );
}
