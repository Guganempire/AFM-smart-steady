export interface LearningOutcomeChapter {
  id: string;
  chapterNumber: string;
  unit: 'Unit I' | 'Unit II';
  title: string;
  examWeight: string;
  slidesRange: string;
  oneLineGoal: string;
  outcomes: string[];
  keyTakeaways: { label: string; detail: string }[];
  examTips: string[];
}

export interface ConceptItem {
  name: string;
  category: 'Concept' | 'Convention';
  memoryHook: string;
  explanation: string;
  pdfExample: string;
}

export interface ComparisonTableData {
  id: string;
  title: string;
  leftHeader: string;
  rightHeader: string;
  rows: { basis: string; left: string; right: string }[];
}

export interface AdjustmentRule {
  id: number;
  item: string;
  effectOne: string;
  effectTwo: string;
  insideTrialBalanceTrap: string;
  exampleCalc: string;
}

export interface AccountingEquationProblem {
  id: string;
  label: string;
  assets: number | null;
  liabilities: number | null;
  capital: number | null;
  missingField: 'assets' | 'liabilities' | 'capital';
  correctAnswer: number;
  formulaUsed: string;
}

export const LEARNING_OUTCOME_CHAPTERS: LearningOutcomeChapter[] = [
  {
    id: 'ch1',
    chapterNumber: '01',
    unit: 'Unit I',
    title: 'Meaning, Scope & Accounting Information System',
    examWeight: 'High-Frequency Theory',
    slidesRange: 'Slides 1–30',
    oneLineGoal: 'Define accounting as the language of business, list its 6 procedural steps, and contrast Book-keeping vs Accounting.',
    outcomes: [
      'Quote AICPA (1961): Art of recording, classifying, summarizing in terms of money, and interpreting financial transactions.',
      'Explain the 6-step Accounting Procedure: Recording (Journal) -> Classifying (Ledger) -> Summarizing (Trial Balance, P&L, Balance Sheet) -> Analyzing -> Interpreting -> Communicating.',
      'Differentiate Internal Users (Board, Managers, Officers) from External Users (Investors, Lenders, Suppliers/Creditors, Customers, Government, Researchers).',
      'Identify the 5 Sub-fields: Financial, Management, Cost, Social Responsibility, and Human Resource Accounting.',
      'List key limitations: ignores non-monetary factors (competition, employee skill), historical cost bias, no unit-level cost data, allows alternative stock valuation.',
    ],
    keyTakeaways: [
      { label: 'Hierarchy', detail: 'Accountancy (broadest knowledge) > Accounting (summarizing & interpreting) > Book-keeping (clerical recording base).' },
      { label: 'Core Objectives', detail: '1) Systematic Recording, 2) Ascertain Profit/Loss (P&L), 3) Ascertain Financial Position (Balance Sheet), 4) Decision-Making, 5) Solvency & Liquidity.' },
      { label: 'Father of Accounting', detail: 'Luca Pacioli (1494, Italy) published "Summa", documenting modern Double-Entry Book-keeping. In ancient India, Kautilya\'s Arthashastra described account keeping.' },
    ],
    examTips: [
      'For 10-mark theory questions, draw the AIS flow: Inputs (Transactions) -> Processing (GAAP/Procedures) -> Outputs (Financial Statements) -> Users.',
      'Always state: "Accounting starts where Book-keeping ends."',
    ],
  },
  {
    id: 'ch2',
    chapterNumber: '02',
    unit: 'Unit I',
    title: 'Essential Terminology: Debtors, Creditors, Assets & Expenditure',
    examWeight: 'Core Definitions',
    slidesRange: 'Slides 31–43',
    oneLineGoal: 'Distinguish Debtors vs Creditors, Capital vs Revenue Expenditure, Assets vs Liabilities, and Solvent vs Insolvent.',
    outcomes: [
      'Debtor vs Creditor: A Debtor owes money TO the business (credit sales -> Current Asset, Debit). A Creditor is owed money BY the business (credit purchases -> Current Liability, Credit).',
      'Capital vs Revenue vs Deferred Revenue Expenditure: Long-term assets (Buildings, Machinery) = Capital; day-to-day running/maintenance (Salaries, Rent) = Revenue; heavy multi-year benefit (New Product Launch Ads, Preliminary Exp) = Deferred Revenue.',
      'Assets taxonomy: Fixed Assets (long-term, not for resale), Current Assets (convertible to cash within 1 year: Stock, Debtors, B/R), Liquid Assets (Cash in hand, Cash at bank).',
      'Capital & Drawings: Capital = Assets - Liabilities (owner\'s claim, Liability to business). Drawings = Cash or goods withdrawn by proprietor for personal use (deducted from Capital).',
      'Bad Debts, Solvent & Insolvent: Bad Debts = irrecoverable amount from Sundry Debtors. Solvent = Assets >= Liabilities. Insolvent = Liabilities > Assets.',
    ],
    keyTakeaways: [
      { label: 'Goods Account (4-Way)', detail: 'Purchases (Dr), Sales (Cr), Purchase Returns / Return Outwards (Cr), Sales Returns / Return Inwards (Dr).' },
      { label: 'Transaction Types', detail: 'Cash (immediate payment/receipt), Credit (party name mentioned, postponed payment), Barter (goods for goods).' },
      { label: 'Asset Purchase Trap', detail: 'Buying Furniture or Machinery is debited to the Asset A/c — NEVER to Purchases A/c (Purchases is strictly for goods meant for resale).' },
    ],
    examTips: [
      'Do not confuse Return Inwards (Sales Returns -> Dr) with Return Outwards (Purchase Returns -> Cr).',
      'Income Tax paid by a sole proprietor is treated as Drawings (Dr), NOT a business expense.',
    ],
  },
  {
    id: 'ch3',
    chapterNumber: '03',
    unit: 'Unit I',
    title: 'Accounting Equation, GAAP, Concepts, Conventions & IFRS',
    examWeight: 'Must-Know Theory & Short Sums',
    slidesRange: 'Slides 44–77',
    oneLineGoal: 'Solve Accounting Equation sums instantly and apply the 8 Concepts, 4 Conventions, GAAP, Ind AS, and IFRS.',
    outcomes: [
      'Apply the Accounting Equation: Total Assets = Liabilities + Capital (and Capital = Assets - Liabilities).',
      'Explain all 8 Accounting Concepts: Business Entity, Dual Aspect, Going Concern, Money Measurement, Cost Concept, Accounting Period, Matching, Realization.',
      'Apply all 4 Accounting Conventions: Consistency, Full Disclosure, Conservatism ("Anticipate no profit, provide for all possible losses"), Materiality.',
      'Distinguish GAAP (Rules-based, US FASB/AICPA; Indian ICAI/ASB/SEBI) vs IFRS (Principles-based, IASB London, 123+ countries) and India\'s converged Ind AS.',
      'Contrast Single Entry (incomplete, cash & personal accounts only, no Trial Balance) vs Double Entry (complete, all 3 account types, Trial Balance tests accuracy).',
    ],
    keyTakeaways: [
      { label: 'Conservatism Classic Example', detail: 'Closing Stock is valued at Cost Price or Market Price, whichever is LESS; Provision for Doubtful Debts is created from current profit.' },
      { label: 'Business Entity Example', detail: 'Owner investing ₹25,000 is recorded as a Liability (Capital) in the business books because business and owner are separate entities.' },
      { label: 'Cost Concept Example', detail: 'Land bought for ₹75,000 stays at ₹75,000 in books even if market value rises to ₹90,000 or falls to ₹50,000.' },
    ],
    examTips: [
      'Remember the exact difference between GAAP and IFRS: GAAP = Rules-based (detailed rules), IFRS = Principles-based (wider interpretation).',
      'In Accounting Equation questions, check whether Assets, Liabilities, or Capital is missing before adding or subtracting.',
    ],
  },
  {
    id: 'ch4',
    chapterNumber: '04',
    unit: 'Unit II',
    title: 'Golden Rules, Journalizing, Discounts & Ledger Balancing',
    examWeight: 'Core Practical Problem',
    slidesRange: 'Slides 78–131',
    oneLineGoal: 'Classify accounts into Personal/Real/Nominal/Valuation, pass simple & compound Journal entries with discounts, and balance Ledgers.',
    outcomes: [
      'Apply the Golden Rules: Personal (Dr Receiver, Cr Giver), Real (Dr What comes in, Cr What goes out), Nominal (Dr Expenses/Losses, Cr Incomes/Gains), Valuation (Dr when decreased, Cr when increased).',
      'Pass Journal entries in standard 5-column format (Date | Particulars | L.F. | Debit Rs | Credit Rs) with "Dr" at end of debited line, "To" prefix on credited line, and "(Being ...)" narration.',
      'Handle Trade Discount vs Cash Discount: Deduct Trade Discount first from List Price (NEVER recorded in books); calculate Cash Discount on the net amount paid/received and record in Discount A/c.',
      'Pass Compound Entries for multiple same-day transactions (e.g., Wages Dr, Salaries Dr, Commission Dr To Cash A/c) and Opening Entries (Assets Dr, To Liabilities, To Capital balancing figure).',
      'Post Journal entries into T-Form Ledger accounts ("To" on Dr side, "By" on Cr side) and close with Balance c/d (smaller side) and Balance b/d (next opening date).',
    ],
    keyTakeaways: [
      { label: 'Personal Sub-Types', detail: 'Natural (Rama, Mohan), Artificial (SBI, LIC, Ltd Co.), Representative (Outstanding Rent, Prepaid Salary).' },
      { label: 'Real Sub-Types', detail: 'Tangible (Cash, Land, Machinery) and Intangible (Goodwill, Patents, Copyrights, Trademarks).' },
      { label: 'Valuation Accounts', detail: 'Provision for Depreciation and Provision for Doubtful Debts (deducted from Asset/Debtors on Balance Sheet).' },
    ],
    examTips: [
      'Watch out for partial cheque payment with Cash Discount (Slide 115): Trade discount applies to the WHOLE list price, but Cash Discount applies ONLY to the portion paid immediately by cash/cheque!',
      'In Ledger posting: Debit side always starts with "To", Credit side always starts with "By".',
    ],
  },
  {
    id: 'ch5',
    chapterNumber: '05',
    unit: 'Unit II',
    title: 'Subsidiary Books & Single Column Cash Book',
    examWeight: 'High-Scoring Practical',
    slidesRange: 'Slides 132–161',
    oneLineGoal: 'Route credit & cash transactions into the right Subsidiary Book and prepare a balanced Simple Cash Book.',
    outcomes: [
      'List all 8 Subsidiary Books: Cash Book, Purchase Book, Sales Book, Purchase Returns Book, Sales Returns Book, Bills Receivable Book, Bills Payable Book, Journal Proper.',
      'Enforce strict Purchase Book & Sales Book exclusion rules: Record ONLY credit purchases/sales of GOODS — strictly exclude cash deals and fixed asset purchases/sales (Furniture, Machinery).',
      'Distinguish Debit Note (sent by buyer to supplier for Purchase Returns -> debits supplier) vs Credit Note (sent by seller to buyer acknowledging Sales Returns -> credits customer).',
      'Recognize Cash Book\'s dual role: It acts as BOTH a Journal (book of original entry) AND a Ledger (no separate Cash A/c needed).',
      'Prepare Single Column Cash Book: Receipts on Debit side ("To ..."), Payments on Credit side ("By ..."), ending with Closing Cash Balance ("By Balance c/d").',
    ],
    keyTakeaways: [
      { label: '4 Types of Cash Book', detail: '1) Simple (Single Column), 2) Two-Column (Cash & Discount), 3) Three-Column (Cash, Discount & Bank), 4) Petty Cash Book.' },
      { label: 'Journal Proper', detail: 'Residual book for opening entries, credit purchase/sale of fixed assets, depreciation, and rectification entries.' },
      { label: 'Cash Book Balance Rule', detail: 'Simple Cash Book ALWAYS shows a Debit balance (Receipts >= Payments) because you cannot pay more cash than you have.' },
    ],
    examTips: [
      'Exam Trap (Slides 142 & 149): If a transaction says "Purchased goods from Sitharam FOR CASH", DO NOT put it in Purchase Book — it goes to Cash Book!',
      'Phrase Check: "Venkat sold us goods" = Credit Purchase (Purchase Book). "Sent goods to Amar" = Credit Sale (Sales Book).',
    ],
  },
  {
    id: 'ch6',
    chapterNumber: '06',
    unit: 'Unit II',
    title: 'Trial Balance, Final Accounts & 9 Essential Adjustments',
    examWeight: 'Guaranteed Major Exam Question',
    slidesRange: 'Slides 162–225',
    oneLineGoal: 'Prepare and redraft Trial Balances (with Suspense A/c) and compile complete Trading A/c, P&L A/c, and Balance Sheet with adjustments.',
    outcomes: [
      'Classify every Trial Balance particular: Assets, Expenses, Losses, Drawings, Purchases, Sales Returns, Debtors -> DEBIT; Liabilities, Capital, Incomes, Gains, Sales, Purchase Returns, Creditors, Reserves, Overdraft -> CREDIT.',
      'Use Suspense Account ("Difference in Trial Balance A/c") temporarily on the shorter side when Debit and Credit totals disagree.',
      'Build Trading Account (Direct items: Opening Stock, Net Purchases, Wages, Carriage Inward, Motive Power, Manufacturing Exp vs Net Sales, Closing Stock) to find Gross Profit / Gross Loss.',
      'Build Profit & Loss Account (Indirect Expenses: Salaries, Rent, General Exp, Selling Exp, Carriage Outward, Bad Debts, Depreciation vs Gross Profit b/d + Indirect Incomes) to find Net Profit / Net Loss.',
      'Build Balance Sheet (Liabilities on Left: Capital + Net Profit - Drawings, Reserves, Creditors, Overdraft, Outstanding Exp; Assets on Right: Fixed Assets - Depreciation, Debtors - Bad Debts/Provision, Closing Stock, Prepaid Exp, Cash/Bank) ensuring Assets = Liabilities.',
    ],
    keyTakeaways: [
      { label: 'Adjustment Golden Rule', detail: 'Item OUTSIDE Trial Balance (Adjustment) = 2 effects (Trading/P&L + Balance Sheet). Item INSIDE Trial Balance = 1 effect only!' },
      { label: 'Order of Balance Sheet', detail: 'Can be marshalled in Order of Liquidity (Cash first -> Fixed Assets last) or Order of Permanence (Fixed Assets first -> Cash last).' },
      { label: 'Trading vs P&L Trap', detail: 'Carriage Inward & Wages = Trading A/c (Direct). Carriage Outward, Trade Expenses & Salaries = P&L A/c (Indirect).' },
    ],
    examTips: [
      'Always start Final Accounts by ticking off every Trial Balance item once, and every Adjustment item twice — that guarantees your Balance Sheet tallies!',
      'Provision for Bad Debts is calculated on Sundry Debtors AFTER deducting any additional/further bad debts written off in adjustments.',
    ],
  },
];

