import React, { useState } from 'react';
import { Search, Eye, EyeOff, ArrowRight } from 'lucide-react';
import {
  MASTER_TRIAL_BALANCE_REFERENCE,
  GOLDEN_RULES_SUMMARY,
  EIGHT_SUBSIDIARY_BOOKS,
} from '../data/specimens';

type SpecimenKey =
  | 'journal'
  | 'ledger'
  | 'subsidiary'
  | 'cashbook'
  | 'trialbalance'
  | 'trading'
  | 'pnl'
  | 'balancesheet';

interface SpecimensViewProps {
  onNavigateToLab: (tab: 'drcr' | 'final') => void;
}

const SPECIMEN_TABS: { key: SpecimenKey; label: string; slide: string }[] = [
  { key: 'journal', label: 'Journal', slide: 'Slide 79' },
  { key: 'ledger', label: 'Ledger (T-Form)', slide: 'Slide 121' },
  { key: 'subsidiary', label: 'Subsidiary Books', slide: 'Slides 134–141' },
  { key: 'cashbook', label: 'Simple Cash Book', slide: 'Slide 158' },
  { key: 'trialbalance', label: 'Trial Balance', slide: 'Slides 166–167' },
  { key: 'trading', label: 'Trading A/c', slide: 'Slide 181' },
  { key: 'pnl', label: 'Profit & Loss A/c', slide: 'Slide 186' },
  { key: 'balancesheet', label: 'Balance Sheet', slide: 'Slide 190' },
];

