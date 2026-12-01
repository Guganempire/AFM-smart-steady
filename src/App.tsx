import React, { useEffect, useState } from 'react';
import { Share2, Check, Copy, X } from 'lucide-react';
import { LearningOutcomesView } from './components/LearningOutcomesView';
import { SpecimensView } from './components/SpecimensView';
import { ParticularsLabView } from './components/ParticularsLabView';
import { FinalAccountsLabView } from './components/FinalAccountsLabView';
import { QuickExamQuizView } from './components/QuickExamQuizView';

type ActiveTab = 'outcomes' | 'specimens' | 'drcr' | 'final' | 'quiz';

const STORAGE_KEY = 'afm_mba_sem1_revised_chapters_v1';

const NAV_ITEMS: { key: ActiveTab; label: string }[] = [
  { key: 'outcomes', label: 'Outcomes' },
  { key: 'specimens', label: 'Specimens' },
  { key: 'drcr', label: 'Dr/Cr Lab' },
  { key: 'final', label: 'Final A/c Lab' },
  { key: 'quiz', label: 'Quick Test' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('outcomes');
  const [revisedChapters, setRevisedChapters] = useState<Record<string, boolean>>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  const [shareToast, setShareToast] = useState<boolean>(false);
  const [shareModalOpen, setShareModalOpen] = useState<boolean>(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(revisedChapters));
    } catch {
      // Ignore storage quota errors in restricted iframe environments
    }
  }, [revisedChapters]);

  const handleToggleRevised = (chapterId: string) => {
    setRevisedChapters((prev) => ({
      ...prev,
      [chapterId]: !prev[chapterId],
    }));
  };

  const handleNavigate = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const shareText = `MBA General Sem 1 — Accounting for Managers (Units I & II) Exam Prep: Simple Learning Outcomes, Official Specimens, Debtors/Creditors Dr/Cr Calculator & Final Accounts Checker. Good luck on today's exam everyone! ${
    typeof window !== 'undefined' ? window.location.href : ''
  }`;

  const handleShareWithClass = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(shareText);
        setShareToast(true);
        window.setTimeout(() => setShareToast(false), 3200);
        return;
      }
      setShareModalOpen(true);
    } catch {
      setShareModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans flex flex-col">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single-text brand wordmark */}
          <button
            type="button"
            onClick={() => handleNavigate('outcomes')}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            AFM Exam Prep
          </button>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 overflow-x-auto"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleNavigate(item.key)}
                  className={`relative py-5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active ? 'text-blue-700' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute left-0 right-0 bottom-0 h-0.5 bg-blue-700" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action Button */}
          <button
            type="button"
            onClick={handleShareWithClass}
            className="px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            {shareToast ? (
              <>
                <Check className="w-4 h-4" />
                Copied for Class!
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4" />
                Share with Class
              </>
            )}
          </button>
        </div>

        {/* Compact Mobile Nav Row */}
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-slate-100 px-3 flex items-center gap-1 overflow-x-auto"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeTab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleNavigate(item.key)}
                className={`px-3 py-2.5 text-xs font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                  active
                    ? 'border-blue-700 text-blue-700'
                    : 'border-transparent text-slate-600'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeTab === 'outcomes' && (
          <LearningOutcomesView
            revisedChapters={revisedChapters}
            onToggleRevised={handleToggleRevised}
            onNavigate={handleNavigate}
          />
        )}
        {activeTab === 'specimens' && (
          <SpecimensView onNavigateToLab={(tab) => handleNavigate(tab)} />
        )}
        {activeTab === 'drcr' && <ParticularsLabView />}
        {activeTab === 'final' && <FinalAccountsLabView />}
        {activeTab === 'quiz' && <QuickExamQuizView />}
      </main>

      {/* Quiet Academic Footer */}
      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <div>
            MBA General Semester 1 · Accounting for Managers (Units I &amp; II) · Study Prep Only (Not for Sale)
          </div>
          <div className="font-medium text-slate-700">
            Good luck on today&apos;s exam, everyone — let&apos;s ace this!
          </div>
        </div>
      </footer>

      {/* Fallback Share Dialog (if clipboard is blocked inside iframe) */}
      {shareModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Share study link with classmates"
        >
          <div className="bg-white border border-slate-200 rounded-xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Share with MBA Sem 1 Classmates
              </h2>
              <button
                type="button"
                onClick={() => setShareModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                aria-label="Close share dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-slate-600">
              Copy this message to send in your class WhatsApp group before the exam:
            </p>
            <textarea
              readOnly
              rows={4}
              value={shareText}
              onFocus={(e) => e.currentTarget.select()}
              className="w-full p-3 rounded-lg border border-slate-300 bg-slate-50 text-xs font-mono text-slate-800 focus:outline-none"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShareModalOpen(false)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  try {
                    const ta = document.createElement('textarea');
                    ta.value = shareText;
                    document.body.appendChild(ta);
                    ta.select();
                    document.execCommand('copy');
                    document.body.removeChild(ta);
                    setShareModalOpen(false);
                    setShareToast(true);
                    window.setTimeout(() => setShareToast(false), 3200);
                  } catch {
                    // User can manually copy from the selected textarea
                  }
                }}
                className="px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Copy className="w-4 h-4" />
                Copy Message
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