export const ACCOUNTING_CONCEPTS_DATA: ConceptItem[] = [
  {
    name: '1. Business Entity Concept',
    category: 'Concept',
    memoryHook: 'Business ≠ Owner',
    explanation: 'The business unit is treated as completely separate and distinct from its proprietor/owners. Owner\'s capital is a liability of the business.',
    pdfExample: 'Proprietor invests ₹25,000 -> shown as Capital (Liability) in business books.',
  },
  {
    name: '2. Dual Aspect Concept',
    category: 'Concept',
    memoryHook: 'Every Debit = Equal Credit',
    explanation: 'Every financial transaction has a two-fold effect (receiving & giving equal value), forming the foundation of Double Entry & Assets = Liabilities + Capital.',
    pdfExample: 'Ramana starts business with ₹35,000 -> Cash (+₹35,000 Asset) & Capital (+₹35,000 Claim).',
  },
  {
    name: '3. Going Concern Concept',
    category: 'Concept',
    memoryHook: 'Perpetual Life (No Liquidation)',
    explanation: 'Assumes the business will continue operating for a long time. Fixed assets are recorded at cost less systematic depreciation, not current resale value.',
    pdfExample: 'Machinery is depreciated annually over useful life instead of revaluing at scrap/market price.',
  },
  {
    name: '4. Money Measurement Concept',
    category: 'Concept',
    memoryHook: 'Only ₹ Monetary Events Recorded',
    explanation: 'Only transactions measurable in money or money\'s worth are recorded. Qualitative factors (employee morale, competition) are excluded.',
    pdfExample: 'Cash ₹2,000 + 2 bags rice (₹600) + 2 chairs (₹150) + 1 table (₹100) = ₹2,850 total assets.',
  },
  {
    name: '5. Cost Concept (Historical Cost)',
    category: 'Concept',
    memoryHook: 'Record at Purchase Price Paid',
    explanation: 'Assets are recorded at the price actually paid to acquire them, avoiding subjective fluctuations of changing market prices.',
    pdfExample: 'Land bought for ₹75,000 stays at ₹75,000 even if market value hits ₹90,000 or drops to ₹50,000.',
  },
  {
    name: '6. Accounting Period Concept',
    category: 'Concept',
    memoryHook: '12-Month Measurement Slices',
    explanation: 'Indefinite life of a going concern is divided into regular segments (usually 12 months) to measure periodic profit/loss and financial position.',
    pdfExample: 'Annual Final Accounts prepared every 12 months; quarterly/half-yearly internal statements are Interim Reports.',
  },
  {
    name: '7. Matching Concept',
    category: 'Concept',
    memoryHook: 'Match Period Revenue with Period Expense',
    explanation: 'Revenues earned in a period must be matched with expenses incurred to earn them in the same period, requiring outstanding, prepaid & depreciation adjustments.',
    pdfExample: 'Adding Outstanding Salaries and deducting Prepaid Insurance in Profit & Loss A/c.',
  },
  {
    name: '8. Realization Concept',
    category: 'Concept',
    memoryHook: 'Recognize Profit When Goods Transfer',
    explanation: 'In line with the Sale of Goods Act, revenue is recognized when goods/services are legally transferred (sale effected), not merely when an order is received.',
    pdfExample: 'Order placed in March, goods delivered & invoiced in April -> Revenue recognized in April.',
  },
  {
    name: '1. Convention of Consistency',
    category: 'Convention',
    memoryHook: 'Same Rules Year After Year',
    explanation: 'Accounting policies (depreciation method, stock valuation) must be applied uniformly across periods to ensure comparability. Any change must be disclosed.',
    pdfExample: 'If Diminishing Balance depreciation is chosen, follow it consistently every year.',
  },
  {
    name: '2. Convention of Full Disclosure',
    category: 'Convention',
    memoryHook: 'Reveal All Material Financial Facts',
    explanation: 'Financial statements must fairly disclose all information significant to investors, owners, and creditors (mandated by the Companies Act).',
    pdfExample: 'Clearly stating basis of valuation of fixed assets, investments, and stock in Balance Sheet notes.',
  },
  {
    name: '3. Convention of Conservatism (Prudence)',
    category: 'Convention',
    memoryHook: '"Anticipate no profit, provide for all possible losses"',
    explanation: 'Policy of "Playing Safe" amidst business uncertainty — record all probable losses immediately, never anticipate unrealized profits.',
    pdfExample: 'Closing stock valued at Cost or Market Price whichever is LESS; Provision for Doubtful Debts.',
  },
  {
    name: '4. Convention of Materiality',
    category: 'Convention',
    memoryHook: 'Focus on Significant Items Only',
    explanation: 'Record and report only material details; avoid overburdening statements with trivial items. Materiality depends on firm size.',
    pdfExample: 'Pen sets & paperweights lasting >1 year are written off as office expenses rather than capitalized as fixed assets.',
  },
];