export const SpecimensView: React.FC<SpecimensViewProps> = ({ onNavigateToLab }) => {
  const [activeSpecimen, setActiveSpecimen] = useState<SpecimenKey>('trialbalance');
  const [showExamTips, setShowExamTips] = useState<boolean>(true);
  const [tbSearch, setTbSearch] = useState<string>('');
  const [tbSideFilter, setTbSideFilter] = useState<'All' | 'Dr' | 'Cr'>('All');

  const filteredTBRef = MASTER_TRIAL_BALANCE_REFERENCE.filter((item) => {
    const matchesSearch =
      item.particular.toLowerCase().includes(tbSearch.toLowerCase()) ||
      item.category.toLowerCase().includes(tbSearch.toLowerCase()) ||
      item.finalAccountTarget.toLowerCase().includes(tbSearch.toLowerCase());
    const matchesSide = tbSideFilter === 'All' || item.side === tbSideFilter;
    return matchesSearch && matchesSide;
  });

  const currentTab = SPECIMEN_TABS.find((t) => t.key === activeSpecimen)!;

  return (
    <div className="space-y-8">
      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-blue-700">
            Official Exam Proformas · Unit II Accounting Process
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1">
            Specimen Formats for Every Accounting Topic
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Draw these exact ruled column layouts in your exam answer booklet. Toggle exam annotations on/off to test your memory of what goes into each side.
          </p>
        </div>

        <button
          onClick={() => setShowExamTips((prev) => !prev)}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
        >
          {showExamTips ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          <span>{showExamTips ? 'Hide Exam Hints (Clean Proforma)' : 'Show Exam Hints'}</span>
        </button>
      </div>

      {/* Specimen Selector Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-200/60 rounded-xl">
        {SPECIMEN_TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveSpecimen(tab.key)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeSpecimen === tab.key
                ? 'bg-white text-blue-800 shadow-sm'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Specimen Ledger Sheet Container */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200">
          <div>
            <p className="text-xs text-slate-500">PDF Reference · {currentTab.slide}</p>
            <h2 className="text-xl font-bold text-slate-900 mt-0.5">
              Specimen Format: {currentTab.label}
            </h2>
          </div>
          <button
            onClick={() =>
              onNavigateToLab(
                activeSpecimen === 'trading' ||
                  activeSpecimen === 'pnl' ||
                  activeSpecimen === 'balancesheet'
                  ? 'final'
                  : 'drcr'
              )
            }
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Practice this format interactively</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 1. JOURNAL SPECIMEN */}
        {activeSpecimen === 'journal' && (
          <div className="space-y-6">
            <div className="text-center font-semibold text-slate-900">
              Journal Entries in the Books of ..........................
            </div>
            <div className="overflow-x-auto border border-slate-300 rounded-lg">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-300 text-slate-800 font-semibold">
                    <th className="py-3 px-3 border-r border-slate-300 w-28 text-left">Date</th>
                    <th className="py-3 px-4 border-r border-slate-300 text-left">Particulars</th>
                    <th className="py-3 px-2 border-r border-slate-300 w-14 text-center">L.F.</th>
                    <th className="py-3 px-3 border-r border-slate-300 w-32 text-right">Debit (₹)</th>
                    <th className="py-3 px-3 w-32 text-right">Credit (₹)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 font-mono text-xs sm:text-sm">
                  <tr>
                    <td className="py-4 px-3 border-r border-slate-300 align-top text-slate-600">
                      2024<br />Jan 1
                    </td>
                    <td className="py-4 px-4 border-r border-slate-300 font-sans">
                      <div className="flex justify-between font-medium text-slate-900">
                        <span>Furniture Account</span>
                        <span className="font-mono font-bold">Dr.</span>
                      </div>
                      <div className="pl-8 text-slate-800 mt-1">To Cash Account</div>
                      <div className="text-xs text-slate-500 italic mt-1.5">
                        (Being furniture purchased for cash — Narration is compulsory)
                      </div>
                    </td>
                    <td className="py-4 px-2 border-r border-slate-300 text-center text-slate-400">—</td>
                    <td className="py-4 px-3 border-r border-slate-300 text-right align-top tabular-nums font-semibold">
                      12,500
                    </td>
                    <td className="py-4 px-3 text-right align-bottom tabular-nums font-semibold">
                      12,500
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 px-3 border-r border-slate-300 align-top text-slate-600">
                      Jan 5
                    </td>
                    <td className="py-4 px-4 border-r border-slate-300 font-sans">
                      <div className="flex justify-between font-medium text-slate-900">
                        <span>Lalwari Account</span>
                        <span className="font-mono font-bold">Dr.</span>
                      </div>
                      <div className="pl-8 text-slate-800 mt-1">To Cash Account</div>
                      <div className="pl-8 text-slate-800 mt-0.5">To Discount Received Account</div>
                      <div className="text-xs text-slate-500 italic mt-1.5">
                        (Being compound entry for full settlement of ₹12,500 with ₹500 cash discount)
                      </div>
                    </td>
                    <td className="py-4 px-2 border-r border-slate-300 text-center text-slate-400">—</td>
                    <td className="py-4 px-3 border-r border-slate-300 text-right align-top tabular-nums font-semibold">
                      12,500
                    </td>
                    <td className="py-4 px-3 text-right align-top tabular-nums font-semibold">
                      <div className="mt-5">12,000</div>
                      <div>500</div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {showExamTips && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-900">Golden Rules of Debit &amp; Credit at a Glance (Slide 87)</h3>
                <div className="overflow-x-auto border border-slate-200 rounded-lg">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-left text-xs font-semibold text-slate-700">
                        <th className="py-2.5 px-3">Account Type</th>
                        <th className="py-2.5 px-3">Debit (Dr) Rule</th>
                        <th className="py-2.5 px-3">Credit (Cr) Rule</th>
                        <th className="py-2.5 px-3">Sub-types &amp; Example</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {GOLDEN_RULES_SUMMARY.map((rule) => (
                        <tr key={rule.type}>
                          <td className="py-2.5 px-3 font-semibold text-slate-900">{rule.type}</td>
                          <td className="py-2.5 px-3 text-blue-800 font-medium">{rule.debitRule}</td>
                          <td className="py-2.5 px-3 text-slate-800 font-medium">{rule.creditRule}</td>
                          <td className="py-2.5 px-3 text-xs text-slate-600">
                            <div>{rule.subtypes}</div>
                            <div className="text-slate-800 mt-0.5">{rule.example}</div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 2. LEDGER T-ACCOUNT SPECIMEN */}
        {activeSpecimen === 'ledger' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between font-semibold text-slate-900 px-2">
              <span className="font-mono text-blue-800">Dr.</span>
              <span>GANESH ACCOUNT (Worked Specimen — Slide 127)</span>
              <span className="font-mono text-slate-700">Cr.</span>
            </div>
            <div className="overflow-x-auto border border-slate-300 rounded-lg">
              <table className="w-full text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-300 text-slate-800 font-semibold">
                    <th className="py-2.5 px-2 border-r border-slate-300 text-left">Date</th>
                    <th className="py-2.5 px-3 border-r border-slate-300 text-left">Particulars (To ...)</th>
                    <th className="py-2.5 px-2 border-r border-slate-300 text-center w-10">J.F.</th>
                    <th className="py-2.5 px-3 border-r-2 border-slate-400 text-right">Amount ₹</th>
                    <th className="py-2.5 px-2 border-r border-slate-300 text-left">Date</th>
                    <th className="py-2.5 px-3 border-r border-slate-300 text-left">Particulars (By ...)</th>
                    <th className="py-2.5 px-2 border-r border-slate-300 text-center w-10">J.F.</th>
                    <th className="py-2.5 px-3 text-right">Amount ₹</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="py-2.5 px-2 border-r border-slate-200 font-mono text-xs">01-01-14</td>
                    <td className="py-2.5 px-3 border-r border-slate-200">To Sales A/c</td>
                    <td className="py-2.5 px-2 border-r border-slate-200 text-center text-slate-400">—</td>
                    <td className="py-2.5 px-3 border-r-2 border-slate-400 text-right font-mono tabular-nums">40,000</td>
                    <td className="py-2.5 px-2 border-r border-slate-200 font-mono text-xs">04-01-14</td>
                    <td className="py-2.5 px-3 border-r border-slate-200">By Purchases A/c</td>
                    <td className="py-2.5 px-2 border-r border-slate-200 text-center text-slate-400">—</td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums">8,000</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-2 border-r border-slate-200 font-mono text-xs">09-01-14</td>
                    <td className="py-2.5 px-3 border-r border-slate-200">To Cash A/c</td>
                    <td className="py-2.5 px-2 border-r border-slate-200 text-center text-slate-400">—</td>
                    <td className="py-2.5 px-3 border-r-2 border-slate-400 text-right font-mono tabular-nums">4,000</td>
                    <td className="py-2.5 px-2 border-r border-slate-200 font-mono text-xs">30-01-14</td>
                    <td className="py-2.5 px-3 border-r border-slate-200">By Cash A/c</td>
                    <td className="py-2.5 px-2 border-r border-slate-200 text-center text-slate-400">—</td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums">2,000</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-2 border-r border-slate-200 font-mono text-xs">16-01-14</td>
                    <td className="py-2.5 px-3 border-r border-slate-200">To Sales A/c</td>
                    <td className="py-2.5 px-2 border-r border-slate-200 text-center text-slate-400">—</td>
                    <td className="py-2.5 px-3 border-r-2 border-slate-400 text-right font-mono tabular-nums">6,000</td>
                    <td className="py-2.5 px-2 border-r border-slate-200 font-mono text-xs">31-01-14</td>
                    <td className="py-2.5 px-3 border-r border-slate-200 font-semibold text-blue-800">
                      By Balance c/d (Balancing fig.)
                    </td>
                    <td className="py-2.5 px-2 border-r border-slate-200 text-center text-slate-400">—</td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums font-semibold text-blue-800">40,000</td>
                  </tr>
                  <tr className="bg-slate-50 font-bold border-t-2 border-slate-400">
                    <td colSpan={3} className="py-2.5 px-3 text-right border-r border-slate-200">Total</td>
                    <td className="py-2.5 px-3 border-r-2 border-slate-400 text-right font-mono tabular-nums">50,000</td>
                    <td colSpan={3} className="py-2.5 px-3 text-right border-r border-slate-200">Total</td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums">50,000</td>
                  </tr>
                  <tr className="bg-blue-50/40">
                    <td className="py-2.5 px-2 border-r border-slate-200 font-mono text-xs">01-02-14</td>
                    <td className="py-2.5 px-3 border-r border-slate-200 font-semibold text-slate-900">To Balance b/d</td>
                    <td className="py-2.5 px-2 border-r border-slate-200 text-center text-slate-400">—</td>
                    <td className="py-2.5 px-3 border-r-2 border-slate-400 text-right font-mono tabular-nums font-semibold">40,000</td>
                    <td colSpan={4} className="py-2.5 px-3 text-xs text-slate-500">
                      Debit total (50,000) &gt; Credit total (10,000) = Debit Balance ₹40,000 (Ganesh is a Debtor!)
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {showExamTips && (
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-sm text-slate-700 space-y-1.5">
                <p className="font-semibold text-slate-900">6-Step Balancing Procedure (Slide 124)</p>
                <p>1. Total Dr side and Cr side separately on rough work. 2. Subtract smaller total from bigger total = Balance.</p>
                <p>3. Write Balance on the <strong>smaller side</strong> at month-end as <code className="font-mono">To Balance c/d</code> (if Dr is smaller) or <code className="font-mono">By Balance c/d</code> (if Cr is smaller).</p>
                <p>4. Write equal grand totals on the exact same horizontal line, then carry <code className="font-mono">Balance b/d</code> to the <strong>opposite side</strong> on the 1st of next month.</p>
              </div>
            )}
          </div>
        )}

        {/* 3. SUBSIDIARY BOOKS SPECIMENS */}
        {activeSpecimen === 'subsidiary' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-slate-900">Purchase Book / Sales Book Proforma (Slides 135 &amp; 138)</h3>
                <div className="overflow-x-auto border border-slate-300 rounded-lg">
                  <table className="w-full text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="bg-slate-100 border-b border-slate-300 font-semibold text-slate-800">
                        <th className="py-2.5 px-2 border-r border-slate-300 text-left">Date</th>
                        <th className="py-2.5 px-3 border-r border-slate-300 text-left">Particulars (Supplier / Customer)</th>
                        <th className="py-2.5 px-2 border-r border-slate-300 text-center">L.F.</th>
                        <th className="py-2.5 px-3 text-right">Amount ₹</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      <tr>
                        <td className="py-2.5 px-2 border-r border-slate-200 font-mono text-xs">Jan 1</td>
                        <td className="py-2.5 px-3 border-r border-slate-200">Patil (₹1,00,000 less 10% Trade Discount)</td>
                        <td className="py-2.5 px-2 border-r border-slate-200 text-center">—</td>
                        <td className="py-2.5 px-3 text-right font-mono tabular-nums">90,000</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-2 border-r border-slate-200 font-mono text-xs">Jan 10</td>
                        <td className="py-2.5 px-3 border-r border-slate-200">Siva</td>
                        <td className="py-2.5 px-2 border-r border-slate-200 text-center">—</td>
                        <td className="py-2.5 px-3 text-right font-mono tabular-nums">80,000</td>
                      </tr>
                      <tr className="bg-slate-50 font-bold">
                        <td colSpan={3} className="py-2.5 px-3 text-right border-r border-slate-200">Total Posted to Purchases A/c (Dr)</td>
                        <td className="py-2.5 px-3 text-right font-mono tabular-nums">1,70,000</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-bold text-slate-900">Purchase Returns &amp; Sales Returns Book (Slides 136 &amp; 139)</h3>
                <div className="overflow-x-auto border border-slate-300 rounded-lg">
                  <table className="w-full text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="bg-slate-100 border-b border-slate-300 font-semibold text-slate-800">
                        <th className="py-2.5 px-2 border-r border-slate-300 text-left">Date</th>
                        <th className="py-2.5 px-3 border-r border-slate-300 text-left">Particulars</th>
                        <th className="py-2.5 px-2 border-r border-slate-300 text-center">L.F.</th>
                        <th className="py-2.5 px-2 border-r border-slate-300 text-center">Debit / Credit Note</th>
                        <th className="py-2.5 px-3 text-right">Amount ₹</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      <tr>
                        <td className="py-2.5 px-2 border-r border-slate-200 font-mono text-xs">Jan 20</td>
                        <td className="py-2.5 px-3 border-r border-slate-200">Patil (Returns Outward)</td>
                        <td className="py-2.5 px-2 border-r border-slate-200 text-center">—</td>
                        <td className="py-2.5 px-2 border-r border-slate-200 text-center text-xs">DN #01</td>
                        <td className="py-2.5 px-3 text-right font-mono tabular-nums">10,000</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-slate-600">
                  <strong>Debit Note</strong> column is used in Purchase Returns Book; <strong>Credit Note</strong> column is used in Sales Returns Book.
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-bold text-slate-900">Bills Receivable / Bills Payable Book Columns (Slides 140–141)</h3>
              <div className="overflow-x-auto border border-slate-300 rounded-lg">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-300 font-semibold text-slate-800 text-left">
                      <th className="py-2.5 px-3 border-r border-slate-300">S.No / Date</th>
                      <th className="py-2.5 px-3 border-r border-slate-300">Date of Receipt / Acceptance</th>
                      <th className="py-2.5 px-3 border-r border-slate-300">From Whom Received / To Whom Given</th>
                      <th className="py-2.5 px-3 border-r border-slate-300">Term of Bill</th>
                      <th className="py-2.5 px-3 border-r border-slate-300">Due Date</th>
                      <th className="py-2.5 px-3 border-r border-slate-300">L.F.</th>
                      <th className="py-2.5 px-3 border-r border-slate-300 text-right">Amount ₹</th>
                      <th className="py-2.5 px-3">Remarks</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="text-slate-500">
                      <td className="py-3 px-3 border-r border-slate-200">1</td>
                      <td className="py-3 px-3 border-r border-slate-200">01-01-2024</td>
                      <td className="py-3 px-3 border-r border-slate-200">Party Name (Debtor / Creditor)</td>
                      <td className="py-3 px-3 border-r border-slate-200">3 Months</td>
                      <td className="py-3 px-3 border-r border-slate-200">04-04-2024</td>
                      <td className="py-3 px-3 border-r border-slate-200">—</td>
                      <td className="py-3 px-3 border-r border-slate-200 text-right font-mono">xxxx</td>
                      <td className="py-3 px-3">Honoured / Discounted</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {showExamTips && (
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-slate-900">All 8 Subsidiary Books Summary (Slide 134)</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {EIGHT_SUBSIDIARY_BOOKS.map((b) => (
                    <div key={b.no} className="p-3 rounded-lg border border-slate-200 bg-slate-50/70 text-xs">
                      <span className="font-mono font-semibold text-blue-700 mr-2">{b.no}.</span>
                      <span className="font-semibold text-slate-900">{b.name}:</span>{' '}
                      <span className="text-slate-600">{b.records}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 4. SIMPLE CASH BOOK SPECIMEN */}
        {activeSpecimen === 'cashbook' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between font-semibold text-slate-900 px-2">
              <span className="font-mono text-blue-800">Dr. (Receipts)</span>
              <span>Simple (Single Column) Cash Book — Slide 158 &amp; 160</span>
              <span className="font-mono text-slate-700">Cr. (Payments)</span>
            </div>
            <div className="overflow-x-auto border border-slate-300 rounded-lg">
              <table className="w-full text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-300 font-semibold text-slate-800">
                    <th className="py-2.5 px-2 border-r border-slate-300 text-left">Date</th>
                    <th className="py-2.5 px-3 border-r border-slate-300 text-left">Particulars (Receipts)</th>
                    <th className="py-2.5 px-2 border-r border-slate-300 text-center w-10">L.F.</th>
                    <th className="py-2.5 px-3 border-r-2 border-slate-400 text-right">Amount ₹</th>
                    <th className="py-2.5 px-2 border-r border-slate-300 text-left">Date</th>
                    <th className="py-2.5 px-3 border-r border-slate-300 text-left">Particulars (Payments)</th>
                    <th className="py-2.5 px-2 border-r border-slate-300 text-center w-10">L.F.</th>
                    <th className="py-2.5 px-3 text-right">Amount ₹</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="py-2.5 px-2 border-r border-slate-200 font-mono text-xs">Jan 1</td>
                    <td className="py-2.5 px-3 border-r border-slate-200">To Balance b/d (Opening Cash)</td>
                    <td className="py-2.5 px-2 border-r border-slate-200 text-center">—</td>
                    <td className="py-2.5 px-3 border-r-2 border-slate-400 text-right font-mono tabular-nums">20,000</td>
                    <td className="py-2.5 px-2 border-r border-slate-200 font-mono text-xs">Jan 3</td>
                    <td className="py-2.5 px-3 border-r border-slate-200">By Purchases</td>
                    <td className="py-2.5 px-2 border-r border-slate-200 text-center">—</td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums">5,000</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-2 border-r border-slate-200 font-mono text-xs">Jan 4</td>
                    <td className="py-2.5 px-3 border-r border-slate-200">To Sales</td>
                    <td className="py-2.5 px-2 border-r border-slate-200 text-center">—</td>
                    <td className="py-2.5 px-3 border-r-2 border-slate-400 text-right font-mono tabular-nums">4,000</td>
                    <td className="py-2.5 px-2 border-r border-slate-200 font-mono text-xs">Jan 8</td>
                    <td className="py-2.5 px-3 border-r border-slate-200">By Rent / Furniture / Expenses</td>
                    <td className="py-2.5 px-2 border-r border-slate-200 text-center">—</td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums">13,700</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-2 border-r border-slate-200 font-mono text-xs">Jan 31</td>
                    <td className="py-2.5 px-3 border-r border-slate-200">To Commission &amp; Other Sales</td>
                    <td className="py-2.5 px-2 border-r border-slate-200 text-center">—</td>
                    <td className="py-2.5 px-3 border-r-2 border-slate-400 text-right font-mono tabular-nums">8,500</td>
                    <td className="py-2.5 px-2 border-r border-slate-200 font-mono text-xs">Jan 31</td>
                    <td className="py-2.5 px-3 border-r border-slate-200 font-semibold text-blue-800">By Balance c/d (Closing Cash)</td>
                    <td className="py-2.5 px-2 border-r border-slate-200 text-center">—</td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums font-semibold text-blue-800">13,800</td>
                  </tr>
                  <tr className="bg-slate-50 font-bold border-t-2 border-slate-400">
                    <td colSpan={3} className="py-2.5 px-3 text-right border-r border-slate-200">Total</td>
                    <td className="py-2.5 px-3 border-r-2 border-slate-400 text-right font-mono tabular-nums">32,500</td>
                    <td colSpan={3} className="py-2.5 px-3 text-right border-r border-slate-200">Total</td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums">32,500</td>
                  </tr>
                  <tr className="bg-blue-50/40">
                    <td className="py-2.5 px-2 border-r border-slate-200 font-mono text-xs">Feb 1</td>
                    <td className="py-2.5 px-3 border-r border-slate-200 font-semibold">To Balance b/d</td>
                    <td className="py-2.5 px-2 border-r border-slate-200 text-center">—</td>
                    <td className="py-2.5 px-3 border-r-2 border-slate-400 text-right font-mono tabular-nums font-semibold">13,800</td>
                    <td colSpan={4} className="py-2.5 px-3 text-xs text-slate-600">
                      Opening balance of next month starts on Debit side.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 5. TRIAL BALANCE SPECIMEN + SEARCHABLE MASTER PARTICULAR LOOKUP (Slide 167) */}
        {activeSpecimen === 'trialbalance' && (
          <div className="space-y-6">
            <div className="text-center font-semibold text-slate-900">
              Trial Balance of .......................... Co. Ltd., as on ..........................
            </div>

            {showExamTips && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="p-4 rounded-lg border border-blue-200 bg-blue-50/50 space-y-1">
                  <p className="font-semibold text-blue-900">Always DEBIT (Dr) Column</p>
                  <p className="text-slate-700">
                    All <strong>Assets</strong> (Cash, Bank, Furniture, Machinery, Goodwill, <strong>Sundry Debtors</strong>, Bills Receivable, Prepaid Exp), <strong>Drawings</strong>, <strong>Purchases</strong>, <strong>Sales Returns (Return Inwards)</strong>, and all <strong>Expenses &amp; Losses</strong>.
                  </p>
                </div>
                <div className="p-4 rounded-lg border border-slate-300 bg-slate-50 space-y-1">
                  <p className="font-semibold text-slate-900">Always CREDIT (Cr) Column</p>
                  <p className="text-slate-700">
                    All <strong>Liabilities</strong> (<strong>Sundry Creditors</strong>, Bills Payable, Bank Overdraft, Bank Loan, Outstanding Exp), <strong>Capital</strong>, <strong>Reserves &amp; Provisions</strong>, <strong>Sales</strong>, <strong>Purchase Returns (Return Outwards)</strong>, and all <strong>Incomes &amp; Gains</strong>.
                  </p>
                </div>
              </div>
            )}

            {/* Filter & Search Bar for Master Trial Balance Particulars */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={tbSearch}
                  onChange={(e) => setTbSearch(e.target.value)}
                  placeholder="Search any particular (e.g. Creditors, Overdraft, Drawings)..."
                  className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start sm:self-auto">
                {(['All', 'Dr', 'Cr'] as const).map((side) => (
                  <button
                    key={side}
                    onClick={() => setTbSideFilter(side)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      tbSideFilter === side ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                    }`}
                  >
                    {side === 'All' ? 'All Items' : side === 'Dr' ? 'Debit (Dr)' : 'Credit (Cr)'}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto border border-slate-300 rounded-lg">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-300 text-slate-800 font-semibold">
                    <th className="py-2.5 px-3 border-r border-slate-300 text-left">Particulars (Slide 167 Master List)</th>
                    <th className="py-2.5 px-3 border-r border-slate-300 text-center w-12">L.F.</th>
                    <th className="py-2.5 px-3 border-r border-slate-300 text-right w-24">Debit ₹</th>
                    <th className="py-2.5 px-3 border-r border-slate-300 text-right w-24">Credit ₹</th>
                    {showExamTips && <th className="py-2.5 px-3 text-left">Category &amp; Final Accounts Destination</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredTBRef.map((row) => (
                    <tr key={row.particular} className="hover:bg-slate-50/70">
                      <td className="py-2.5 px-3 border-r border-slate-200 font-medium text-slate-900">
                        {row.particular}
                      </td>
                      <td className="py-2.5 px-3 border-r border-slate-200 text-center text-slate-400">—</td>
                      <td className="py-2.5 px-3 border-r border-slate-200 text-right font-mono font-semibold text-blue-800">
                        {row.side === 'Dr' ? 'xxxx' : ''}
                      </td>
                      <td className="py-2.5 px-3 border-r border-slate-200 text-right font-mono font-semibold text-slate-800">
                        {row.side === 'Cr' ? 'xxxx' : ''}
                      </td>
                      {showExamTips && (
                        <td className="py-2.5 px-3 text-xs text-slate-600">
                          <span className="font-semibold text-slate-800">{row.category}</span>
                          <span aria-hidden="true"> · </span>
                          <span className="text-blue-700">{row.finalAccountTarget}</span>
                          <div className="text-slate-500 mt-0.5">{row.note}</div>
                        </td>
                      )}
                    </tr>
                  ))}
                  <tr className="bg-slate-100 font-bold border-t-2 border-slate-400">
                    <td className="py-2.5 px-3 border-r border-slate-300 text-right">Grand Total (Must Equal)</td>
                    <td className="py-2.5 px-3 border-r border-slate-300" />
                    <td className="py-2.5 px-3 border-r border-slate-300 text-right font-mono">TOTAL</td>
                    <td className="py-2.5 px-3 border-r border-slate-300 text-right font-mono">TOTAL</td>
                    {showExamTips && (
                      <td className="py-2.5 px-3 text-xs font-normal text-slate-600">
                        If mismatch occurs, put difference in Suspense Account on shorter side.
                      </td>
                    )}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 6. TRADING ACCOUNT SPECIMEN */}
        {activeSpecimen === 'trading' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between font-semibold text-slate-900 px-2">
              <span className="font-mono text-blue-800">Dr.</span>
              <span>Trading Account for the year ending .......................... (Slide 181)</span>
              <span className="font-mono text-slate-700">Cr.</span>
            </div>
            <div className="overflow-x-auto border border-slate-300 rounded-lg">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-300 font-semibold text-slate-800">
                    <th className="py-2.5 px-4 border-r border-slate-300 text-left w-[38%]">Particulars (Direct Costs)</th>
                    <th className="py-2.5 px-3 border-r-2 border-slate-400 text-right w-[12%]">Amount ₹</th>
                    <th className="py-2.5 px-4 border-r border-slate-300 text-left w-[38%]">Particulars (Direct Revenue)</th>
                    <th className="py-2.5 px-3 text-right w-[12%]">Amount ₹</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="py-2.5 px-4 border-r border-slate-200">To Opening Stock</td>
                    <td className="py-2.5 px-3 border-r-2 border-slate-400 text-right font-mono">xxxx</td>
                    <td className="py-2.5 px-4 border-r border-slate-200">
                      <div>By Sales <span className="font-mono text-xs text-slate-500 ml-2">xxxx</span></div>
                      <div className="pl-4 text-slate-600">Less: Sales Returns (Return Inwards) <span className="font-mono text-xs">xxx</span></div>
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono align-bottom">xxxx</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 border-r border-slate-200">
                      <div>To Purchases <span className="font-mono text-xs text-slate-500 ml-2">xxxx</span></div>
                      <div className="pl-4 text-slate-600">Less: Purchase Returns (Return Outwards) <span className="font-mono text-xs">xxx</span></div>
                    </td>
                    <td className="py-2.5 px-3 border-r-2 border-slate-400 text-right font-mono align-bottom">xxxx</td>
                    <td className="py-2.5 px-4 border-r border-slate-200">By Closing Stock</td>
                    <td className="py-2.5 px-3 text-right font-mono">xxxx</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 border-r border-slate-200">To Wages (Add: Outstanding Wages)</td>
                    <td className="py-2.5 px-3 border-r-2 border-slate-400 text-right font-mono">xxxx</td>
                    <td className="py-2.5 px-4 border-r border-slate-200 text-red-800 font-medium">
                      By Gross Loss c/d * <span className="text-xs font-normal">(if Dr &gt; Cr; transferred to P&amp;L Dr)</span>
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono text-red-800">xxxx</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 border-r border-slate-200">To Carriage Inward / Duty &amp; Clearing Charges</td>
                    <td className="py-2.5 px-3 border-r-2 border-slate-400 text-right font-mono">xxxx</td>
                    <td className="py-2.5 px-4 border-r border-slate-200" />
                    <td className="py-2.5 px-3" />
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 border-r border-slate-200">To Motive Power / Oil, Fuel &amp; Heating / Stores Consumed</td>
                    <td className="py-2.5 px-3 border-r-2 border-slate-400 text-right font-mono">xxxx</td>
                    <td className="py-2.5 px-4 border-r border-slate-200" />
                    <td className="py-2.5 px-3" />
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 border-r border-slate-200">To Manufacturing Expenses / Factory Rent &amp; Lighting</td>
                    <td className="py-2.5 px-3 border-r-2 border-slate-400 text-right font-mono">xxxx</td>
                    <td className="py-2.5 px-4 border-r border-slate-200" />
                    <td className="py-2.5 px-3" />
                  </tr>
                  <tr className="bg-emerald-50/50">
                    <td className="py-2.5 px-4 border-r border-slate-200 font-semibold text-emerald-900">
                      To Gross Profit c/d * <span className="text-xs font-normal">(if Cr &gt; Dr; transferred to P&amp;L Cr)</span>
                    </td>
                    <td className="py-2.5 px-3 border-r-2 border-slate-400 text-right font-mono font-semibold text-emerald-900">xxxx</td>
                    <td className="py-2.5 px-4 border-r border-slate-200" />
                    <td className="py-2.5 px-3" />
                  </tr>
                </tbody>
              </table>
            </div>
            {showExamTips && (
              <p className="text-xs text-slate-600">
                * Only ONE of Gross Profit or Gross Loss will occur. Formula: <code className="font-mono font-semibold text-slate-900">Gross Profit = (Net Sales + Closing Stock) - (Opening Stock + Net Purchases + Direct Expenses)</code>.
              </p>
            )}
          </div>
        )}

        {/* 7. PROFIT & LOSS ACCOUNT SPECIMEN */}
        {activeSpecimen === 'pnl' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between font-semibold text-slate-900 px-2">
              <span className="font-mono text-blue-800">Dr.</span>
              <span>Profit and Loss Account for the year ending .......................... (Slide 186)</span>
              <span className="font-mono text-slate-700">Cr.</span>
            </div>
            <div className="overflow-x-auto border border-slate-300 rounded-lg">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-300 font-semibold text-slate-800">
                    <th className="py-2.5 px-4 border-r border-slate-300 text-left w-[38%]">Particulars (Indirect Expenses &amp; Losses)</th>
                    <th className="py-2.5 px-3 border-r-2 border-slate-400 text-right w-[12%]">Amount ₹</th>
                    <th className="py-2.5 px-4 border-r border-slate-300 text-left w-[38%]">Particulars (Gross Profit &amp; Indirect Incomes)</th>
                    <th className="py-2.5 px-3 text-right w-[12%]">Amount ₹</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="py-2.5 px-4 border-r border-slate-200">To Gross Loss b/d (if any)</td>
                    <td className="py-2.5 px-3 border-r-2 border-slate-400 text-right font-mono">xxxx</td>
                    <td className="py-2.5 px-4 border-r border-slate-200 font-semibold text-emerald-900">By Gross Profit b/d (from Trading A/c)</td>
                    <td className="py-2.5 px-3 text-right font-mono font-semibold text-emerald-900">xxxx</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 border-r border-slate-200">
                      <strong>1. Office &amp; Admin:</strong> Salaries (+ O/S), Rent &amp; Rates, Insurance (- Prepaid), General Exp, Postage, Stationery
                    </td>
                    <td className="py-2.5 px-3 border-r-2 border-slate-400 text-right font-mono">xxxx</td>
                    <td className="py-2.5 px-4 border-r border-slate-200">By Discount Received</td>
                    <td className="py-2.5 px-3 text-right font-mono">xxxx</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 border-r border-slate-200">
                      <strong>2. Selling &amp; Dist.:</strong> Carriage Outward, Advertisement, Commission Allowed, Selling Exp, Bad Debts (+ Further + Provision)
                    </td>
                    <td className="py-2.5 px-3 border-r-2 border-slate-400 text-right font-mono">xxxx</td>
                    <td className="py-2.5 px-4 border-r border-slate-200">By Commission Received / Rent from Tenants</td>
                    <td className="py-2.5 px-3 text-right font-mono">xxxx</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 border-r border-slate-200">
                      <strong>3. Financial:</strong> Interest on Loan, Interest on Capital, Discount Allowed
                    </td>
                    <td className="py-2.5 px-3 border-r-2 border-slate-400 text-right font-mono">xxxx</td>
                    <td className="py-2.5 px-4 border-r border-slate-200">By Interest on Investments / Interest on Drawings</td>
                    <td className="py-2.5 px-3 text-right font-mono">xxxx</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 border-r border-slate-200">
                      <strong>4. Maintenance &amp; Depreciation:</strong> Repairs, Depreciation on Machinery / Building / Furniture
                    </td>
                    <td className="py-2.5 px-3 border-r-2 border-slate-400 text-right font-mono">xxxx</td>
                    <td className="py-2.5 px-4 border-r border-slate-200 text-red-800 font-medium">
                      By Net Loss * (Deducted from Capital in B/S)
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono text-red-800">xxxx</td>
                  </tr>
                  <tr className="bg-emerald-50/50">
                    <td className="py-2.5 px-4 border-r border-slate-200 font-semibold text-emerald-900">
                      To Net Profit * (Transferred &amp; Added to Capital A/c)
                    </td>
                    <td className="py-2.5 px-3 border-r-2 border-slate-400 text-right font-mono font-semibold text-emerald-900">xxxx</td>
                    <td className="py-2.5 px-4 border-r border-slate-200" />
                    <td className="py-2.5 px-3" />
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 8. BALANCE SHEET SPECIMEN (Slide 190) */}
        {activeSpecimen === 'balancesheet' && (
          <div className="space-y-5">
            <div className="text-center font-semibold text-slate-900">
              Balance Sheet of .......................... as on .......................... (Slide 190 — NOT an Account, NO Dr/Cr!)
            </div>
            <div className="overflow-x-auto border border-slate-300 rounded-lg">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-300 font-semibold text-slate-800">
                    <th className="py-2.5 px-4 border-r border-slate-300 text-left w-[38%]">Liabilities (Left Side — Credit Balances)</th>
                    <th className="py-2.5 px-3 border-r-2 border-slate-400 text-right w-[12%]">Amount ₹</th>
                    <th className="py-2.5 px-4 border-r border-slate-300 text-left w-[38%]">Assets (Right Side — Debit Balances)</th>
                    <th className="py-2.5 px-3 text-right w-[12%]">Amount ₹</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 align-top">
                  <tr>
                    <td className="py-2.5 px-4 border-r border-slate-200">
                      <div className="font-semibold text-slate-900">Current Liabilities</div>
                      <div className="text-slate-700 mt-1">Bank Overdraft / Bills Payable</div>
                      <div className="text-slate-700">Outstanding Expenses</div>
                      <div className="text-slate-700">Sundry Creditors</div>
                    </td>
                    <td className="py-2.5 px-3 border-r-2 border-slate-400 text-right font-mono">
                      <div className="mt-6">xxxx</div>
                      <div>xxxx</div>
                      <div>xxxx</div>
                    </td>
                    <td className="py-2.5 px-4 border-r border-slate-200">
                      <div className="font-semibold text-slate-900">Liquid &amp; Current Assets</div>
                      <div className="text-slate-700 mt-1">Cash in Hand / Cash at Bank</div>
                      <div className="text-slate-700">Prepaid Expenses / Bills Receivable</div>
                      <div className="text-slate-700">Closing Stock / Investments</div>
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono">
                      <div className="mt-6">xxxx</div>
                      <div>xxxx</div>
                      <div>xxxx</div>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 border-r border-slate-200">
                      <div className="font-semibold text-slate-900">Long-Term Liabilities &amp; Reserves</div>
                      <div className="text-slate-700 mt-1">Long-Term Loans / Debentures / Mortgage</div>
                      <div className="text-slate-700">General Reserve / Reserve Fund</div>
                    </td>
                    <td className="py-2.5 px-3 border-r-2 border-slate-400 text-right font-mono">
                      <div className="mt-6">xxxx</div>
                      <div>xxxx</div>
                    </td>
                    <td className="py-2.5 px-4 border-r border-slate-200">
                      <div className="font-semibold text-slate-900">Sundry Debtors (Adjusted)</div>
                      <div className="pl-3 text-slate-700 mt-1">Sundry Debtors</div>
                      <div className="pl-3 text-slate-600">Less: Further Bad Debts</div>
                      <div className="pl-3 text-slate-600">Less: Provision for Bad Debts</div>
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono align-bottom">xxxx</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 border-r border-slate-200">
                      <div className="font-semibold text-slate-900">Owner&apos;s Capital (Adjusted)</div>
                      <div className="pl-3 text-slate-700 mt-1">Opening Capital</div>
                      <div className="pl-3 text-slate-600">Add: Interest on Capital &amp; Additional Capital</div>
                      <div className="pl-3 text-emerald-800">Add: Net Profit (or Less: Net Loss)</div>
                      <div className="pl-3 text-red-800">Less: Drawings &amp; Interest on Drawings</div>
                    </td>
                    <td className="py-2.5 px-3 border-r-2 border-slate-400 text-right font-mono align-bottom">xxxx</td>
                    <td className="py-2.5 px-4 border-r border-slate-200">
                      <div className="font-semibold text-slate-900">Fixed &amp; Intangible Assets</div>
                      <div className="text-slate-700 mt-1">Furniture / Plant &amp; Machinery / Building <span className="text-slate-500">(Less: Depreciation)</span></div>
                      <div className="text-slate-700">Land <span className="text-slate-500">(Add: Appreciation)</span></div>
                      <div className="text-slate-700">Goodwill / Patents / Copyrights / Trademarks</div>
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono align-bottom">xxxx</td>
                  </tr>
                  <tr className="bg-slate-100 font-bold border-t-2 border-slate-400">
                    <td className="py-3 px-4 border-r border-slate-300 text-right">Total Liabilities</td>
                    <td className="py-3 px-3 border-r-2 border-slate-400 text-right font-mono">TALLY</td>
                    <td className="py-3 px-4 border-r border-slate-300 text-right">Total Assets</td>
                    <td className="py-3 px-3 text-right font-mono">TALLY</td>
                  </tr>
                </tbody>
              </table>
            </div>
            {showExamTips && (
              <p className="text-xs text-slate-600">
                <strong>Exam Note (Slide 187 &amp; 189):</strong> A Balance Sheet is a <strong>Statement</strong> (as on a particular date), NOT a ledger account — never write &quot;Dr.&quot;/&quot;Cr.&quot; or &quot;To&quot;/&quot;By&quot; in a Balance Sheet!
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
