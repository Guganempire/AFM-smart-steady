import React, { useState } from 'react';
import {
  Check,
  X,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import {
  LEARNING_OUTCOME_CHAPTERS,
  ACCOUNTING_CONCEPTS_DATA,
  COMPARISON_TABLES,
  ADJUSTMENTS_MASTER_LIST,
  ACCOUNTING_EQUATION_PROBLEMS,
} from '../data/learningOutcomes';
import { formatNumberIN } from '../utils/formatters';

interface LearningOutcomesViewProps {
  revisedChapters: Record<string, boolean>;
  onToggleRevised: (chapterId: string) => void;
  onNavigate: (tab: 'outcomes' | 'specimens' | 'drcr' | 'final' | 'quiz') => void;
}

export const LearningOutcomesView: React.FC<LearningOutcomesViewProps> = ({
  revisedChapters,
  onToggleRevised,
  onNavigate,
}) => {
  const [expandedChapter, setExpandedChapter] = useState<string>('ch1');
  const [conceptFilter, setConceptFilter] = useState<'All' | 'Concept' | 'Convention'>('All');
  const [activeComparison, setActiveComparison] = useState<string>(COMPARISON_TABLES[0].id);

  // Accounting Equation interactive state (Slide 46)
  const [eqInputs, setEqInputs] = useState<Record<string, string>>({});
  const [eqChecked, setEqChecked] = useState<boolean>(false);

  const revisedCount = LEARNING_OUTCOME_CHAPTERS.filter((c) => revisedChapters[c.id]).length;
  const filteredConcepts =
    conceptFilter === 'All'
      ? ACCOUNTING_CONCEPTS_DATA
      : ACCOUNTING_CONCEPTS_DATA.filter((item) => item.category === conceptFilter);

  const selectedComparison =
    COMPARISON_TABLES.find((t) => t.id === activeComparison) ?? COMPARISON_TABLES[0];

  const handleEqCheck = () => setEqChecked(true);
  const handleEqReset = () => {
    setEqInputs({});
    setEqChecked(false);
  };
  const handleEqReveal = () => {
    const filled: Record<string, string> = {};
    ACCOUNTING_EQUATION_PROBLEMS.forEach((p) => {
      filled[p.id] = String(p.correctAnswer);
    });
    setEqInputs(filled);
    setEqChecked(true);
  };

  const eqCorrectCount = ACCOUNTING_EQUATION_PROBLEMS.filter((p) => {
    const raw = (eqInputs[p.id] ?? '').replace(/,/g, '').trim();
    return Number(raw) === p.correctAnswer;
  }).length;

  return (
    <div className="space-y-12">
      {/* Exam-Day Hero Anchor */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 md:p-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-medium text-blue-700 tracking-tight">
              MBA General · Semester 1 · Accounting for Managers · Units I &amp; II · Free Classmate Study Guide
            </p>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              Simple Exam-Day Learning Outcomes &amp; Interactive Accounting Lab
            </h1>
            <p className="text-slate-600 text-base leading-relaxed">
              Everything from your 225-slide class deck condensed into crisp chapter outcomes, exact exam specimen formats, and live Debtors/Creditors, Trial Balance, and Final Accounts calculators with instant Correct/Wrong checks. Good luck on today&apos;s exam—let&apos;s ace this together.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigate('drcr')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Practice Dr/Cr &amp; Totals</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('specimens')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-900 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>View All Specimens</span>
            </button>
          </div>
        </div>

        {/* Full-Width 4-Column Quick Launch & Revision Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8 pt-6 border-t border-slate-200">
          <button
            onClick={() => onNavigate('specimens')}
            className="text-left p-4 rounded-lg border border-slate-200 hover:border-blue-300 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <p className="text-xs text-slate-500">01 · Memorize Proformas</p>
            <p className="text-sm font-semibold text-slate-900 mt-1">8 Official Specimen Formats</p>
            <p className="text-xs text-slate-600 mt-1">Journal, Ledger, Cash Book, Trial Balance, Trading, P&amp;L &amp; Balance Sheet</p>
          </button>

          <button
            onClick={() => onNavigate('drcr')}
            className="text-left p-4 rounded-lg border border-slate-200 hover:border-blue-300 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <p className="text-xs text-slate-500">02 · Classify &amp; Total</p>
            <p className="text-sm font-semibold text-slate-900 mt-1">Debtors / Creditors &amp; Dr/Cr Lab</p>
            <p className="text-xs text-slate-600 mt-1">Pick Dr/Cr for every particular, auto-calculate totals &amp; grade Correct/Wrong</p>
          </button>

          <button
            onClick={() => onNavigate('final')}
            className="text-left p-4 rounded-lg border border-slate-200 hover:border-blue-300 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <p className="text-xs text-slate-500">03 · Big Exam Question</p>
            <p className="text-sm font-semibold text-slate-900 mt-1">Final Accounts &amp; Adjustments</p>
            <p className="text-xs text-slate-600 mt-1">Build Trading, P&amp;L &amp; Balance Sheet with live Gross Profit, Net Profit &amp; Tally</p>
          </button>

          <button
            onClick={() => onNavigate('quiz')}
            className="text-left p-4 rounded-lg border border-slate-200 hover:border-blue-300 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <p className="text-xs text-slate-500">04 · Last-Minute Check</p>
            <p className="text-sm font-semibold text-slate-900 mt-1">15-Question Rapid Exam Test</p>
            <p className="text-xs text-slate-600 mt-1">Verify GAAP, IFRS, Discounts, Adjustments &amp; Suspense A/c traps in 5 mins</p>
          </button>
        </div>
      </section>

      {/* Chapter-wise Learning Outcomes */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Chapter-Wise Simple Learning Outcomes</h2>
            <p className="text-sm text-slate-600">
              Click any chapter to revise bullet outcomes and exam traps, then tick it off once revised.
            </p>
          </div>
          <p className="text-sm font-medium text-slate-700 font-mono tabular-nums whitespace-nowrap">
            Revised: {revisedCount} / {LEARNING_OUTCOME_CHAPTERS.length} Chapters
          </p>
        </div>

        <div className="space-y-3">
          {LEARNING_OUTCOME_CHAPTERS.map((chapter) => {
            const isOpen = expandedChapter === chapter.id;
            const isDone = Boolean(revisedChapters[chapter.id]);
            return (
              <div
                key={chapter.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden"
              >
                <div className="flex items-center justify-between gap-4 px-5 py-4">
                  <button
                    onClick={() => setExpandedChapter(isOpen ? '' : chapter.id)}
                    className="flex-1 text-left flex items-start sm:items-center gap-4 cursor-pointer min-w-0"
                  >
                    <span className="font-mono text-sm font-semibold text-blue-700 shrink-0 mt-0.5 sm:mt-0">
                      {chapter.chapterNumber}.
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                        <span>{chapter.unit}</span>
                        <span aria-hidden="true">·</span>
                        <span>{chapter.slidesRange}</span>
                        <span aria-hidden="true">·</span>
                        <span>{chapter.examWeight}</span>
                      </div>
                      <h3 className="text-base font-semibold text-slate-900 mt-0.5">
                        {chapter.title}
                      </h3>
                      <p className="text-sm text-slate-600 mt-0.5">{chapter.oneLineGoal}</p>
                    </div>
                  </button>

                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      onClick={() => onToggleRevised(chapter.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isDone
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{isDone ? 'Revised' : 'Mark Done'}</span>
                    </button>
                    <button
                      onClick={() => setExpandedChapter(isOpen ? '' : chapter.id)}
                      aria-label={isOpen ? 'Collapse chapter' : 'Expand chapter'}
                      className="p-2 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div className="px-5 pb-6 pt-4 border-t border-slate-200 bg-slate-50/50 space-y-5">
                    <div>
                      <h4 className="text-xs font-semibold text-slate-700 mb-2">
                        What you should be able to write &amp; solve in the exam
                      </h4>
                      <ul className="space-y-2">
                        {chapter.outcomes.map((outcome, idx) => (
                          <li key={idx} className="text-sm text-slate-700 flex items-start gap-2.5 leading-relaxed">
                            <span className="font-mono text-xs text-slate-400 mt-1 shrink-0">
                              {idx + 1}.
                            </span>
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                      {chapter.keyTakeaways.map((tk) => (
                        <div
                          key={tk.label}
                          className="bg-white border border-slate-200 rounded-lg p-4 space-y-1"
                        >
                          <p className="text-xs font-semibold text-blue-800">{tk.label}</p>
                          <p className="text-sm text-slate-700 leading-relaxed">{tk.detail}</p>
                        </div>
                      ))}
                    </div>

                    <div className="bg-amber-50/70 border border-amber-200 rounded-lg p-4 space-y-1.5">
                      <p className="text-xs font-semibold text-amber-900">Exam Hall Reminders</p>
                      {chapter.examTips.map((tip, i) => (
                        <p key={i} className="text-sm text-amber-950 leading-relaxed">
                          • {tip}
                        </p>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Accounting Equation Mini-Drill (Slide 46) */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-xs text-slate-500">Slide 44–46 · Interactive Check</p>
            <h2 className="text-lg font-bold text-slate-900 mt-0.5">
              Accounting Equation Practice: Total Assets = Liabilities + Capital
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Type the missing figure for each row from Slide 46, then click Finalize &amp; Check.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleEqCheck}
              className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Finalize &amp; Check
            </button>
            <button
              onClick={handleEqReveal}
              className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Show Answers
            </button>
            <button
              onClick={handleEqReset}
              className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-left text-xs font-semibold text-slate-600">
                <th className="py-2.5 pr-4">Case</th>
                <th className="py-2.5 px-4 text-right">Assets (₹)</th>
                <th className="py-2.5 px-4 text-right">Liabilities (₹)</th>
                <th className="py-2.5 px-4 text-right">Capital (₹)</th>
                <th className="py-2.5 pl-4">Result &amp; Formula</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ACCOUNTING_EQUATION_PROBLEMS.map((row) => {
                const rawVal = (eqInputs[row.id] ?? '').replace(/,/g, '').trim();
                const isRight = rawVal !== '' && Number(rawVal) === row.correctAnswer;
                return (
                  <tr key={row.id} className="hover:bg-slate-50/70">
                    <td className="py-3 pr-4 font-mono font-medium text-slate-700">{row.label}</td>
                    {(['assets', 'liabilities', 'capital'] as const).map((col) => (
                      <td key={col} className="py-3 px-4 text-right font-mono tabular-nums">
                        {row[col] !== null ? (
                          <span className="text-slate-900">{formatNumberIN(row[col]!)}</span>
                        ) : (
                          <input
                            type="text"
                            inputMode="numeric"
                            placeholder="Enter ₹"
                            value={eqInputs[row.id] ?? ''}
                            onChange={(e) => {
                              setEqInputs((prev) => ({ ...prev, [row.id]: e.target.value }));
                              if (eqChecked) setEqChecked(false);
                            }}
                            aria-label={`Enter missing ${col} for case ${row.label}`}
                            className={`w-32 text-right px-2.5 py-1.5 text-sm font-mono tabular-nums rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-600 ${
                              eqChecked
                                ? isRight
                                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                                  : 'border-red-400 bg-red-50 text-red-900'
                                : 'border-slate-300 bg-white text-slate-900'
                            }`}
                          />
                        )}
                      </td>
                    ))}
                    <td className="py-3 pl-4 text-xs">
                      {eqChecked ? (
                        isRight ? (
                          <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700">
                            <CheckCircle2 className="w-4 h-4 shrink-0" />
                            <span>Correct · {row.formulaUsed}</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 font-medium text-red-700">
                            <XCircle className="w-4 h-4 shrink-0" />
                            <span>
                              Wrong · Answer: ₹{formatNumberIN(row.correctAnswer)} ({row.formulaUsed})
                            </span>
                          </span>
                        )
                      ) : (
                        <span className="text-slate-400">Fill missing value</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {eqChecked && (
          <div
            className={`p-3.5 rounded-lg border text-sm font-medium flex items-center justify-between ${
              eqCorrectCount === ACCOUNTING_EQUATION_PROBLEMS.length
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-amber-50 border-amber-200 text-amber-900'
            }`}
          >
            <span>
              Score: {eqCorrectCount} / {ACCOUNTING_EQUATION_PROBLEMS.length} Correct
            </span>
            <span>
              {eqCorrectCount === ACCOUNTING_EQUATION_PROBLEMS.length
                ? 'All 6 equations verified!'
                : 'Check the highlighted rows above and retry.'}
            </span>
          </div>
        )}
      </section>

      {/* 8 Concepts & 4 Conventions Quick Revision Deck */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Accounting Concepts &amp; Conventions (GAAP Cheat Sheet)
            </h2>
            <p className="text-sm text-slate-600">
              Slides 49–62 · Memorize the 1-line hook and PDF example for guaranteed theory marks.
            </p>
          </div>
          <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start sm:self-auto">
            {(['All', 'Concept', 'Convention'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setConceptFilter(tab)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  conceptFilter === tab
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab === 'All' ? 'All (12)' : tab === 'Concept' ? '8 Concepts' : '4 Conventions'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredConcepts.map((item) => (
            <div
              key={item.name}
              className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <p className="text-xs text-slate-500">
                  {item.category} · <span className="text-blue-700 font-medium">{item.memoryHook}</span>
                </p>
                <h3 className="text-base font-semibold text-slate-900">{item.name}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.explanation}</p>
              </div>
              <p className="text-xs text-slate-700 pt-3 border-t border-slate-100 leading-relaxed">
                <span className="font-semibold text-slate-900">Example: </span>
                {item.pdfExample}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Essential 4 Comparison Tables */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Key Exam Differences Tables</h2>
            <p className="text-sm text-slate-600">
              High-scoring side-by-side comparisons directly from your lecture slides.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {COMPARISON_TABLES.map((tbl) => (
              <button
                key={tbl.id}
                onClick={() => setActiveComparison(tbl.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeComparison === tbl.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tbl.leftHeader} vs {tbl.rightHeader.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-base font-semibold text-slate-900 mb-3">{selectedComparison.title}</h3>
          <div className="overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-left text-xs font-semibold text-slate-700">
                  <th className="py-3 px-4 w-1/5">Basis</th>
                  <th className="py-3 px-4 w-2/5">{selectedComparison.leftHeader}</th>
                  <th className="py-3 px-4 w-2/5">{selectedComparison.rightHeader}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {selectedComparison.rows.map((r) => (
                  <tr key={r.basis} className="hover:bg-slate-50/50">
                    <td className="py-3 px-4 font-semibold text-slate-800">{r.basis}</td>
                    <td className="py-3 px-4 text-slate-700">{r.left}</td>
                    <td className="py-3 px-4 text-slate-700">{r.right}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Master 9 Adjustments Cheat Sheet (Slides 196–213) */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-blue-700">Slides 196–213 · Must Memorize Before Entering Exam Hall</p>
            <h2 className="text-xl font-bold text-slate-900 mt-0.5">
              The 9 Final Accounts Adjustments (Dual-Effect Master Table)
            </h2>
          </div>
          <button
            onClick={() => onNavigate('final')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Practice Final Accounts Lab</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-3.5">
          <strong>Golden Exam Rule:</strong> Every item given <strong>OUTSIDE</strong> the Trial Balance (Adjustments) is entered <strong>TWICE</strong> (once in Trading/P&amp;L A/c, once in Balance Sheet). Any adjustment item already given <strong>INSIDE</strong> the Trial Balance is entered <strong>ONCE ONLY</strong>!
        </p>

        <div className="overflow-x-auto border border-slate-200 rounded-lg">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-left text-xs font-semibold text-slate-700">
                <th className="py-3 px-3 w-10">#</th>
                <th className="py-3 px-3">Adjustment Item</th>
                <th className="py-3 px-3">Effect 1 (Trading / P&amp;L A/c)</th>
                <th className="py-3 px-3">Effect 2 (Balance Sheet)</th>
                <th className="py-3 px-3">If Inside Trial Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {ADJUSTMENTS_MASTER_LIST.map((adj) => (
                <tr key={adj.id} className="hover:bg-slate-50/60 align-top">
                  <td className="py-3 px-3 font-mono text-xs text-slate-500">{adj.id}</td>
                  <td className="py-3 px-3">
                    <p className="font-semibold text-slate-900">{adj.item}</p>
                    <p className="text-xs text-slate-500 mt-1 font-mono">{adj.exampleCalc}</p>
                  </td>
                  <td className="py-3 px-3 text-slate-700">{adj.effectOne}</td>
                  <td className="py-3 px-3 text-slate-700">{adj.effectTwo}</td>
                  <td className="py-3 px-3 text-xs text-amber-900 bg-amber-50/40">{adj.insideTrialBalanceTrap}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