export const COMPARISON_TABLES: ComparisonTableData[] = [
  {
    id: 'bookkeeping-vs-accounting',
    title: 'Book-Keeping vs. Accounting (Slide 29)',
    leftHeader: 'Book-Keeping',
    rightHeader: 'Accounting',
    rows: [
      { basis: 'Primary Focus', left: 'Recording of daily financial transactions', right: 'Summarizing, analyzing & interpreting recorded data' },
      { basis: 'Role', left: 'Constitutes the base for accounting', right: 'Considered the "Language of Business"' },
      { basis: 'Nature of Work', left: 'Mainly routine clerical work', right: 'Analytical & professional — prepares financial statements' },
      { basis: 'Final Accounts', left: 'Financial statements do NOT form part of this', right: 'Trading, P&L A/c & Balance Sheet are prepared here' },
      { basis: 'Decision Making', left: 'Managerial decisions cannot be taken directly', right: 'Management makes rational decisions using these reports' },
      { basis: 'Sub-fields', left: 'No sub-fields of book-keeping', right: 'Has sub-fields: Financial, Management, Cost, HR, Social' },
      { basis: 'Financial Position', left: 'Cannot ascertain exact financial position', right: 'Financial position is ascertained via Balance Sheet' },
    ],
  },
  {
    id: 'double-vs-single',
    title: 'Double Entry vs. Single Entry System (Slide 77)',
    leftHeader: 'Double Entry System',
    rightHeader: 'Single Entry System',
    rows: [
      { basis: 'Completeness', left: 'Perfect, scientific & complete system', right: 'Incomplete & crude form of book-keeping' },
      { basis: 'Transaction Aspects', left: 'Both Debit & Credit aspects recorded', right: 'Usually only one aspect is recorded' },
      { basis: 'Accounts Kept', left: 'Personal, Real, and Nominal accounts maintained', right: 'Only Personal accounts & Cash Book maintained' },
      { basis: 'Trial Balance', left: 'Trial Balance can be easily prepared to test accuracy', right: 'Trial Balance CANNOT be prepared; accuracy untested' },
      { basis: 'Final Results', left: 'True P&L Account & Balance Sheet prepared', right: 'Approximate position via Statement of Affairs' },
      { basis: 'Error Detection', left: 'Errors easily detected and rectified', right: 'Errors cannot be detected or rectified easily' },
    ],
  },
  {
    id: 'trade-vs-cash-discount',
    title: 'Trade Discount vs. Cash Discount (Slide 114)',
    leftHeader: 'Trade Discount',
    rightHeader: 'Cash Discount',
    rows: [
      { basis: 'Basis / Price', left: 'Deduction on Listed / Catalogue Price', right: 'Deduction on Net Invoice / Amount Due' },
      { basis: 'Purpose', left: 'Encourage bulk orders & beat competition', right: 'Incentive for early/prompt cash payment' },
      { basis: 'Recording in Books', left: 'NOT recorded separately; deducted before entry', right: 'Recorded separately in Discount Allowed / Received A/c' },
      { basis: 'Applicable On', left: 'Both Cash and Credit transactions', right: 'Only Cash / Cheque payment transactions' },
      { basis: 'Timing', left: 'Offered at the time of purchase/sale itself', right: 'Offered at the time of payment settlement' },
    ],
  },
  {
    id: 'gaap-vs-ifrs',
    title: 'GAAP vs. IFRS & Ind AS (Slides 68–73)',
    leftHeader: 'GAAP (US / Indian GAAP)',
    rightHeader: 'IFRS / Ind AS',
    rows: [
      { basis: 'Methodology', left: 'Rules-based (detailed prescriptive rules)', right: 'Principles-based (broader room for interpretation)' },
      { basis: 'Issuing Bodies', left: 'US: FASB, AICPA, SEC | India: ICAI, ASB, SEBI', right: 'IASB (International Accounting Standards Board); MCA in India' },
      { basis: 'Global Adoption', left: 'Country-specific frameworks (US GAAP / I-GAAP)', right: '123+ countries converged; India notified Ind AS phases' },
      { basis: 'Primary Goal', left: 'Uniformity, comparability & objectivity locally', right: 'Single common global accounting language across borders' },
    ],
  },
];

