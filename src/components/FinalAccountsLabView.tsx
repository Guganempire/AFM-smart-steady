import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  RotateCcw,
  Eye,
  Calculator,
} from 'lucide-react';
import {
  FINAL_ACCOUNTS_PROBLEMS,
  type FinalAccountBucket,
  type FinalAccountItem,
} from '../data/practiceProblems';
import { formatRs, formatNumberIN } from '../utils/formatters';

const TRADING_ONLY_BUCKETS: { key: FinalAccountBucket; short: string }[] = [
  { key: 'Trading Dr', short: 'Trading Dr' },
  { key: 'Trading Cr', short: 'Trading Cr' },
  { key: 'Exclude', short: 'Exclude (P&L)' },
];

const FULL_FINAL_BUCKETS: { key: FinalAccountBucket; short: string }[] = [
  { key: 'Trading Dr', short: 'Trading Dr' },
  { key: 'Trading Cr', short: 'Trading Cr' },
  { key: 'P&L Dr', short: 'P&L Dr' },
  { key: 'P&L Cr', short: 'P&L Cr' },
  { key: 'B/S Liability', short: 'B/S Liab' },
  { key: 'B/S Asset', short: 'B/S Asset' },
];

export const FinalAccountsLabView: React.FC = () => {
  const [selectedProblemId, setSelectedProblemId] = useState<string>(
    FINAL_ACCOUNTS_PROBLEMS[2].id // Default to Mrs. Agarwal & Bros. Full Final Accounts
  );
  const [selections, setSelections] = useState<Record<string, FinalAccountBucket>>({});
  const [finalized, setFinalized] = useState<boolean>(false);

  const problem = useMemo(
    () =>
      FINAL_ACCOUNTS_PROBLEMS.find((p) => p.id === selectedProblemId) ??
      FINAL_ACCOUNTS_PROBLEMS[0],
    [selectedProblemId]
  );

  const buckets = problem.mode === 'trading-only' ? TRADING_ONLY_BUCKETS : FULL_FINAL_BUCKETS;

  const handleSwitchProblem = (id: string) => {
    setSelectedProblemId(id);
    setSelections({});
    setFinalized(false);
  };

  const computed = useMemo(() => {
    const grouped: Record<FinalAccountBucket, FinalAccountItem[]> = {
      'Trading Dr': [],
      'Trading Cr': [],
      'P&L Dr': [],
      'P&L Cr': [],
      'B/S Liability': [],
      'B/S Asset': [],
      Exclude: [],
    };

    let assignedCount = 0;
    let correctCount = 0;

    for (const item of problem.items) {
      const choice = selections[item.id];
      if (choice) {
        assignedCount += 1;
        grouped[choice].push(item);
        if (choice === item.correctBucket) {
          correctCount += 1;
        }
      }
    }

    const sumBucket = (list: FinalAccountItem[]) =>
      list.reduce((acc, item) => acc + item.amount * (item.sign ?? 1), 0);

    const tradingDrTotal = sumBucket(grouped['Trading Dr']);
    const tradingCrTotal = sumBucket(grouped['Trading Cr']);
    const grossProfit = tradingCrTotal - tradingDrTotal;
    const tradingGrandTotal = Math.max(tradingDrTotal, tradingCrTotal);

    const pnlDrBase = sumBucket(grouped['P&L Dr']);
    const pnlCrBase = sumBucket(grouped['P&L Cr']);
    const pnlDrWithGL = pnlDrBase + (grossProfit < 0 ? Math.abs(grossProfit) : 0);
    const pnlCrWithGP = pnlCrBase + (grossProfit > 0 ? grossProfit : 0);
    const netProfit = pnlCrWithGP - pnlDrWithGL;
    const pnlGrandTotal = Math.max(pnlDrWithGL, pnlCrWithGP);

    const bsLiabBase = sumBucket(grouped['B/S Liability']);
    const bsLiabTotal = bsLiabBase + netProfit;
    const bsAssetTotal = sumBucket(grouped['B/S Asset']);
    const bsDiff = Math.abs(bsLiabTotal - bsAssetTotal);

    return {
      grouped,
      assignedCount,
      correctCount,
      tradingDrTotal,
      tradingCrTotal,
      grossProfit,
      tradingGrandTotal,
      pnlDrBase,
      pnlCrBase,
      netProfit,
      pnlGrandTotal,
      bsLiabBase,
      bsLiabTotal,
      bsAssetTotal,
      bsDiff,
    };
  }, [problem, selections]);

  const handleRevealSolution = () => {
    const solved: Record<string, FinalAccountBucket> = {};
    problem.items.forEach((item) => {
      solved[item.id] = item.correctBucket;
    });
    setSelections(solved);
    setFinalized(true);
  };

  const gpMatches = computed.grossProfit === problem.expectedGrossProfit;
  const npMatches =
    problem.expectedNetProfit === undefined ||
    computed.netProfit === problem.expectedNetProfit;
  const bsMatches =
    problem.expectedBalanceSheetTotal === undefined ||
    (computed.bsLiabTotal === problem.expectedBalanceSheetTotal &&
      computed.bsAssetTotal === problem.expectedBalanceSheetTotal);
  const allCorrect =
    computed.correctCount === problem.items.length && gpMatches && npMatches && bsMatches;

  return (
    <div className="space-y-6">
      {/* Header & Problem Picker */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-1.5">
          Unit II Interactive Financial Statements · Auto-Calculate GP, NP &amp; Balance Sheet Tally
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          Final Accounts Builder &amp; Checker
        </h1>
        <p className="text-sm text-slate-600 mt-1.5 max-w-3xl">
          Assign every Trial Balance &amp; Adjustment particular to Trading A/c, Profit &amp; Loss A/c, or Balance Sheet. Gross Profit, Net Profit, and Balance Sheet Totals auto-calculate live as you build.
        </p>

        <div className="mt-5 pt-5 border-t border-slate-200">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
            Select Official PDF Problem ({FINAL_ACCOUNTS_PROBLEMS.length} Worked &amp; Unsolved Cases)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {FINAL_ACCOUNTS_PROBLEMS.map((p) => {
              const active = p.id === problem.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleSwitchProblem(p.id)}
                  className={`text-left px-4 py-3 rounded-lg border transition-colors cursor-pointer ${
                    active
                      ? 'bg-slate-900 border-slate-900 text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  <div className="text-sm font-semibold leading-snug">{p.title}</div>
                  <div
                    className={`text-xs mt-1 ${active ? 'text-slate-300' : 'text-slate-500'}`}
                  >
                    {p.slideRef} · {p.mode === 'trading-only' ? 'Trading A/c' : 'Full Final A/c'} ·{' '}
                    {p.items.length} items
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Adjustment Notes Box */}
      <section className="bg-white border border-slate-200 rounded-xl p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              {problem.companyName} — {problem.periodLabel}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Source: {problem.slideRef} · Remember: Adjustments outside Trial Balance always have TWO effects.
            </p>
          </div>
          <div className="text-xs font-mono tabular-nums font-semibold text-slate-700">
            Assigned: {computed.assignedCount} / {problem.items.length}
          </div>
        </div>
        <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
          {problem.adjustmentsSummary.map((note, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="text-blue-700 font-bold">·</span>
              <span>{note}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Finalized Grading Banner */}
      {finalized && (
        <section
          className={`rounded-xl border p-5 ${
            allCorrect ? 'bg-emerald-50/70 border-emerald-200' : 'bg-rose-50/70 border-rose-200'
          }`}
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              {allCorrect ? (
                <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-6 h-6 text-rose-700 shrink-0 mt-0.5" />
              )}
              <div>
                <h3
                  className={`font-display text-base font-bold ${
                    allCorrect ? 'text-emerald-900' : 'text-rose-900'
                  }`}
                >
                  {allCorrect
                    ? `100% Verified! ${problem.companyName} Final Accounts Tallied Perfectly.`
                    : `${computed.correctCount} of ${problem.items.length} Particulars Correct · Review items marked Wrong below.`}
                </h3>
                <div className="flex flex-wrap gap-x-5 gap-y-1 mt-1.5 text-xs text-slate-700">
                  <span className="inline-flex items-center gap-1">
                    {gpMatches ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                    ) : (
                      <XCircle className="w-3.5 h-3.5 text-rose-700" />
                    )}
                    Gross Profit: <strong className="font-mono">{formatRs(computed.grossProfit)}</strong>{' '}
                    (Expected {formatRs(problem.expectedGrossProfit)})
                  </span>
                  {problem.expectedNetProfit !== undefined && (
                    <span className="inline-flex items-center gap-1">
                      {npMatches ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                      ) : (
                        <XCircle className="w-3.5 h-3.5 text-rose-700" />
                      )}
                      Net Profit: <strong className="font-mono">{formatRs(computed.netProfit)}</strong>{' '}
                      (Expected {formatRs(problem.expectedNetProfit)})
                    </span>
                  )}
                  {problem.expectedBalanceSheetTotal !== undefined && (
                    <span className="inline-flex items-center gap-1">
                      {bsMatches ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                      ) : (
                        <XCircle className="w-3.5 h-3.5 text-rose-700" />
                      )}
                      B/S Tally:{' '}
                      <strong className="font-mono">
                        {formatRs(computed.bsLiabTotal)} / {formatRs(computed.bsAssetTotal)}
                      </strong>{' '}
                      (Expected {formatRs(problem.expectedBalanceSheetTotal)})
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="font-mono tabular-nums text-lg font-bold text-slate-900 shrink-0">
              {computed.correctCount} / {problem.items.length}
            </div>
          </div>
        </section>
      )}

      {/* Main Two-Column Workbench */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* LEFT: Particulars Picker */}
        <div className="xl:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <h3 className="font-display text-sm font-bold text-slate-900 uppercase tracking-wider">
              Step 1 · Place Each Particular
            </h3>
            <span className="text-xs text-slate-500">
              Items marked (−) are auto-deducted from their side
            </span>
          </div>

          <div className="divide-y divide-slate-200">
            {problem.items.map((item, idx) => {
              const sel = selections[item.id];
              const isCorrect = finalized && sel === item.correctBucket;
              const isWrong = finalized && sel !== item.correctBucket;

              return (
                <div
                  key={item.id}
                  className={`p-4 ${
                    isWrong ? 'bg-rose-50/40' : isCorrect ? 'bg-emerald-50/30' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-slate-900">
                        <span className="font-mono text-xs text-slate-400 mr-2">{idx + 1}.</span>
                        {item.particular}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5 flex flex-wrap gap-x-2">
                        {item.sign === -1 && (
                          <span className="font-semibold text-amber-800">
                            Less (−) Deducted on its side
                          </span>
                        )}
                        {item.isAdjustmentEffect && (
                          <span className="text-blue-700 font-medium">Adjustment Effect</span>
                        )}
                      </div>
                    </div>
                    <div className="font-mono tabular-nums text-sm font-bold text-slate-900 shrink-0">
                      {item.sign === -1 ? `(${formatNumberIN(item.amount)})` : formatRs(item.amount)}
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {buckets.map((b) => (
                      <button
                        key={b.key}
                        type="button"
                        onClick={() => {
                          setSelections((prev) => ({ ...prev, [item.id]: b.key }));
                          if (finalized) setFinalized(false);
                        }}
                        className={`px-2.5 py-1.5 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                          sel === b.key
                            ? 'bg-blue-700 border-blue-700 text-white'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {b.short}
                      </button>
                    ))}
                  </div>

                  {finalized && (
                    <div className="mt-2.5 pt-2 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                      <span className="text-slate-600">{item.reason}</span>
                      {isCorrect ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 shrink-0">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Correct
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-semibold text-rose-700 shrink-0">
                          <XCircle className="w-3.5 h-3.5" />
                          Wrong · Should be {item.correctBucket}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Action Bar */}
          <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => {
                setSelections({});
                setFinalized(false);
              }}
              className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </button>
            <button
              type="button"
              onClick={handleRevealSolution}
              className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Eye className="w-4 h-4" />
              Show Worked Solution
            </button>
            <button
              type="button"
              onClick={() => setFinalized(true)}
              className="px-5 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Calculator className="w-4 h-4" />
              Finalize &amp; Grade
            </button>
          </div>
        </div>

        {/* RIGHT: Live Auto-Calculated Financial Statements */}
        <div className="xl:col-span-5 space-y-5 xl:sticky xl:top-24">
          {/* 1. Live Trading Account */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-4 py-3 bg-slate-900 text-white flex items-center justify-between">
              <div className="font-display text-sm font-bold">
                Trading Account (Live Auto-Total)
              </div>
              <div className="font-mono text-xs text-slate-300">Dr | Cr</div>
            </div>
            <div className="grid grid-cols-2 divide-x divide-slate-200 text-xs">
              <div className="p-3 space-y-1.5">
                <div className="font-semibold text-slate-500 uppercase tracking-wider pb-1 border-b border-slate-100">
                  Debit (Direct Costs)
                </div>
                {computed.grouped['Trading Dr'].length === 0 ? (
                  <div className="text-slate-400 italic py-2">No items placed yet</div>
                ) : (
                  computed.grouped['Trading Dr'].map((item) => (
                    <div key={item.id} className="flex justify-between gap-2">
                      <span className="text-slate-700 truncate">
                        {item.sign === -1 ? 'Less: ' : 'To '}
                        {item.particular}
                      </span>
                      <span className="font-mono tabular-nums text-slate-900 shrink-0">
                        {item.sign === -1
                          ? `(${formatNumberIN(item.amount)})`
                          : formatNumberIN(item.amount)}
                      </span>
                    </div>
                  ))
                )}
                {computed.grossProfit >= 0 && computed.assignedCount > 0 && (
                  <div className="flex justify-between gap-2 pt-1.5 border-t border-slate-200 font-semibold text-emerald-800">
                    <span>To Gross Profit c/d</span>
                    <span className="font-mono tabular-nums">
                      {formatNumberIN(computed.grossProfit)}
                    </span>
                  </div>
                )}
              </div>

              <div className="p-3 space-y-1.5">
                <div className="font-semibold text-slate-500 uppercase tracking-wider pb-1 border-b border-slate-100">
                  Credit (Sales &amp; Stock)
                </div>
                {computed.grouped['Trading Cr'].length === 0 ? (
                  <div className="text-slate-400 italic py-2">No items placed yet</div>
                ) : (
                  computed.grouped['Trading Cr'].map((item) => (
                    <div key={item.id} className="flex justify-between gap-2">
                      <span className="text-slate-700 truncate">
                        {item.sign === -1 ? 'Less: ' : 'By '}
                        {item.particular}
                      </span>
                      <span className="font-mono tabular-nums text-slate-900 shrink-0">
                        {item.sign === -1
                          ? `(${formatNumberIN(item.amount)})`
                          : formatNumberIN(item.amount)}
                      </span>
                    </div>
                  ))
                )}
                {computed.grossProfit < 0 && computed.assignedCount > 0 && (
                  <div className="flex justify-between gap-2 pt-1.5 border-t border-slate-200 font-semibold text-rose-800">
                    <span>By Gross Loss c/d</span>
                    <span className="font-mono tabular-nums">
                      {formatNumberIN(Math.abs(computed.grossProfit))}
                    </span>
                  </div>
                )}
              </div>
            </div>
            <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs font-bold text-slate-900">
              <span>{computed.grossProfit >= 0 ? 'Gross Profit' : 'Gross Loss'}</span>
              <span className="font-mono tabular-nums text-sm">
                {formatRs(Math.abs(computed.grossProfit))}
              </span>
            </div>
          </div>

          {/* 2. Live Profit & Loss Account (Full Final Accounts only) */}
          {problem.mode === 'full-final' && (
            <>
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-4 py-3 bg-slate-800 text-white flex items-center justify-between">
                  <div className="font-display text-sm font-bold">
                    Profit &amp; Loss Account (Live)
                  </div>
                  <div className="font-mono text-xs text-slate-300">Dr | Cr</div>
                </div>
                <div className="grid grid-cols-2 divide-x divide-slate-200 text-xs">
                  <div className="p-3 space-y-1.5">
                    <div className="font-semibold text-slate-500 uppercase tracking-wider pb-1 border-b border-slate-100">
                      Debit (Indirect Exp)
                    </div>
                    {computed.grossProfit < 0 && (
                      <div className="flex justify-between gap-2 font-medium text-rose-700">
                        <span>To Gross Loss b/d</span>
                        <span className="font-mono tabular-nums">
                          {formatNumberIN(Math.abs(computed.grossProfit))}
                        </span>
                      </div>
                    )}
                    {computed.grouped['P&L Dr'].map((item) => (
                      <div key={item.id} className="flex justify-between gap-2">
                        <span className="text-slate-700 truncate">To {item.particular}</span>
                        <span className="font-mono tabular-nums text-slate-900 shrink-0">
                          {formatNumberIN(item.amount)}
                        </span>
                      </div>
                    ))}
                    {computed.netProfit >= 0 && computed.assignedCount > 0 && (
                      <div className="flex justify-between gap-2 pt-1.5 border-t border-slate-200 font-semibold text-emerald-800">
                        <span>To Net Profit (→ Cap)</span>
                        <span className="font-mono tabular-nums">
                          {formatNumberIN(computed.netProfit)}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-3 space-y-1.5">
                    <div className="font-semibold text-slate-500 uppercase tracking-wider pb-1 border-b border-slate-100">
                      Credit (Indirect Inc)
                    </div>
                    {computed.grossProfit > 0 && (
                      <div className="flex justify-between gap-2 font-medium text-emerald-700">
                        <span>By Gross Profit b/d</span>
                        <span className="font-mono tabular-nums">
                          {formatNumberIN(computed.grossProfit)}
                        </span>
                      </div>
                    )}
                    {computed.grouped['P&L Cr'].map((item) => (
                      <div key={item.id} className="flex justify-between gap-2">
                        <span className="text-slate-700 truncate">By {item.particular}</span>
                        <span className="font-mono tabular-nums text-slate-900 shrink-0">
                          {formatNumberIN(item.amount)}
                        </span>
                      </div>
                    ))}
                    {computed.netProfit < 0 && computed.assignedCount > 0 && (
                      <div className="flex justify-between gap-2 pt-1.5 border-t border-slate-200 font-semibold text-rose-800">
                        <span>By Net Loss (→ Cap)</span>
                        <span className="font-mono tabular-nums">
                          {formatNumberIN(Math.abs(computed.netProfit))}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs font-bold text-slate-900">
                  <span>{computed.netProfit >= 0 ? 'Net Profit' : 'Net Loss'}</span>
                  <span className="font-mono tabular-nums text-sm">
                    {formatRs(Math.abs(computed.netProfit))}
                  </span>
                </div>
              </div>

              {/* 3. Live Balance Sheet */}
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-4 py-3 bg-blue-800 text-white flex items-center justify-between">
                  <div className="font-display text-sm font-bold">Balance Sheet (Live Tally)</div>
                  <div className="font-mono text-xs text-blue-200">Liabilities | Assets</div>
                </div>
                <div className="grid grid-cols-2 divide-x divide-slate-200 text-xs">
                  <div className="p-3 space-y-1.5">
                    <div className="font-semibold text-slate-500 uppercase tracking-wider pb-1 border-b border-slate-100">
                      Liabilities &amp; Capital
                    </div>
                    {computed.grouped['B/S Liability'].map((item) => (
                      <div key={item.id} className="flex justify-between gap-2">
                        <span className="text-slate-700 truncate">
                          {item.sign === -1 ? 'Less: ' : ''}
                          {item.particular}
                        </span>
                        <span className="font-mono tabular-nums text-slate-900 shrink-0">
                          {item.sign === -1
                            ? `(${formatNumberIN(item.amount)})`
                            : formatNumberIN(item.amount)}
                        </span>
                      </div>
                    ))}
                    {computed.assignedCount > 0 && (
                      <div className="flex justify-between gap-2 pt-1 border-t border-slate-100 font-medium text-blue-800">
                        <span>{computed.netProfit >= 0 ? 'Add: Net Profit' : 'Less: Net Loss'}</span>
                        <span className="font-mono tabular-nums">
                          {computed.netProfit >= 0
                            ? formatNumberIN(computed.netProfit)
                            : `(${formatNumberIN(Math.abs(computed.netProfit))})`}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between gap-2 pt-2 border-t-2 border-slate-300 font-bold text-slate-900">
                      <span>Total</span>
                      <span className="font-mono tabular-nums">
                        {formatNumberIN(computed.bsLiabTotal)}
                      </span>
                    </div>
                  </div>

                  <div className="p-3 space-y-1.5">
                    <div className="font-semibold text-slate-500 uppercase tracking-wider pb-1 border-b border-slate-100">
                      Assets
                    </div>
                    {computed.grouped['B/S Asset'].map((item) => (
                      <div key={item.id} className="flex justify-between gap-2">
                        <span className="text-slate-700 truncate">{item.particular}</span>
                        <span className="font-mono tabular-nums text-slate-900 shrink-0">
                          {formatNumberIN(item.amount)}
                        </span>
                      </div>
                    ))}
                    <div className="flex justify-between gap-2 pt-2 border-t-2 border-slate-300 font-bold text-slate-900">
                      <span>Total</span>
                      <span className="font-mono tabular-nums">
                        {formatNumberIN(computed.bsAssetTotal)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Tally Footer */}
                <div className="px-4 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs font-semibold">
                  {computed.assignedCount === 0 ? (
                    <span className="text-slate-500">Assign items to see live Balance Sheet tally</span>
                  ) : computed.bsDiff === 0 && computed.assignedCount === problem.items.length ? (
                    <span className="inline-flex items-center gap-1.5 text-emerald-700">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      Balance Sheet Tallied at {formatRs(computed.bsLiabTotal)}!
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-amber-800">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      Mismatch Difference:{' '}
                      <span className="font-mono tabular-nums">{formatRs(computed.bsDiff)}</span>
                    </span>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
