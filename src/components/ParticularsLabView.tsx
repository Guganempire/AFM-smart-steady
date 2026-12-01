import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  RotateCcw,
  Plus,
  Trash2,
  Eye,
  Calculator,
} from 'lucide-react';
import {
  TRIAL_BALANCE_DATASETS,
  CUSTOM_PARTICULARS_BANK,
  ACCOUNT_CLASSIFICATION_ITEMS,
  CASH_BOOK_PROBLEMS,
  SUBSIDIARY_BOOK_PROBLEM,
  JOURNAL_DRILL_ITEMS,
  type SideChoice,
  type TrialBalanceItem,
  type AccountClass,
  type SubsidiaryBookType,
} from '../data/practiceProblems';
import { formatRs, formatNumberIN } from '../utils/formatters';

type LabMode = 'trial-balance' | 'account-type' | 'cash-subsidiary' | 'journal';

const INITIAL_CUSTOM_ITEMS: TrialBalanceItem[] = [
  {
    id: 'cust-1',
    particular: 'Sundry Debtors',
    amount: 45000,
    correctSide: 'Dr',
    nature: 'Debtor / Asset',
    reason: 'Customers who owe money to the business (Asset) -> Debit.',
  },
  {
    id: 'cust-2',
    particular: 'Sundry Creditors',
    amount: 28000,
    correctSide: 'Cr',
    nature: 'Creditor / Liability',
    reason: 'Suppliers to whom business owes money (Liability) -> Credit.',
  },
  {
    id: 'cust-3',
    particular: 'Capital',
    amount: 100000,
    correctSide: 'Cr',
    nature: 'Capital / Drawings',
    reason: "Owner's equity (Liability to business) -> Credit.",
  },
  {
    id: 'cust-4',
    particular: 'Purchases',
    amount: 85000,
    correctSide: 'Dr',
    nature: 'Expense / Loss',
    reason: 'Goods bought for resale -> Debit.',
  },
  {
    id: 'cust-5',
    particular: 'Sales',
    amount: 112000,
    correctSide: 'Cr',
    nature: 'Income / Gain',
    reason: 'Revenue earned from selling goods -> Credit.',
  },
  {
    id: 'cust-6',
    particular: 'Cash in Hand',
    amount: 110000,
    correctSide: 'Dr',
    nature: 'Debtor / Asset',
    reason: 'Liquid Asset -> Debit.',
  },
];

const SUBSIDIARY_BOOKS_LIST: SubsidiaryBookType[] = [
  'Purchase Book',
  'Sales Book',
  'Purchase Returns',
  'Sales Returns',
  'Excluded (Cash Book)',
];

const ACCOUNT_CLASSES: AccountClass[] = ['Personal', 'Real', 'Nominal', 'Valuation'];