export const ADJUSTMENTS_MASTER_LIST: AdjustmentRule[] = [
  {
    id: 1,
    item: 'Outstanding Expenses (Unpaid / Due)',
    effectOne: 'ADD to concerned expense on Debit side of Trading A/c (e.g., Wages) or P&L A/c (e.g., Salaries).',
    effectTwo: 'Show on LIABILITIES side of Balance Sheet.',
    insideTrialBalanceTrap: 'If inside Trial Balance -> Show ONLY on Liabilities side of Balance Sheet.',
    exampleCalc: 'Salaries ₹2,000 + O/S ₹500 = ₹2,500 (P&L Dr); ₹500 (B/S Liability).',
  },
  {
    id: 2,
    item: 'Closing Stock (Unsold Stock)',
    effectOne: 'Show on CREDIT side of Trading Account ("By Closing Stock").',
    effectTwo: 'Show on ASSETS side of Balance Sheet.',
    insideTrialBalanceTrap: 'If inside Trial Balance -> Show ONLY on Assets side of Balance Sheet.',
    exampleCalc: 'Closing Stock ₹2,00,000 -> Trading Cr & B/S Asset.',
  },
  {
    id: 3,
    item: 'Prepaid Expenses (Paid in Advance / Unexpired)',
    effectOne: 'DEDUCT from concerned expense on Debit side of P&L A/c (or Trading A/c).',
    effectTwo: 'Show on ASSETS side of Balance Sheet.',
    insideTrialBalanceTrap: 'If inside Trial Balance -> Show ONLY on Assets side of Balance Sheet.',
    exampleCalc: 'Insurance ₹2,000 - Prepaid ₹100 = ₹1,900 (P&L Dr); ₹100 (B/S Asset).',
  },
  {
    id: 4,
    item: 'Depreciation on Fixed Assets',
    effectOne: 'Show as loss on DEBIT side of Profit & Loss Account.',
    effectTwo: 'DEDUCT from the concerned Fixed Asset on ASSETS side of Balance Sheet.',
    insideTrialBalanceTrap: 'If Depreciation is inside Trial Balance -> Show ONLY on P&L Debit side.',
    exampleCalc: 'Machinery ₹10,000 @ 10% = ₹1,000 (P&L Dr); Machinery shown at ₹9,000 (B/S Asset).',
  },
  {
    id: 5,
    item: 'Appreciation on Assets (e.g., Land / Building)',
    effectOne: 'ADD to Capital on LIABILITIES side (or Credit P&L A/c if small amount).',
    effectTwo: 'ADD to concerned Asset on ASSETS side of Balance Sheet.',
    insideTrialBalanceTrap: 'If inside Trial Balance -> Add directly to Capital on Liabilities side.',
    exampleCalc: 'Building ₹1,50,000 valued at ₹1,90,000 -> +₹40,000 to Capital & Building.',
  },
  {
    id: 6,
    item: 'Interest on Capital',
    effectOne: 'Show as business expense on DEBIT side of Profit & Loss Account.',
    effectTwo: 'ADD to Capital on LIABILITIES side of Balance Sheet.',
    insideTrialBalanceTrap: 'If inside Trial Balance -> Show ONLY on P&L Debit side.',
    exampleCalc: 'Capital ₹25,000 @ 6% = ₹1,500 (P&L Dr); Capital becomes ₹26,500 (B/S Liability).',
  },
  {
    id: 7,
    item: 'Interest on Drawings',
    effectOne: 'Show as business gain on CREDIT side of Profit & Loss Account.',
    effectTwo: 'DEDUCT from Capital (add to Drawings deducted) on LIABILITIES side of Balance Sheet.',
    insideTrialBalanceTrap: 'If inside Trial Balance -> Show ONLY on P&L Credit side.',
    exampleCalc: 'Drawings ₹3,000 @ 6% = ₹180 (P&L Cr); Total deducted from Capital = ₹3,180.',
  },
  {
    id: 8,
    item: 'Further Bad Debts & Provision for Doubtful Debts',
    effectOne: 'ADD Further Bad Debts + New Provision to Bad Debts on DEBIT side of P&L A/c.',
    effectTwo: 'DEDUCT Further Bad Debts (and New Provision) from Sundry Debtors on ASSETS side.',
    insideTrialBalanceTrap: 'Old Bad Debts inside Trial Balance -> Show ONLY on P&L Debit side (do NOT deduct from Debtors again!).',
    exampleCalc: 'Debtors ₹4,000, TB Bad Debts ₹100, Further ₹125 -> P&L Dr ₹225; B/S Debtors ₹3,875.',
  },
  {
    id: 9,
    item: 'Goods Withdrawn for Personal / Domestic Use',
    effectOne: 'DEDUCT from Purchases on DEBIT side of Trading Account.',
    effectTwo: 'DEDUCT from Capital (as Drawings) on LIABILITIES side of Balance Sheet.',
    insideTrialBalanceTrap: 'Always adjust Purchases (Trading Dr) and Capital (B/S Liability).',
    exampleCalc: 'Goods taken ₹400 -> Less from Purchases (Trading Dr) & Less from Capital (B/S Liability).',
  },
];

export const ACCOUNTING_EQUATION_PROBLEMS: AccountingEquationProblem[] = [
  { id: 'eq-a', label: '(a)', assets: 110000, liabilities: 33800, capital: null, missingField: 'capital', correctAnswer: 76200, formulaUsed: 'Capital = Assets - Liabilities (1,10,000 - 33,800)' },
  { id: 'eq-b', label: '(b)', assets: null, liabilities: 34400, capital: 68800, missingField: 'assets', correctAnswer: 103200, formulaUsed: 'Assets = Liabilities + Capital (34,400 + 68,800)' },
  { id: 'eq-c', label: '(c)', assets: 72200, liabilities: null, capital: 57000, missingField: 'liabilities', correctAnswer: 15200, formulaUsed: 'Liabilities = Assets - Capital (72,200 - 57,000)' },
  { id: 'eq-d', label: '(d)', assets: 239000, liabilities: 30800, capital: null, missingField: 'capital', correctAnswer: 208200, formulaUsed: 'Capital = Assets - Liabilities (2,39,000 - 30,800)' },
  { id: 'eq-e', label: '(e)', assets: 176000, liabilities: null, capital: 124000, missingField: 'liabilities', correctAnswer: 52000, formulaUsed: 'Liabilities = Assets - Capital (1,76,000 - 1,24,000)' },
  { id: 'eq-f', label: '(f)', assets: null, liabilities: 98000, capital: 220000, missingField: 'assets', correctAnswer: 318000, formulaUsed: 'Assets = Liabilities + Capital (98,000 + 2,20,000)' },
];