export const ParticularsLabView: React.FC = () => {
  const [labMode, setLabMode] = useState<LabMode>('trial-balance');

  // --- MODE 1: TRIAL BALANCE STATE ---
  const [selectedDatasetId, setSelectedDatasetId] = useState<string>(TRIAL_BALANCE_DATASETS[0].id);
  const [customItems, setCustomItems] = useState<TrialBalanceItem[]>(INITIAL_CUSTOM_ITEMS);
  const [customBankIdx, setCustomBankIdx] = useState<number>(3);
  const [customAmountInput, setCustomAmountInput] = useState<string>('15000');
  const [tbSelections, setTbSelections] = useState<Record<string, SideChoice>>({});
  const [tbFinalized, setTbFinalized] = useState<boolean>(false);

  // --- MODE 2: ACCOUNT CLASSIFICATION STATE ---
  const [acSetFilter, setAcSetFilter] = useState<'All' | 'Set 1 (Slides 88–89)' | 'Set 2 (Slides 90–91)'>('All');
  const [acSelections, setAcSelections] = useState<Record<string, AccountClass>>({});
  const [acFinalized, setAcFinalized] = useState<boolean>(false);

  // --- MODE 3: CASH BOOK & SUBSIDIARY BOOKS STATE ---
  const [csSubMode, setCsSubMode] = useState<'cashbook' | 'subsidiary'>('cashbook');
  const [selectedCashBookId, setSelectedCashBookId] = useState<string>(CASH_BOOK_PROBLEMS[0].id);
  const [cbSelections, setCbSelections] = useState<Record<string, 'Dr' | 'Cr'>>({});
  const [cbFinalized, setCbFinalized] = useState<boolean>(false);

  const [sbSelections, setSbSelections] = useState<Record<string, SubsidiaryBookType>>({});
  const [sbFinalized, setSbFinalized] = useState<boolean>(false);

  // --- MODE 4: JOURNAL ENTRY DRILL STATE ---
  const [jdSelections, setJdSelections] = useState<Record<string, { debit?: string; credit?: string }>>({});
  const [jdFinalized, setJdFinalized] = useState<boolean>(false);

  // Derived Mode 1
  const isCustomMode = selectedDatasetId === 'custom-builder';
  const activeDataset = useMemo(
    () => TRIAL_BALANCE_DATASETS.find((d) => d.id === selectedDatasetId) ?? null,
    [selectedDatasetId]
  );
  const activeTbItems: TrialBalanceItem[] = isCustomMode
    ? customItems
    : (activeDataset?.items ?? []);

  const tbTotals = useMemo(() => {
    let debit = 0;
    let credit = 0;
    let assigned = 0;
    let correctCount = 0;
    for (const item of activeTbItems) {
      const choice = tbSelections[item.id];
      if (choice === 'Dr') {
        debit += item.amount;
        assigned += 1;
      } else if (choice === 'Cr') {
        credit += item.amount;
        assigned += 1;
      }
      if (choice === item.correctSide) {
        correctCount += 1;
      }
    }
    const diff = Math.abs(debit - credit);
    const shortSide: SideChoice | null = debit === credit ? null : debit < credit ? 'Dr' : 'Cr';
    return { debit, credit, diff, shortSide, assigned, correctCount };
  }, [activeTbItems, tbSelections]);

  const handleSelectDataset = (id: string) => {
    setSelectedDatasetId(id);
    setTbSelections({});
    setTbFinalized(false);
  };

  const handleAddCustomRow = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = Number(customAmountInput.replace(/,/g, '').trim());
    if (!Number.isFinite(parsed) || parsed <= 0) return;
    const template = CUSTOM_PARTICULARS_BANK[customBankIdx];
    const newRow: TrialBalanceItem = {
      id: `cust-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      particular: template.particular,
      amount: Math.round(parsed),
      correctSide: template.correctSide,
      nature: template.nature,
      reason: template.reason,
    };
    setCustomItems((prev) => [...prev, newRow]);
    setTbFinalized(false);
  };

  const handleRemoveCustomRow = (id: string) => {
    setCustomItems((prev) => prev.filter((item) => item.id !== id));
    setTbSelections((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setTbFinalized(false);
  };

  const handleRevealTbKey = () => {
    const filled: Record<string, SideChoice> = {};
    activeTbItems.forEach((item) => {
      filled[item.id] = item.correctSide;
    });
    setTbSelections(filled);
    setTbFinalized(true);
  };

  // Derived Mode 2
  const filteredAcItems = useMemo(
    () =>
      acSetFilter === 'All'
        ? ACCOUNT_CLASSIFICATION_ITEMS
        : ACCOUNT_CLASSIFICATION_ITEMS.filter((i) => i.setLabel === acSetFilter),
    [acSetFilter]
  );

  const acStats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    const counts: Record<AccountClass, number> = {
      Personal: 0,
      Real: 0,
      Nominal: 0,
      Valuation: 0,
    };
    for (const item of filteredAcItems) {
      const sel = acSelections[item.id];
      if (sel) {
        answered += 1;
        counts[sel] += 1;
        if (sel === item.correctClass) correct += 1;
      }
    }
    return { answered, correct, counts };
  }, [filteredAcItems, acSelections]);

  // Derived Mode 3A: Cash Book
  const activeCashBook = useMemo(
    () => CASH_BOOK_PROBLEMS.find((p) => p.id === selectedCashBookId) ?? CASH_BOOK_PROBLEMS[0],
    [selectedCashBookId]
  );

  const cbStats = useMemo(() => {
    let receipts = 0;
    let payments = 0;
    let answered = 0;
    let correct = 0;
    let expectedReceipts = 0;
    let expectedPayments = 0;

    for (const entry of activeCashBook.entries) {
      if (entry.correctSide === 'Dr') expectedReceipts += entry.amount;
      else expectedPayments += entry.amount;

      const sel = cbSelections[entry.id];
      if (sel === 'Dr') {
        receipts += entry.amount;
        answered += 1;
      } else if (sel === 'Cr') {
        payments += entry.amount;
        answered += 1;
      }
      if (sel === entry.correctSide) correct += 1;
    }

    return {
      receipts,
      payments,
      closingBalance: receipts - payments,
      expectedClosingBalance: expectedReceipts - expectedPayments,
      answered,
      correct,
    };
  }, [activeCashBook, cbSelections]);

  // Derived Mode 3B: Subsidiary Books
  const sbStats = useMemo(() => {
    const totals: Record<SubsidiaryBookType, number> = {
      'Purchase Book': 0,
      'Sales Book': 0,
      'Purchase Returns': 0,
      'Sales Returns': 0,
      'Excluded (Cash Book)': 0,
    };
    const expected: Record<SubsidiaryBookType, number> = {
      'Purchase Book': 0,
      'Sales Book': 0,
      'Purchase Returns': 0,
      'Sales Returns': 0,
      'Excluded (Cash Book)': 0,
    };
    let answered = 0;
    let correct = 0;

    for (const tx of SUBSIDIARY_BOOK_PROBLEM) {
      expected[tx.correctBook] += tx.netAmount;
      const sel = sbSelections[tx.id];
      if (sel) {
        answered += 1;
        totals[sel] += tx.netAmount;
        if (sel === tx.correctBook) correct += 1;
      }
    }
    return { totals, expected, answered, correct };
  }, [sbSelections]);

  // Derived Mode 4: Journal Entry Drill
  const jdStats = useMemo(() => {
    let completed = 0;
    let fullyCorrect = 0;
    let totalAmount = 0;
    for (const item of JOURNAL_DRILL_ITEMS) {
      totalAmount += item.amount;
      const sel = jdSelections[item.id];
      if (sel?.debit && sel?.credit) {
        completed += 1;
        if (sel.debit === item.correctDebit && sel.credit === item.correctCredit) {
          fullyCorrect += 1;
        }
      }
    }
    return { completed, fullyCorrect, totalAmount };
  }, [jdSelections]);

  return (
    <div className="space-y-8">
      {/* Header & Mode Switcher */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-1.5">
              Interactive Accounting Practice · Auto-Total &amp; Verification
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Debtors / Creditors &amp; Particulars Lab
            </h1>
            <p className="text-sm text-slate-600 mt-1.5 max-w-2xl">
              Choose whether each accounting particular is Debit (Debtors, Assets, Expenses) or Credit (Creditors, Liabilities, Capital, Income), watch totals compute live, and finalize to verify Correct or Wrong.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-5">
          {(
            [
              {
                key: 'trial-balance',
                title: '1. Trial Balance Dr / Cr',
                sub: '4 PDF problems + Custom Builder',
              },
              {
                key: 'account-type',
                title: '2. Account Classification',
                sub: 'Personal · Real · Nominal · Valuation',
              },
              {
                key: 'cash-subsidiary',
                title: '3. Cash & Subsidiary Books',
                sub: 'Receipts/Payments + Day Books',
              },
              {
                key: 'journal',
                title: '4. Journal Entry Drill',
                sub: 'Golden Rules Debit & Credit',
              },
            ] as { key: LabMode; title: string; sub: string }[]
          ).map((tab) => {
            const active = labMode === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setLabMode(tab.key)}
                className={`text-left px-4 py-3 rounded-lg border transition-colors cursor-pointer ${
                  active
                    ? 'bg-blue-700 border-blue-700 text-white'
                    : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100'
                }`}
              >
                <div className="text-sm font-semibold">{tab.title}</div>
                <div className={`text-xs mt-0.5 ${active ? 'text-blue-100' : 'text-slate-500'}`}>
                  {tab.sub}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* =================================================================== */}
      {/* MODE 1: TRIAL BALANCE DR / CR + CUSTOM PRACTICE                     */}
      {/* =================================================================== */}
      {labMode === 'trial-balance' && (
        <section className="space-y-6">
          {/* Dataset Selector */}
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
              Select Practice Problem
            </div>
            <div className="flex flex-wrap gap-2">
              {TRIAL_BALANCE_DATASETS.map((ds) => {
                const active = selectedDatasetId === ds.id;
                return (
                  <button
                    key={ds.id}
                    type="button"
                    onClick={() => handleSelectDataset(ds.id)}
                    className={`px-3.5 py-2 rounded-lg text-sm font-medium border transition-colors cursor-pointer ${
                      active
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {ds.title}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => handleSelectDataset('custom-builder')}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium border transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                  isCustomMode
                    ? 'bg-blue-700 text-white border-blue-700'
                    : 'bg-blue-50/70 text-blue-800 border-blue-200 hover:bg-blue-100'
                }`}
              >
                <Plus className="w-4 h-4" />
                Custom Practice Sheet
              </button>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  {isCustomMode ? 'Custom Trial Balance Builder (Check Any Particular)' : activeDataset?.title}
                </h2>
                <p className="text-sm text-slate-600 mt-0.5">
                  {isCustomMode
                    ? 'Add any accounting particular (Sundry Debtors, Sundry Creditors, Bank Overdraft, etc.) with your own amount, choose Dr or Cr, and test yourself.'
                    : activeDataset?.subtitle}
                </p>
              </div>
              {!isCustomMode && activeDataset && (
                <div className="text-xs font-medium text-slate-500 whitespace-nowrap shrink-0">
                  Source: {activeDataset.slideRef} · {activeDataset.items.length} Particulars
                </div>
              )}
            </div>

            {/* Custom Builder Add Row Form */}
            {isCustomMode && (
              <form
                onSubmit={handleAddCustomRow}
                className="mt-4 p-4 bg-slate-50 border border-slate-200 rounded-lg grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
              >
                <div className="sm:col-span-6">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Choose Accounting Particular
                  </label>
                  <select
                    value={customBankIdx}
                    onChange={(e) => setCustomBankIdx(Number(e.target.value))}
                    className="w-full h-10 px-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-blue-600"
                  >
                    {CUSTOM_PARTICULARS_BANK.map((item, idx) => (
                      <option key={item.particular} value={idx}>
                        {item.particular}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-3">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Amount (₹)
                  </label>
                  <input
                    type="number"
                    min={1}
                    step={1}
                    value={customAmountInput}
                    onChange={(e) => setCustomAmountInput(e.target.value)}
                    placeholder="e.g. 15000"
                    className="w-full h-10 px-3 rounded-lg border border-slate-300 bg-white text-sm font-mono tabular-nums text-slate-900 focus:outline-none focus:border-blue-600"
                  />
                </div>
                <div className="sm:col-span-3">
                  <button
                    type="submit"
                    className="w-full h-10 px-4 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    Add to Sheet
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Live Totals Summary Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Debit Total (Dr · Debtors / Assets / Exp)
              </div>
              <div className="font-mono tabular-nums text-2xl font-bold text-slate-900 mt-1">
                {formatRs(tbTotals.debit)}
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Credit Total (Cr · Creditors / Liab / Inc)
              </div>
              <div className="font-mono tabular-nums text-2xl font-bold text-slate-900 mt-1">
                {formatRs(tbTotals.credit)}
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Trial Balance Tally Status
              </div>
              <div className="mt-1.5 flex items-center gap-2">
                {tbTotals.assigned === 0 ? (
                  <span className="text-sm text-slate-500">
                    Choose Dr or Cr below to compute totals
                  </span>
                ) : tbTotals.diff === 0 && tbTotals.assigned === activeTbItems.length ? (
                  <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold text-base">
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    Tallied! ({formatRs(tbTotals.debit)})
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-amber-700 font-semibold text-sm">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    Diff: <span className="font-mono tabular-nums">{formatRs(tbTotals.diff)}</span>{' '}
                    ({tbTotals.shortSide} short · {tbTotals.assigned}/{activeTbItems.length} set)
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Finalized Result Banner */}
          {tbFinalized && (
            <div
              className={`rounded-xl border p-5 ${
                tbTotals.correctCount === activeTbItems.length
                  ? 'bg-emerald-50/70 border-emerald-200'
                  : 'bg-rose-50/70 border-rose-200'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  {tbTotals.correctCount === activeTbItems.length ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-6 h-6 text-rose-700 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <h3
                      className={`font-display text-base font-bold ${
                        tbTotals.correctCount === activeTbItems.length
                          ? 'text-emerald-900'
                          : 'text-rose-900'
                      }`}
                    >
                      {tbTotals.correctCount === activeTbItems.length
                        ? `All ${activeTbItems.length} Particulars Correct!`
                        : `${tbTotals.correctCount} of ${activeTbItems.length} Correct · ${
                            activeTbItems.length - tbTotals.correctCount
                          } Wrong or Unanswered`}
                    </h3>
                    <p className="text-sm text-slate-700 mt-0.5">
                      {activeDataset?.hasSuspense && tbTotals.correctCount === activeTbItems.length
                        ? activeDataset.suspenseNote
                        : tbTotals.correctCount === activeTbItems.length && tbTotals.diff === 0
                        ? `Both Debit and Credit columns tally cleanly at ${formatRs(tbTotals.debit)}.`
                        : 'Review every row marked Wrong below to see the exact Debtors/Creditors & Golden Rule explanation.'}
                    </p>
                  </div>
                </div>
                <div className="font-mono tabular-nums text-lg font-bold text-slate-900 shrink-0">
                  Score: {tbTotals.correctCount} / {activeTbItems.length}
                </div>
              </div>
            </div>
          )}

          {/* Trial Balance Ledger Sheet */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-600">
                    <th className="py-3 px-4 w-12">Sl.</th>
                    <th className="py-3 px-4">Heads of Accounts (Particulars)</th>
                    <th className="py-3 px-4 w-64">Choose Side (Debtor / Creditor)</th>
                    <th className="py-3 px-4 text-right w-36">Debit (₹)</th>
                    <th className="py-3 px-4 text-right w-36">Credit (₹)</th>
                    {tbFinalized && <th className="py-3 px-4 w-48">Verification</th>}
                    {isCustomMode && <th className="py-3 px-3 w-12"></th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {activeTbItems.map((item, idx) => {
                    const selected = tbSelections[item.id];
                    const isCorrect = tbFinalized && selected === item.correctSide;
                    const isWrong = tbFinalized && selected !== item.correctSide;

                    return (
                      <tr
                        key={item.id}
                        className={
                          isWrong
                            ? 'bg-rose-50/40'
                            : isCorrect
                            ? 'bg-emerald-50/30'
                            : 'hover:bg-slate-50/70'
                        }
                      >
                        <td className="py-3.5 px-4 font-mono tabular-nums text-slate-400">
                          {idx + 1}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="font-medium text-slate-900">{item.particular}</div>
                          <div className="text-xs text-slate-500 mt-0.5">
                            Amount:{' '}
                            <span className="font-mono tabular-nums font-medium text-slate-700">
                              {formatRs(item.amount)}
                            </span>
                            {item.givenWrongSide && (
                              <span className="ml-2 text-amber-700">
                                · Originally placed in {item.givenWrongSide}
                              </span>
                            )}
                          </div>
                          {tbFinalized && (
                            <div className="text-xs text-slate-600 mt-1">
                              <span className="font-semibold text-slate-800">{item.nature}</span> —{' '}
                              {item.reason}
                            </div>
                          )}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
                            <button
                              type="button"
                              onClick={() => {
                                setTbSelections((prev) => ({ ...prev, [item.id]: 'Dr' }));
                                if (tbFinalized) setTbFinalized(false);
                              }}
                              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                                selected === 'Dr'
                                  ? 'bg-blue-700 text-white'
                                  : 'text-slate-700 hover:bg-slate-200/70'
                              }`}
                            >
                              Debit (Dr)
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setTbSelections((prev) => ({ ...prev, [item.id]: 'Cr' }));
                                if (tbFinalized) setTbFinalized(false);
                              }}
                              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                                selected === 'Cr'
                                  ? 'bg-slate-900 text-white'
                                  : 'text-slate-700 hover:bg-slate-200/70'
                              }`}
                            >
                              Credit (Cr)
                            </button>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono tabular-nums font-medium text-slate-900">
                          {selected === 'Dr' ? formatNumberIN(item.amount) : '—'}
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono tabular-nums font-medium text-slate-900">
                          {selected === 'Cr' ? formatNumberIN(item.amount) : '—'}
                        </td>
                        {tbFinalized && (
                          <td className="py-3.5 px-4">
                            {isCorrect ? (
                              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                                <CheckCircle2 className="w-4 h-4 shrink-0" />
                                Correct ({item.correctSide})
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700">
                                <XCircle className="w-4 h-4 shrink-0" />
                                Wrong · Should be {item.correctSide}
                              </span>
                            )}
                          </td>
                        )}
                        {isCustomMode && (
                          <td className="py-3.5 px-3 text-right">
                            <button
                              type="button"
                              onClick={() => handleRemoveCustomRow(item.id)}
                              aria-label={`Remove ${item.particular}`}
                              className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        )}
                      </tr>
                    );
                  })}

                  {/* Suspense Account Auto Row when applicable */}
                  {activeDataset?.hasSuspense && tbFinalized && tbTotals.diff > 0 && (
                    <tr className="bg-amber-50/70 font-medium">
                      <td className="py-3 px-4 font-mono tabular-nums text-amber-700">*</td>
                      <td className="py-3 px-4 text-amber-900" colSpan={2}>
                        Suspense Account (Balancing Figure inserted on shorter {tbTotals.shortSide} side)
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-amber-900">
                        {tbTotals.shortSide === 'Dr' ? formatNumberIN(tbTotals.diff) : '—'}
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-amber-900">
                        {tbTotals.shortSide === 'Cr' ? formatNumberIN(tbTotals.diff) : '—'}
                      </td>
                      <td className="py-3 px-4 text-xs font-semibold text-amber-800">
                        <span className="inline-flex items-center gap-1">
                          <AlertTriangle className="w-4 h-4 shrink-0" />
                          Suspense Balancing
                        </span>
                      </td>
                    </tr>
                  )}
                </tbody>
                <tfoot>
                  <tr className="bg-slate-100 border-t-2 border-slate-300 font-bold text-slate-900">
                    <td className="py-4 px-4" colSpan={3}>
                      Grand Total ({tbTotals.assigned} of {activeTbItems.length} particulars assigned)
                    </td>
                    <td className="py-4 px-4 text-right font-mono tabular-nums text-base border-b-4 border-double border-slate-800">
                      {formatRs(
                        activeDataset?.hasSuspense &&
                          tbFinalized &&
                          tbTotals.shortSide === 'Dr'
                          ? tbTotals.debit + tbTotals.diff
                          : tbTotals.debit
                      )}
                    </td>
                    <td className="py-4 px-4 text-right font-mono tabular-nums text-base border-b-4 border-double border-slate-800">
                      {formatRs(
                        activeDataset?.hasSuspense &&
                          tbFinalized &&
                          tbTotals.shortSide === 'Cr'
                          ? tbTotals.credit + tbTotals.diff
                          : tbTotals.credit
                      )}
                    </td>
                    {tbFinalized && <td className="py-4 px-4"></td>}
                    {isCustomMode && <td className="py-4 px-3"></td>}
                  </tr>
                </tfoot>
              </table>
            </div>

            {/* Action Bar */}
            <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-slate-600">
                Tip: <strong>Debtors / Assets / Expenses / Drawings</strong> = Debit (Dr) ·{' '}
                <strong>Creditors / Liabilities / Capital / Income</strong> = Credit (Cr).
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setTbSelections({});
                    setTbFinalized(false);
                  }}
                  className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset
                </button>
                <button
                  type="button"
                  onClick={handleRevealTbKey}
                  className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  Show Official Key
                </button>
                <button
                  type="button"
                  onClick={() => setTbFinalized(true)}
                  className="px-5 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Calculator className="w-4 h-4" />
                  Finalize &amp; Check Answer
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =================================================================== */}
      {/* MODE 2: ACCOUNT TYPE CLASSIFIER (PERSONAL/REAL/NOMINAL/VALUATION)   */}
      {/* =================================================================== */}
      {labMode === 'account-type' && (
        <section className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Account Classification Practice (Slides 88–91)
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">
                Classify each account into Personal, Real, Nominal, or Valuation Account, then finalize to check Correct or Wrong.
              </p>
            </div>
            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 self-start">
              {(['All', 'Set 1 (Slides 88–89)', 'Set 2 (Slides 90–91)'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => {
                    setAcSetFilter(f);
                    setAcFinalized(false);
                  }}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                    acSetFilter === f
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-700 hover:bg-slate-200/70'
                  }`}
                >
                  {f === 'All' ? 'All (24)' : f.split(' ')[0] + ' ' + f.split(' ')[1]}
                </button>
              ))}
            </div>
          </div>

          {/* Live Count Summary */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {ACCOUNT_CLASSES.map((cls) => (
              <div key={cls} className="bg-white border border-slate-200 rounded-xl p-3.5">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {cls}
                </div>
                <div className="font-mono tabular-nums text-xl font-bold text-slate-900 mt-1">
                  {acStats.counts[cls]}
                </div>
              </div>
            ))}
            <div className="bg-white border border-slate-200 rounded-xl p-3.5 col-span-2 sm:col-span-1">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Answered
              </div>
              <div className="font-mono tabular-nums text-xl font-bold text-blue-700 mt-1">
                {acStats.answered} / {filteredAcItems.length}
              </div>
            </div>
          </div>

          {acFinalized && (
            <div
              className={`rounded-xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                acStats.correct === filteredAcItems.length
                  ? 'bg-emerald-50/70 border-emerald-200'
                  : 'bg-rose-50/70 border-rose-200'
              }`}
            >
              <div className="flex items-center gap-3">
                {acStats.correct === filteredAcItems.length ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" />
                ) : (
                  <XCircle className="w-6 h-6 text-rose-700 shrink-0" />
                )}
                <div>
                  <div className="font-display font-bold text-slate-900">
                    {acStats.correct === filteredAcItems.length
                      ? 'Perfect Classification Score!'
                      : `${acStats.correct} Correct · ${
                          filteredAcItems.length - acStats.correct
                        } Wrong or Unanswered`}
                  </div>
                  <div className="text-sm text-slate-600">
                    Remember: Provisions (Depreciation / Doubtful Debts) are Valuation Accounts (Cr).
                  </div>
                </div>
              </div>
              <div className="font-mono tabular-nums text-lg font-bold text-slate-900">
                {acStats.correct} / {filteredAcItems.length}
              </div>
            </div>
          )}

          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-600">
                    <th className="py-3 px-4 w-12">Sl.</th>
                    <th className="py-3 px-4">Account Name</th>
                    <th className="py-3 px-4">Select Account Category</th>
                    {acFinalized && <th className="py-3 px-4 w-56">Result</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {filteredAcItems.map((item, idx) => {
                    const sel = acSelections[item.id];
                    const isCorrect = acFinalized && sel === item.correctClass;
                    const isWrong = acFinalized && sel !== item.correctClass;

                    return (
                      <tr
                        key={item.id}
                        className={
                          isWrong ? 'bg-rose-50/40' : isCorrect ? 'bg-emerald-50/30' : ''
                        }
                      >
                        <td className="py-3.5 px-4 font-mono tabular-nums text-slate-400">
                          {idx + 1}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="font-medium text-slate-900">{item.name}</div>
                          {acFinalized && (
                            <div className="text-xs text-slate-600 mt-1">
                              Normal Balance: <strong>{item.normalBalance}</strong> ·{' '}
                              {item.explanation}
                            </div>
                          )}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="flex flex-wrap gap-1.5">
                            {ACCOUNT_CLASSES.map((cls) => (
                              <button
                                key={cls}
                                type="button"
                                onClick={() => {
                                  setAcSelections((prev) => ({ ...prev, [item.id]: cls }));
                                  if (acFinalized) setAcFinalized(false);
                                }}
                                className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                                  sel === cls
                                    ? 'bg-blue-700 border-blue-700 text-white'
                                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                                }`}
                              >
                                {cls}
                              </button>
                            ))}
                          </div>
                        </td>
                        {acFinalized && (
                          <td className="py-3.5 px-4">
                            {isCorrect ? (
                              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                                <CheckCircle2 className="w-4 h-4 shrink-0" />
                                Correct ({item.correctClass})
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700">
                                <XCircle className="w-4 h-4 shrink-0" />
                                Wrong · Should be {item.correctClass}
                              </span>
                            )}
                          </td>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-wrap justify-end gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setAcSelections({});
                  setAcFinalized(false);
                }}
                className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </button>
              <button
                type="button"
                onClick={() => {
                  const filled: Record<string, AccountClass> = {};
                  filteredAcItems.forEach((i) => {
                    filled[i.id] = i.correctClass;
                  });
                  setAcSelections(filled);
                  setAcFinalized(true);
                }}
                className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                Show Official Key
              </button>
              <button
                type="button"
                onClick={() => setAcFinalized(true)}
                className="px-5 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold cursor-pointer"
              >
                Finalize &amp; Check Answer
              </button>
            </div>
          </div>
        </section>
      )}

      {/* =================================================================== */}
      {/* MODE 3: CASH BOOK & SUBSIDIARY BOOKS CALCULATOR                     */}
      {/* =================================================================== */}
      {labMode === 'cash-subsidiary' && (
        <section className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1">
              <button
                type="button"
                onClick={() => setCsSubMode('cashbook')}
                className={`px-4 py-2 rounded-md text-sm font-semibold cursor-pointer ${
                  csSubMode === 'cashbook'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-700 hover:bg-slate-200/60'
                }`}
              >
                Simple Cash Book (Receipts vs Payments)
              </button>
              <button
                type="button"
                onClick={() => setCsSubMode('subsidiary')}
                className={`px-4 py-2 rounded-md text-sm font-semibold cursor-pointer ${
                  csSubMode === 'subsidiary'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-700 hover:bg-slate-200/60'
                }`}
              >
                Subsidiary Books Sorter (Slides 145–153)
              </button>
            </div>

            {csSubMode === 'cashbook' && (
              <div className="flex flex-wrap gap-2">
                {CASH_BOOK_PROBLEMS.map((cb) => (
                  <button
                    key={cb.id}
                    type="button"
                    onClick={() => {
                      setSelectedCashBookId(cb.id);
                      setCbSelections({});
                      setCbFinalized(false);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                      selectedCashBookId === cb.id
                        ? 'bg-blue-700 border-blue-700 text-white'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {cb.title.split('—')[1]?.trim() ?? cb.title} ({cb.slideRef})
                  </button>
                ))}
              </div>
            )}
          </div>

          {csSubMode === 'cashbook' ? (
            <div className="space-y-6">
              {/* Cash Book Live Totals */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Total Receipts (Dr Side)
                  </div>
                  <div className="font-mono tabular-nums text-2xl font-bold text-slate-900 mt-1">
                    {formatRs(cbStats.receipts)}
                  </div>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Total Payments (Cr Side)
                  </div>
                  <div className="font-mono tabular-nums text-2xl font-bold text-slate-900 mt-1">
                    {formatRs(cbStats.payments)}
                  </div>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Closing Cash Balance (By Balance c/d)
                  </div>
                  <div className="font-mono tabular-nums text-2xl font-bold text-blue-700 mt-1">
                    {formatRs(cbStats.closingBalance)}
                  </div>
                </div>
              </div>

              {cbFinalized && (
                <div
                  className={`rounded-xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    cbStats.correct === activeCashBook.entries.length
                      ? 'bg-emerald-50/70 border-emerald-200'
                      : 'bg-rose-50/70 border-rose-200'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {cbStats.correct === activeCashBook.entries.length ? (
                      <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-6 h-6 text-rose-700 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <div className="font-display font-bold text-slate-900">
                        {cbStats.correct === activeCashBook.entries.length
                          ? `Correct! Closing Balance By Balance c/d = ${formatRs(
                              cbStats.expectedClosingBalance
                            )}`
                          : `${cbStats.correct} of ${activeCashBook.entries.length} Entries Correct · Official Closing Balance = ${formatRs(
                              cbStats.expectedClosingBalance
                            )}`}
                      </div>
                      <p className="text-sm text-slate-600 mt-0.5">
                        Cash Book follows Real Account rule: Debit what comes in (Receipts), Credit what goes out (Payments).
                      </p>
                    </div>
                  </div>
                  <div className="font-mono tabular-nums text-lg font-bold text-slate-900 shrink-0">
                    {cbStats.correct} / {activeCashBook.entries.length}
                  </div>
                </div>
              )}

              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-600">
                        <th className="py-3 px-4 w-24">Date</th>
                        <th className="py-3 px-4">Transaction</th>
                        <th className="py-3 px-4 w-64">Choose Side</th>
                        <th className="py-3 px-4 text-right w-32">Receipts (Dr)</th>
                        <th className="py-3 px-4 text-right w-32">Payments (Cr)</th>
                        {cbFinalized && <th className="py-3 px-4 w-48">Verification</th>}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-sm">
                      {activeCashBook.entries.map((entry) => {
                        const sel = cbSelections[entry.id];
                        const isCorrect = cbFinalized && sel === entry.correctSide;
                        const isWrong = cbFinalized && sel !== entry.correctSide;
                        return (
                          <tr
                            key={entry.id}
                            className={
                              isWrong ? 'bg-rose-50/40' : isCorrect ? 'bg-emerald-50/30' : ''
                            }
                          >
                            <td className="py-3.5 px-4 font-mono text-xs text-slate-500">
                              {entry.date}
                            </td>
                            <td className="py-3.5 px-4">
                              <div className="font-medium text-slate-900">{entry.description}</div>
                              <div className="text-xs text-slate-500 mt-0.5">
                                Amount:{' '}
                                <span className="font-mono tabular-nums font-medium text-slate-700">
                                  {formatRs(entry.amount)}
                                </span>
                                {cbFinalized && (
                                  <span className="ml-2 text-slate-600">
                                    · Entry:{' '}
                                    <strong>
                                      {entry.correctSide === 'Dr' ? 'To ' : 'By '}
                                      {entry.ledgerName}
                                    </strong>{' '}
                                    ({entry.reason})
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="py-3.5 px-4">
                              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setCbSelections((prev) => ({ ...prev, [entry.id]: 'Dr' }));
                                    if (cbFinalized) setCbFinalized(false);
                                  }}
                                  className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                                    sel === 'Dr'
                                      ? 'bg-blue-700 text-white'
                                      : 'text-slate-700 hover:bg-slate-200/70'
                                  }`}
                                >
                                  Receipt (Dr)
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setCbSelections((prev) => ({ ...prev, [entry.id]: 'Cr' }));
                                    if (cbFinalized) setCbFinalized(false);
                                  }}
                                  className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                                    sel === 'Cr'
                                      ? 'bg-slate-900 text-white'
                                      : 'text-slate-700 hover:bg-slate-200/70'
                                  }`}
                                >
                                  Payment (Cr)
                                </button>
                              </div>
                            </td>
                            <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-900">
                              {sel === 'Dr' ? formatNumberIN(entry.amount) : '—'}
                            </td>
                            <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-900">
                              {sel === 'Cr' ? formatNumberIN(entry.amount) : '—'}
                            </td>
                            {cbFinalized && (
                              <td className="py-3.5 px-4">
                                {isCorrect ? (
                                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                                    Correct
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700">
                                    <XCircle className="w-4 h-4 shrink-0" />
                                    Wrong · {entry.correctSide === 'Dr' ? 'Receipt (Dr)' : 'Payment (Cr)'}
                                  </span>
                                )}
                              </td>
                            )}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-wrap justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setCbSelections({});
                      setCbFinalized(false);
                    }}
                    className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const filled: Record<string, 'Dr' | 'Cr'> = {};
                      activeCashBook.entries.forEach((e) => {
                        filled[e.id] = e.correctSide;
                      });
                      setCbSelections(filled);
                      setCbFinalized(true);
                    }}
                    className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    Show Official Key
                  </button>
                  <button
                    type="button"
                    onClick={() => setCbFinalized(true)}
                    className="px-5 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold cursor-pointer"
                  >
                    Finalize &amp; Check Answer
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Subsidiary Books Running Totals */}
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
                {SUBSIDIARY_BOOKS_LIST.map((book) => (
                  <div key={book} className="bg-white border border-slate-200 rounded-xl p-3.5">
                    <div className="text-xs font-semibold text-slate-500">{book}</div>
                    <div className="font-mono tabular-nums text-lg font-bold text-slate-900 mt-1">
                      {formatRs(sbStats.totals[book])}
                    </div>
                    {sbFinalized && (
                      <div className="text-xs mt-1 font-mono tabular-nums text-slate-500">
                        Key: {formatRs(sbStats.expected[book])}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {sbFinalized && (
                <div
                  className={`rounded-xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    sbStats.correct === SUBSIDIARY_BOOK_PROBLEM.length
                      ? 'bg-emerald-50/70 border-emerald-200'
                      : 'bg-rose-50/70 border-rose-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {sbStats.correct === SUBSIDIARY_BOOK_PROBLEM.length ? (
                      <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" />
                    ) : (
                      <XCircle className="w-6 h-6 text-rose-700 shrink-0" />
                    )}
                    <div>
                      <div className="font-display font-bold text-slate-900">
                        {sbStats.correct === SUBSIDIARY_BOOK_PROBLEM.length
                          ? 'All 9 Transactions Routed to the Right Day Book!'
                          : `${sbStats.correct} of ${SUBSIDIARY_BOOK_PROBLEM.length} Correct · Watch the Jan 26 Cash Purchase Trap!`}
                      </div>
                      <div className="text-sm text-slate-600">
                        Remember: Only credit purchases/sales of goods go into Purchase/Sales Books. Cash deals go to Cash Book.
                      </div>
                    </div>
                  </div>
                  <div className="font-mono tabular-nums text-lg font-bold text-slate-900">
                    {sbStats.correct} / {SUBSIDIARY_BOOK_PROBLEM.length}
                  </div>
                </div>
              )}

              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-600">
                        <th className="py-3 px-4 w-20">Date</th>
                        <th className="py-3 px-4">Transaction &amp; Net Amount</th>
                        <th className="py-3 px-4">Route to Subsidiary Book</th>
                        {sbFinalized && <th className="py-3 px-4 w-52">Verification</th>}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-sm">
                      {SUBSIDIARY_BOOK_PROBLEM.map((tx) => {
                        const sel = sbSelections[tx.id];
                        const isCorrect = sbFinalized && sel === tx.correctBook;
                        const isWrong = sbFinalized && sel !== tx.correctBook;
                        return (
                          <tr
                            key={tx.id}
                            className={
                              isWrong ? 'bg-rose-50/40' : isCorrect ? 'bg-emerald-50/30' : ''
                            }
                          >
                            <td className="py-3.5 px-4 font-mono text-xs text-slate-500">
                              {tx.date}
                            </td>
                            <td className="py-3.5 px-4">
                              <div className="font-medium text-slate-900">{tx.description}</div>
                              <div className="text-xs text-slate-500 mt-0.5">
                                Net Book Value:{' '}
                                <span className="font-mono tabular-nums font-semibold text-slate-800">
                                  {formatRs(tx.netAmount)}
                                </span>
                              </div>
                              {sbFinalized && (
                                <div className="text-xs text-slate-600 mt-1">{tx.reason}</div>
                              )}
                            </td>
                            <td className="py-3.5 px-4">
                              <div className="flex flex-wrap gap-1.5">
                                {SUBSIDIARY_BOOKS_LIST.map((book) => (
                                  <button
                                    key={book}
                                    type="button"
                                    onClick={() => {
                                      setSbSelections((prev) => ({ ...prev, [tx.id]: book }));
                                      if (sbFinalized) setSbFinalized(false);
                                    }}
                                    className={`px-2.5 py-1.5 rounded-md text-xs font-semibold border cursor-pointer ${
                                      sel === book
                                        ? 'bg-blue-700 border-blue-700 text-white'
                                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                                    }`}
                                  >
                                    {book}
                                  </button>
                                ))}
                              </div>
                            </td>
                            {sbFinalized && (
                              <td className="py-3.5 px-4">
                                {isCorrect ? (
                                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                                    Correct
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700">
                                    <XCircle className="w-4 h-4 shrink-0" />
                                    Wrong · {tx.correctBook}
                                  </span>
                                )}
                              </td>
                            )}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-wrap justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setSbSelections({});
                      setSbFinalized(false);
                    }}
                    className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const filled: Record<string, SubsidiaryBookType> = {};
                      SUBSIDIARY_BOOK_PROBLEM.forEach((tx) => {
                        filled[tx.id] = tx.correctBook;
                      });
                      setSbSelections(filled);
                      setSbFinalized(true);
                    }}
                    className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    Show Official Key
                  </button>
                  <button
                    type="button"
                    onClick={() => setSbFinalized(true)}
                    className="px-5 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold cursor-pointer"
                  >
                    Finalize &amp; Check Answer
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* =================================================================== */}
      {/* MODE 4: JOURNAL ENTRY INTERACTIVE DRILL (SLIDES 100-118)            */}
      {/* =================================================================== */}
      {labMode === 'journal' && (
        <section className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Journalizing Exam-Trap Transactions (Slides 100–118)
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">
                Pick both the Debit Account and Credit Account for each business transaction. Includes classic Sem 1 exam traps (Furniture on Credit, Income Tax by Cheque, Plant Installation).
              </p>
            </div>
            <div className="text-right shrink-0">
              <div className="text-xs uppercase tracking-wider font-semibold text-slate-500">
                Journal Total (Dr = Cr)
              </div>
              <div className="font-mono tabular-nums text-xl font-bold text-slate-900">
                {formatRs(jdStats.totalAmount)}
              </div>
            </div>
          </div>

          {jdFinalized && (
            <div
              className={`rounded-xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                jdStats.fullyCorrect === JOURNAL_DRILL_ITEMS.length
                  ? 'bg-emerald-50/70 border-emerald-200'
                  : 'bg-rose-50/70 border-rose-200'
              }`}
            >
              <div className="flex items-center gap-3">
                {jdStats.fullyCorrect === JOURNAL_DRILL_ITEMS.length ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" />
                ) : (
                  <XCircle className="w-6 h-6 text-rose-700 shrink-0" />
                )}
                <div>
                  <div className="font-display font-bold text-slate-900">
                    {jdStats.fullyCorrect === JOURNAL_DRILL_ITEMS.length
                      ? 'All 8 Journal Entries Passed Correctly!'
                      : `${jdStats.fullyCorrect} of ${JOURNAL_DRILL_ITEMS.length} Entries Fully Correct`}
                  </div>
                  <div className="text-sm text-slate-600">
                    Check the Golden Rule reasoning and narration below each entry.
                  </div>
                </div>
              </div>
              <div className="font-mono tabular-nums text-lg font-bold text-slate-900">
                {jdStats.fullyCorrect} / {JOURNAL_DRILL_ITEMS.length}
              </div>
            </div>
          )}

          <div className="space-y-4">
            {JOURNAL_DRILL_ITEMS.map((item, idx) => {
              const sel = jdSelections[item.id] ?? {};
              const isCorrect =
                jdFinalized &&
                sel.debit === item.correctDebit &&
                sel.credit === item.correctCredit;
              const isWrong = jdFinalized && !isCorrect;

              return (
                <div
                  key={item.id}
                  className={`bg-white border rounded-xl p-5 ${
                    isWrong
                      ? 'border-rose-300 bg-rose-50/20'
                      : isCorrect
                      ? 'border-emerald-300 bg-emerald-50/20'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                    <div className="text-sm font-semibold text-slate-900">
                      <span className="font-mono text-slate-400 mr-2">#{idx + 1}</span>
                      <span className="text-blue-700 mr-2">{item.date}</span>
                      {item.transaction}
                    </div>
                    <div className="font-mono tabular-nums text-sm font-bold text-slate-900 shrink-0">
                      {formatRs(item.amount)}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                        Debit Account (Dr)
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {item.debitOptions.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              setJdSelections((prev) => ({
                                ...prev,
                                [item.id]: { ...prev[item.id], debit: opt },
                              }));
                              if (jdFinalized) setJdFinalized(false);
                            }}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                              sel.debit === opt
                                ? 'bg-blue-700 border-blue-700 text-white'
                                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            {opt} Dr
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                        Credit Account (To ...)
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {item.creditOptions.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              setJdSelections((prev) => ({
                                ...prev,
                                [item.id]: { ...prev[item.id], credit: opt },
                              }));
                              if (jdFinalized) setJdFinalized(false);
                            }}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                              sel.credit === opt
                                ? 'bg-slate-900 border-slate-900 text-white'
                                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            To {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {jdFinalized && (
                    <div className="mt-4 pt-3 border-t border-slate-200 flex flex-col sm:flex-row sm:items-start justify-between gap-3 text-xs">
                      <div className="space-y-1">
                        <div className="font-mono text-slate-900">
                          <strong>{item.correctDebit}</strong> Dr ……{' '}
                          {formatNumberIN(item.amount)}
                          <br />
                          <span className="pl-6">
                            To <strong>{item.correctCredit}</strong> ……{' '}
                            {formatNumberIN(item.amount)}
                          </span>
                        </div>
                        <div className="italic text-slate-500">{item.narration}</div>
                        <div className="text-slate-700 pt-0.5">{item.ruleExplanation}</div>
                      </div>
                      <div className="shrink-0">
                        {isCorrect ? (
                          <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                            <CheckCircle2 className="w-4 h-4" />
                            Correct
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 font-semibold text-rose-700">
                            <XCircle className="w-4 h-4" />
                            Wrong
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-slate-600">
              Completed: <strong className="font-mono">{jdStats.completed}</strong> /{' '}
              {JOURNAL_DRILL_ITEMS.length} entries
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setJdSelections({});
                  setJdFinalized(false);
                }}
                className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </button>
              <button
                type="button"
                onClick={() => {
                  const filled: Record<string, { debit: string; credit: string }> = {};
                  JOURNAL_DRILL_ITEMS.forEach((item) => {
                    filled[item.id] = {
                      debit: item.correctDebit,
                      credit: item.correctCredit,
                    };
                  });
                  setJdSelections(filled);
                  setJdFinalized(true);
                }}
                className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                Show Official Key
              </button>
              <button
                type="button"
                onClick={() => setJdFinalized(true)}
                className="px-5 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold cursor-pointer"
              >
                Finalize &amp; Check Answer
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
