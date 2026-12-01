// ============================================================================
// 1. TRIAL BALANCE INTERACTIVE PROBLEMS (Slides 168-175 + Custom Builder)
// ============================================================================

export type SideChoice = 'Dr' | 'Cr';
export type NatureTag = 'Debtor / Asset' | 'Creditor / Liability' | 'Capital / Drawings' | 'Expense / Loss' | 'Income / Gain';

export interface TrialBalanceItem {
  id: string;
  particular: string;
  amount: number;
  correctSide: SideChoice;
  nature: NatureTag;
  reason: string;
  givenWrongSide?: SideChoice; // Used for Redraft Incorrect Trial Balance problem (Slide 173)
}

export interface TrialBalanceDataset {
  id: string;
  title: string;
  subtitle: string;
  slideRef: string;
  hasSuspense?: boolean;
  suspenseNote?: string;
  items: TrialBalanceItem[];
}

export const TRIAL_BALANCE_DATASETS: TrialBalanceDataset[] = [
  {
    id: 'tb-standard-168',
    title: 'Standard Trial Balance (18 Particulars)',
    subtitle: 'Classic Sem 1 problem covering Drawings, Sundry Debtors, Sundry Creditors, Returns & Discounts. Expected tally: ₹1,25,400.',
    slideRef: 'Slide 168–169',
    items: [
      { id: '1', particular: 'Drawings', amount: 1250, correctSide: 'Dr', nature: 'Capital / Drawings', reason: 'Personal withdrawal reduces Capital -> Debit balance.' },
      { id: '2', particular: 'Furniture', amount: 2800, correctSide: 'Dr', nature: 'Debtor / Asset', reason: 'Fixed Asset -> Debit balance.' },
      { id: '3', particular: 'Machinery', amount: 19000, correctSide: 'Dr', nature: 'Debtor / Asset', reason: 'Fixed Asset -> Debit balance.' },
      { id: '4', particular: 'Typewriter', amount: 2980, correctSide: 'Dr', nature: 'Debtor / Asset', reason: 'Office Equipment (Asset) -> Debit balance.' },
      { id: '5', particular: 'Sundry Debtors', amount: 2720, correctSide: 'Dr', nature: 'Debtor / Asset', reason: 'Debtors owe money to the business (Current Asset) -> Debit.' },
      { id: '6', particular: 'Sundry Creditors', amount: 10050, correctSide: 'Cr', nature: 'Creditor / Liability', reason: 'Creditors are owed money by the business (Current Liability) -> Credit.' },
      { id: '7', particular: 'Purchases', amount: 17200, correctSide: 'Dr', nature: 'Expense / Loss', reason: 'Goods purchased (cost/goods come in) -> Debit.' },
      { id: '8', particular: 'Sales', amount: 14150, correctSide: 'Cr', nature: 'Income / Gain', reason: 'Revenue from sale of goods -> Credit.' },
      { id: '9', particular: 'Purchases Returns', amount: 450, correctSide: 'Cr', nature: 'Income / Gain', reason: 'Return outwards reduces Purchases (goods go out) -> Credit.' },
      { id: '10', particular: 'Sales Returns', amount: 700, correctSide: 'Dr', nature: 'Expense / Loss', reason: 'Return inwards reduces Sales (goods come in) -> Debit.' },
      { id: '11', particular: 'Commission (Cr)', amount: 370, correctSide: 'Cr', nature: 'Income / Gain', reason: 'Commission received is an income -> Credit.' },
      { id: '12', particular: 'Salaries and Wages', amount: 2400, correctSide: 'Dr', nature: 'Expense / Loss', reason: 'Operating expense -> Debit.' },
      { id: '13', particular: 'Rent', amount: 250, correctSide: 'Dr', nature: 'Expense / Loss', reason: 'Office expense -> Debit.' },
      { id: '14', particular: 'Discount Allowed', amount: 230, correctSide: 'Dr', nature: 'Expense / Loss', reason: 'Expense/loss allowed to debtors -> Debit.' },
      { id: '15', particular: 'Discount Received', amount: 380, correctSide: 'Cr', nature: 'Income / Gain', reason: 'Income/gain received from creditors -> Credit.' },
      { id: '16', particular: 'Cash in Hand', amount: 4720, correctSide: 'Dr', nature: 'Debtor / Asset', reason: 'Liquid Asset -> Debit.' },
      { id: '17', particular: 'Cash at Bank', amount: 71150, correctSide: 'Dr', nature: 'Debtor / Asset', reason: 'Liquid Asset -> Debit.' },
      { id: '18', particular: 'Capital', amount: 100000, correctSide: 'Cr', nature: 'Capital / Drawings', reason: 'Owner\'s equity is a Liability to the business -> Credit.' },
    ],
  },
  {
    id: 'tb-jayaram-170',
    title: 'Books of Jayaram (Unsolved Class Exercise)',
    subtitle: '21 particulars as on 30th April 2022 including Duty, Carriage Inward/Outward & Returns. Expected tally: ₹7,84,500.',
    slideRef: 'Slide 170',
    items: [
      { id: 'j1', particular: 'Capital', amount: 100000, correctSide: 'Cr', nature: 'Capital / Drawings', reason: 'Owner\'s capital -> Credit balance.' },
      { id: 'j2', particular: 'Drawings', amount: 25000, correctSide: 'Dr', nature: 'Capital / Drawings', reason: 'Drawings reduce capital -> Debit balance.' },
      { id: 'j3', particular: 'Purchases', amount: 450000, correctSide: 'Dr', nature: 'Expense / Loss', reason: 'Goods purchased -> Debit.' },
      { id: 'j4', particular: 'Sales', amount: 650000, correctSide: 'Cr', nature: 'Income / Gain', reason: 'Sales revenue -> Credit.' },
      { id: 'j5', particular: 'Duty on Purchases', amount: 10000, correctSide: 'Dr', nature: 'Expense / Loss', reason: 'Direct purchase expense -> Debit.' },
      { id: 'j6', particular: 'Return Inwards (Sales Returns)', amount: 3500, correctSide: 'Dr', nature: 'Expense / Loss', reason: 'Goods returned by customers -> Debit.' },
      { id: 'j7', particular: 'Stock (Opening)', amount: 55000, correctSide: 'Dr', nature: 'Debtor / Asset', reason: 'Opening inventory -> Debit.' },
      { id: 'j8', particular: 'Motor Van', amount: 30000, correctSide: 'Dr', nature: 'Debtor / Asset', reason: 'Fixed Asset -> Debit.' },
      { id: 'j9', particular: 'Salaries and Wages', amount: 25000, correctSide: 'Dr', nature: 'Expense / Loss', reason: 'Expense -> Debit.' },
      { id: 'j10', particular: 'Sundry Debtors', amount: 40000, correctSide: 'Dr', nature: 'Debtor / Asset', reason: 'Customers owing money (Asset) -> Debit.' },
      { id: 'j11', particular: 'Sundry Creditors', amount: 30000, correctSide: 'Cr', nature: 'Creditor / Liability', reason: 'Suppliers owed money (Liability) -> Credit.' },
      { id: 'j12', particular: 'Land', amount: 102000, correctSide: 'Dr', nature: 'Debtor / Asset', reason: 'Fixed Asset -> Debit.' },
      { id: 'j13', particular: 'Furniture', amount: 5000, correctSide: 'Dr', nature: 'Debtor / Asset', reason: 'Fixed Asset -> Debit.' },
      { id: 'j14', particular: 'Carriage Inward', amount: 5500, correctSide: 'Dr', nature: 'Expense / Loss', reason: 'Direct expense -> Debit.' },
      { id: 'j15', particular: 'Carriage Outward', amount: 4000, correctSide: 'Dr', nature: 'Expense / Loss', reason: 'Indirect selling expense -> Debit.' },
      { id: 'j16', particular: 'Cash in Hand', amount: 12500, correctSide: 'Dr', nature: 'Debtor / Asset', reason: 'Current Asset -> Debit.' },
      { id: 'j17', particular: 'Cash at Bank', amount: 2500, correctSide: 'Dr', nature: 'Debtor / Asset', reason: 'Current Asset -> Debit.' },
      { id: 'j18', particular: 'Return Outwards (Purchase Returns)', amount: 4500, correctSide: 'Cr', nature: 'Income / Gain', reason: 'Goods returned to suppliers -> Credit.' },
      { id: 'j19', particular: 'Rent', amount: 10000, correctSide: 'Dr', nature: 'Expense / Loss', reason: 'Expense -> Debit.' },
      { id: 'j20', particular: 'Taxes', amount: 1500, correctSide: 'Dr', nature: 'Expense / Loss', reason: 'Expense -> Debit.' },
      { id: 'j21', particular: 'Insurance', amount: 3000, correctSide: 'Dr', nature: 'Expense / Loss', reason: 'Expense -> Debit.' },
    ],
  },
  {
    id: 'tb-suspense-171',
    title: 'Trial Balance with Suspense Account',
    subtitle: 'Notice the intentional mismatch! Even when all 10 accounts are placed correctly, Cr exceeds Dr by ₹1,600 -> Suspense A/c (Dr).',
    slideRef: 'Slide 171–172',
    hasSuspense: true,
    suspenseNote: 'Credit side (₹58,500) exceeds Debit side (₹56,900) by ₹1,600. Transfer ₹1,600 to Suspense Account (Debit) temporarily so both sides equal ₹58,500.',
    items: [
      { id: 's1', particular: 'Cash', amount: 12200, correctSide: 'Dr', nature: 'Debtor / Asset', reason: 'Asset -> Debit.' },
      { id: 's2', particular: 'Capital', amount: 45000, correctSide: 'Cr', nature: 'Capital / Drawings', reason: 'Liability to owner -> Credit.' },
      { id: 's3', particular: 'Bank', amount: 14000, correctSide: 'Dr', nature: 'Debtor / Asset', reason: 'Asset -> Debit.' },
      { id: 's4', particular: 'Purchases', amount: 22000, correctSide: 'Dr', nature: 'Expense / Loss', reason: 'Goods bought -> Debit.' },
      { id: 's5', particular: 'Sales', amount: 12500, correctSide: 'Cr', nature: 'Income / Gain', reason: 'Revenue -> Credit.' },
      { id: 's6', particular: 'Furniture', amount: 5000, correctSide: 'Dr', nature: 'Debtor / Asset', reason: 'Fixed Asset -> Debit.' },
      { id: 's7', particular: 'Return Inward', amount: 200, correctSide: 'Dr', nature: 'Expense / Loss', reason: 'Sales returns -> Debit.' },
      { id: 's8', particular: 'Returns Outward', amount: 1000, correctSide: 'Cr', nature: 'Income / Gain', reason: 'Purchase returns -> Credit.' },
      { id: 's9', particular: 'Drawings', amount: 1000, correctSide: 'Dr', nature: 'Capital / Drawings', reason: 'Personal withdrawals -> Debit.' },
      { id: 's10', particular: 'Salaries', amount: 2500, correctSide: 'Dr', nature: 'Expense / Loss', reason: 'Expense -> Debit.' },
    ],
  },
  {
    id: 'tb-redraft-173',
    title: 'Redraft the Inexperienced Accountant\'s Trial Balance',
    subtitle: 'An inexperienced accountant put Creditors, Bank Overdraft & Sales on Dr and Debtors, Furniture & Purchases on Cr! Fix all 21 rows to tally at ₹20,050.',
    slideRef: 'Slide 173–175',
    items: [
      { id: 'r1', particular: 'Opening Stock', amount: 2000, correctSide: 'Dr', givenWrongSide: 'Dr', nature: 'Debtor / Asset', reason: 'Opening stock -> Debit.' },
      { id: 'r2', particular: 'Machinery', amount: 1500, correctSide: 'Dr', givenWrongSide: 'Dr', nature: 'Debtor / Asset', reason: 'Fixed Asset -> Debit.' },
      { id: 'r3', particular: 'Creditors', amount: 500, correctSide: 'Cr', givenWrongSide: 'Dr', nature: 'Creditor / Liability', reason: 'Misplaced on Dr! Creditors are a Liability -> Credit.' },
      { id: 'r4', particular: 'Bank Overdraft', amount: 600, correctSide: 'Cr', givenWrongSide: 'Dr', nature: 'Creditor / Liability', reason: 'Misplaced on Dr! Bank Overdraft is a short-term Liability -> Credit.' },
      { id: 'r5', particular: 'Discount Allowed', amount: 30, correctSide: 'Dr', givenWrongSide: 'Dr', nature: 'Expense / Loss', reason: 'Expense -> Debit.' },
      { id: 'r6', particular: 'Sales', amount: 13000, correctSide: 'Cr', givenWrongSide: 'Dr', nature: 'Income / Gain', reason: 'Misplaced on Dr! Sales is Revenue -> Credit.' },
      { id: 'r7', particular: 'Loan from Sathya', amount: 800, correctSide: 'Cr', givenWrongSide: 'Dr', nature: 'Creditor / Liability', reason: 'Misplaced on Dr! Loan taken is a Liability -> Credit.' },
      { id: 'r8', particular: 'Carriage Inwards', amount: 90, correctSide: 'Dr', givenWrongSide: 'Dr', nature: 'Expense / Loss', reason: 'Direct expense -> Debit.' },
      { id: 'r9', particular: 'Investments', amount: 1000, correctSide: 'Dr', givenWrongSide: 'Dr', nature: 'Debtor / Asset', reason: 'Asset -> Debit.' },
      { id: 'r10', particular: 'Return Inwards', amount: 300, correctSide: 'Dr', givenWrongSide: 'Dr', nature: 'Expense / Loss', reason: 'Sales Returns -> Debit.' },
      { id: 'r11', particular: 'Return Outwards', amount: 100, correctSide: 'Cr', givenWrongSide: 'Dr', nature: 'Income / Gain', reason: 'Misplaced on Dr! Purchase Returns -> Credit.' },
      { id: 'r12', particular: 'Insurance Premium', amount: 100, correctSide: 'Dr', givenWrongSide: 'Dr', nature: 'Expense / Loss', reason: 'Expense -> Debit.' },
      { id: 'r13', particular: 'Interest on Loan', amount: 30, correctSide: 'Dr', givenWrongSide: 'Dr', nature: 'Expense / Loss', reason: 'Interest expense paid on loan -> Debit.' },
      { id: 'r14', particular: 'Capital', amount: 5000, correctSide: 'Cr', givenWrongSide: 'Cr', nature: 'Capital / Drawings', reason: 'Owner\'s Capital -> Credit.' },
      { id: 'r15', particular: 'Furniture', amount: 4000, correctSide: 'Dr', givenWrongSide: 'Cr', nature: 'Debtor / Asset', reason: 'Misplaced on Cr! Furniture is a Fixed Asset -> Debit.' },
      { id: 'r16', particular: 'Debtors', amount: 1000, correctSide: 'Dr', givenWrongSide: 'Cr', nature: 'Debtor / Asset', reason: 'Misplaced on Cr! Debtors are a Current Asset -> Debit.' },
      { id: 'r17', particular: 'Purchases', amount: 8000, correctSide: 'Dr', givenWrongSide: 'Cr', nature: 'Expense / Loss', reason: 'Misplaced on Cr! Purchases -> Debit.' },
      { id: 'r18', particular: 'Salaries', amount: 1100, correctSide: 'Dr', givenWrongSide: 'Cr', nature: 'Expense / Loss', reason: 'Misplaced on Cr! Salaries is an Expense -> Debit.' },
      { id: 'r19', particular: 'Interest on Investments', amount: 50, correctSide: 'Cr', givenWrongSide: 'Cr', nature: 'Income / Gain', reason: 'Income earned on investments -> Credit.' },
      { id: 'r20', particular: 'Advertising', amount: 400, correctSide: 'Dr', givenWrongSide: 'Cr', nature: 'Expense / Loss', reason: 'Misplaced on Cr! Advertising is an Expense -> Debit.' },
      { id: 'r21', particular: 'Drawings', amount: 500, correctSide: 'Dr', givenWrongSide: 'Cr', nature: 'Capital / Drawings', reason: 'Misplaced on Cr! Drawings -> Debit.' },
    ],
  },
];

export const CUSTOM_PARTICULARS_BANK: Omit<TrialBalanceItem, 'id' | 'amount'>[] = [
  { particular: 'Sundry Debtors', correctSide: 'Dr', nature: 'Debtor / Asset', reason: 'Customers who owe money to the business (Asset) -> Debit.' },
  { particular: 'Sundry Creditors', correctSide: 'Cr', nature: 'Creditor / Liability', reason: 'Suppliers to whom business owes money (Liability) -> Credit.' },
  { particular: 'Capital', correctSide: 'Cr', nature: 'Capital / Drawings', reason: 'Owner\'s equity (Liability to business) -> Credit.' },
  { particular: 'Drawings', correctSide: 'Dr', nature: 'Capital / Drawings', reason: 'Personal withdrawal by owner -> Debit.' },
  { particular: 'Purchases', correctSide: 'Dr', nature: 'Expense / Loss', reason: 'Goods bought for resale -> Debit.' },
  { particular: 'Sales', correctSide: 'Cr', nature: 'Income / Gain', reason: 'Revenue earned from selling goods -> Credit.' },
  { particular: 'Purchase Returns (Return Outwards)', correctSide: 'Cr', nature: 'Income / Gain', reason: 'Reduces Purchases -> Credit.' },
  { particular: 'Sales Returns (Return Inwards)', correctSide: 'Dr', nature: 'Expense / Loss', reason: 'Reduces Sales -> Debit.' },
  { particular: 'Cash in Hand', correctSide: 'Dr', nature: 'Debtor / Asset', reason: 'Liquid Asset -> Debit.' },
  { particular: 'Bank Overdraft', correctSide: 'Cr', nature: 'Creditor / Liability', reason: 'Short-term bank liability -> Credit.' },
  { particular: 'Bills Receivable', correctSide: 'Dr', nature: 'Debtor / Asset', reason: 'Receivable Asset from debtors -> Debit.' },
  { particular: 'Bills Payable', correctSide: 'Cr', nature: 'Creditor / Liability', reason: 'Payable Liability to creditors -> Credit.' },
  { particular: 'Plant and Machinery', correctSide: 'Dr', nature: 'Debtor / Asset', reason: 'Fixed Asset -> Debit.' },
  { particular: 'Land and Building', correctSide: 'Dr', nature: 'Debtor / Asset', reason: 'Fixed Asset -> Debit.' },
  { particular: 'Salaries & Wages', correctSide: 'Dr', nature: 'Expense / Loss', reason: 'Business Expense -> Debit.' },
  { particular: 'Discount Allowed', correctSide: 'Dr', nature: 'Expense / Loss', reason: 'Expense / Loss -> Debit.' },
  { particular: 'Discount Received', correctSide: 'Cr', nature: 'Income / Gain', reason: 'Income / Gain -> Credit.' },
  { particular: 'Outstanding Expenses', correctSide: 'Cr', nature: 'Creditor / Liability', reason: 'Unpaid expense liability -> Credit.' },
  { particular: 'Prepaid Expenses', correctSide: 'Dr', nature: 'Debtor / Asset', reason: 'Advance paid expense (Current Asset) -> Debit.' },
  { particular: 'Reserves & Reserve Fund', correctSide: 'Cr', nature: 'Capital / Reserve' as NatureTag, reason: 'Reserves always have a Credit balance.' },
  { particular: 'Loan from Bank', correctSide: 'Cr', nature: 'Creditor / Liability', reason: 'Long-term Liability -> Credit.' },
  { particular: 'Goodwill', correctSide: 'Dr', nature: 'Debtor / Asset', reason: 'Intangible Asset -> Debit.' },
];

// ============================================================================
// 2. ACCOUNT CLASSIFICATION PRACTICE (Slides 88-91)
// ============================================================================

export type AccountClass = 'Personal' | 'Real' | 'Nominal' | 'Valuation';

export interface AccountClassificationItem {
  id: string;
  name: string;
  correctClass: AccountClass;
  normalBalance: SideChoice;
  explanation: string;
  setLabel: 'Set 1 (Slides 88–89)' | 'Set 2 (Slides 90–91)';
}

export const ACCOUNT_CLASSIFICATION_ITEMS: AccountClassificationItem[] = [
  // Set 1: Slides 88-89
  { id: 'ac1', name: 'Salaries', correctClass: 'Nominal', normalBalance: 'Dr', explanation: 'Expense incurred -> Nominal Account (Dr).', setLabel: 'Set 1 (Slides 88–89)' },
  { id: 'ac2', name: 'Wages', correctClass: 'Nominal', normalBalance: 'Dr', explanation: 'Direct labour expense -> Nominal Account (Dr).', setLabel: 'Set 1 (Slides 88–89)' },
  { id: 'ac3', name: 'Plant and Machinery', correctClass: 'Real', normalBalance: 'Dr', explanation: 'Tangible Fixed Asset -> Real Account (Dr).', setLabel: 'Set 1 (Slides 88–89)' },
  { id: 'ac4', name: 'Prakash', correctClass: 'Personal', normalBalance: 'Dr', explanation: 'Natural Person -> Personal Account (Debtor if Dr, Creditor if Cr).', setLabel: 'Set 1 (Slides 88–89)' },
  { id: 'ac5', name: 'Life Insurance Corporation of India (LIC)', correctClass: 'Personal', normalBalance: 'Cr', explanation: 'Artificial Corporate Person -> Personal Account.', setLabel: 'Set 1 (Slides 88–89)' },
  { id: 'ac6', name: 'State Bank of India (SBI)', correctClass: 'Personal', normalBalance: 'Dr', explanation: 'Artificial Banking Institution -> Personal Account.', setLabel: 'Set 1 (Slides 88–89)' },
  { id: 'ac7', name: 'Commission Received', correctClass: 'Nominal', normalBalance: 'Cr', explanation: 'Income / Gain -> Nominal Account (Cr).', setLabel: 'Set 1 (Slides 88–89)' },
  { id: 'ac8', name: 'Land and Buildings', correctClass: 'Real', normalBalance: 'Dr', explanation: 'Tangible Property -> Real Account (Dr).', setLabel: 'Set 1 (Slides 88–89)' },
  { id: 'ac9', name: 'Furniture', correctClass: 'Real', normalBalance: 'Dr', explanation: 'Tangible Asset -> Real Account (Dr).', setLabel: 'Set 1 (Slides 88–89)' },
  { id: 'ac10', name: 'Purchases', correctClass: 'Nominal', normalBalance: 'Dr', explanation: 'Classified as Nominal (Expense) in Slide 89 (also treated as Goods/Real in traditional view).', setLabel: 'Set 1 (Slides 88–89)' },
  { id: 'ac11', name: 'Provision for Doubtful Debts', correctClass: 'Valuation', normalBalance: 'Cr', explanation: 'Deducted from Sundry Debtors -> Valuation Account (Cr).', setLabel: 'Set 1 (Slides 88–89)' },
  { id: 'ac12', name: 'Patents', correctClass: 'Real', normalBalance: 'Dr', explanation: 'Intangible Asset -> Real Account (Dr).', setLabel: 'Set 1 (Slides 88–89)' },
  { id: 'ac13', name: 'Import Duty', correctClass: 'Nominal', normalBalance: 'Dr', explanation: 'Direct purchase expense -> Nominal Account (Dr).', setLabel: 'Set 1 (Slides 88–89)' },
  { id: 'ac14', name: 'Provision for Depreciation', correctClass: 'Valuation', normalBalance: 'Cr', explanation: 'Deducted from Fixed Assets -> Valuation Account (Cr).', setLabel: 'Set 1 (Slides 88–89)' },
  { id: 'ac15', name: 'Investments', correctClass: 'Real', normalBalance: 'Dr', explanation: 'Property / Financial Asset -> Real Account (Dr).', setLabel: 'Set 1 (Slides 88–89)' },
  // Set 2: Slides 90-91
  { id: 'ac16', name: 'Interest on Capital', correctClass: 'Nominal', normalBalance: 'Dr', explanation: 'Expense to the business -> Nominal Account (Dr).', setLabel: 'Set 2 (Slides 90–91)' },
  { id: 'ac17', name: 'Postage', correctClass: 'Nominal', normalBalance: 'Dr', explanation: 'Office expense -> Nominal Account (Dr).', setLabel: 'Set 2 (Slides 90–91)' },
  { id: 'ac18', name: 'Drawings', correctClass: 'Personal', normalBalance: 'Dr', explanation: 'Represents the proprietor -> Personal Account (Dr).', setLabel: 'Set 2 (Slides 90–91)' },
  { id: 'ac19', name: 'Depreciation', correctClass: 'Nominal', normalBalance: 'Dr', explanation: 'Loss / wear & tear expense -> Nominal Account (Dr).', setLabel: 'Set 2 (Slides 90–91)' },
  { id: 'ac20', name: 'Miscellaneous Expenses', correctClass: 'Nominal', normalBalance: 'Dr', explanation: 'General business expense -> Nominal Account (Dr).', setLabel: 'Set 2 (Slides 90–91)' },
  { id: 'ac21', name: 'Cash', correctClass: 'Real', normalBalance: 'Dr', explanation: 'Tangible liquid asset -> Real Account (Dr).', setLabel: 'Set 2 (Slides 90–91)' },
  { id: 'ac22', name: 'Carriage', correctClass: 'Nominal', normalBalance: 'Dr', explanation: 'Transport expense -> Nominal Account (Dr).', setLabel: 'Set 2 (Slides 90–91)' },
  { id: 'ac23', name: 'Capital', correctClass: 'Personal', normalBalance: 'Cr', explanation: 'Represents the proprietor\'s claim -> Personal Account (Cr).', setLabel: 'Set 2 (Slides 90–91)' },
  { id: 'ac24', name: 'Prepaid Expenses (Note: Slide 91)', correctClass: 'Personal', normalBalance: 'Dr', explanation: 'Representative Personal Account (Slide 91 lists Nominal in error; standard GAAP treats Prepaid/Outstanding as Representative Personal -> Dr Asset).', setLabel: 'Set 2 (Slides 90–91)' },
];

// ============================================================================
// 3. CASH BOOK & SUBSIDIARY BOOKS INTERACTIVE PROBLEMS (Slides 145-161)
// ============================================================================

export interface CashBookEntry {
  id: string;
  date: string;
  description: string;
  ledgerName: string;
  amount: number;
  correctSide: 'Dr' | 'Cr';
  reason: string;
}

export interface CashBookProblem {
  id: string;
  title: string;
  slideRef: string;
  entries: CashBookEntry[];
}

export const CASH_BOOK_PROBLEMS: CashBookProblem[] = [
  {
    id: 'cb-159',
    title: 'Single Column Cash Book — Jan 2015 (Worked Example)',
    slideRef: 'Slides 159–160',
    entries: [
      { id: 'c1', date: 'Jan 1', description: 'Cash balance (Opening)', ledgerName: 'Balance b/d', amount: 20000, correctSide: 'Dr', reason: 'Opening cash balance is always Debit ("To Balance b/d").' },
      { id: 'c2', date: 'Jan 3', description: 'Purchased goods from Hari for cash', ledgerName: 'Purchases', amount: 5000, correctSide: 'Cr', reason: 'Cash paid out -> Credit ("By Purchases").' },
      { id: 'c3', date: 'Jan 4', description: 'Sold goods for cash', ledgerName: 'Sales', amount: 4000, correctSide: 'Dr', reason: 'Cash received -> Debit ("To Sales").' },
      { id: 'c4', date: 'Jan 8', description: 'Rent paid to landlord', ledgerName: 'Rent', amount: 2000, correctSide: 'Cr', reason: 'Cash outflow -> Credit ("By Rent").' },
      { id: 'c5', date: 'Jan 19', description: 'Commission received', ledgerName: 'Commission', amount: 1000, correctSide: 'Dr', reason: 'Cash inflow -> Debit ("To Commission").' },
      { id: 'c6', date: 'Jan 22', description: 'Furniture purchased for office use', ledgerName: 'Furniture', amount: 3000, correctSide: 'Cr', reason: 'Cash paid for asset -> Credit ("By Furniture").' },
      { id: 'c7', date: 'Jan 26', description: 'Salesman travelling expenses', ledgerName: 'Travelling Expenses', amount: 500, correctSide: 'Cr', reason: 'Cash expense paid -> Credit ("By Travelling Expenses").' },
      { id: 'c8', date: 'Jan 28', description: 'Cash sales', ledgerName: 'Sales', amount: 1500, correctSide: 'Dr', reason: 'Cash inflow -> Debit ("To Sales").' },
      { id: 'c9', date: 'Jan 29', description: 'Cash purchases', ledgerName: 'Purchases', amount: 8000, correctSide: 'Cr', reason: 'Cash outflow -> Credit ("By Purchases").' },
      { id: 'c10', date: 'Jan 30', description: 'Commission paid', ledgerName: 'Commission', amount: 200, correctSide: 'Cr', reason: 'Cash outflow -> Credit ("By Commission").' },
      { id: 'c11', date: 'Jan 31', description: 'Goods sold for cash', ledgerName: 'Sales', amount: 6000, correctSide: 'Dr', reason: 'Cash inflow -> Debit ("To Sales").' },
    ],
  },
  {
    id: 'cb-161',
    title: 'Single Column Cash Book — Aug 2014 (Unsolved Exercise)',
    slideRef: 'Slide 161',
    entries: [
      { id: 'u1', date: 'Aug 1', description: 'Commenced business with cash', ledgerName: 'Capital', amount: 10000, correctSide: 'Dr', reason: 'Cash brought in as capital -> Debit ("To Capital").' },
      { id: 'u2', date: 'Aug 5', description: 'Purchased goods for cash', ledgerName: 'Purchases', amount: 4000, correctSide: 'Cr', reason: 'Cash paid -> Credit ("By Purchases").' },
      { id: 'u3', date: 'Aug 6', description: 'Paid office rent', ledgerName: 'Office Rent', amount: 200, correctSide: 'Cr', reason: 'Cash paid -> Credit ("By Office Rent").' },
      { id: 'u4', date: 'Aug 7', description: 'Sold goods for cash', ledgerName: 'Sales', amount: 3000, correctSide: 'Dr', reason: 'Cash received -> Debit ("To Sales").' },
      { id: 'u5', date: 'Aug 10', description: 'Paid for stationery purchased', ledgerName: 'Stationery', amount: 100, correctSide: 'Cr', reason: 'Cash paid -> Credit ("By Stationery").' },
      { id: 'u6', date: 'Aug 12', description: 'Bought office furniture', ledgerName: 'Office Furniture', amount: 700, correctSide: 'Cr', reason: 'Cash paid for furniture -> Credit ("By Office Furniture").' },
      { id: 'u7', date: 'Aug 18', description: 'Received from Jamunalal', ledgerName: 'Jamunalal', amount: 1500, correctSide: 'Dr', reason: 'Cash received from debtor -> Debit ("To Jamunalal").' },
      { id: 'u8', date: 'Aug 19', description: 'Paid to Ratnam on account', ledgerName: 'Ratnam', amount: 1150, correctSide: 'Cr', reason: 'Cash paid to creditor -> Credit ("By Ratnam").' },
      { id: 'u9', date: 'Aug 26', description: 'Cash sales', ledgerName: 'Sales', amount: 2000, correctSide: 'Dr', reason: 'Cash received -> Debit ("To Sales").' },
      { id: 'u10', date: 'Aug 31', description: 'Paid petty expenses', ledgerName: 'Petty Expenses', amount: 50, correctSide: 'Cr', reason: 'Cash paid -> Credit ("By Petty Expenses").' },
      { id: 'u11', date: 'Aug 31', description: 'Cash purchases', ledgerName: 'Purchases', amount: 2400, correctSide: 'Cr', reason: 'Cash paid -> Credit ("By Purchases").' },
    ],
  },
];

export type SubsidiaryBookType = 'Purchase Book' | 'Sales Book' | 'Purchase Returns' | 'Sales Returns' | 'Excluded (Cash Book)';

export interface SubsidiaryTransaction {
  id: string;
  date: string;
  description: string;
  party: string;
  netAmount: number;
  correctBook: SubsidiaryBookType;
  reason: string;
}

export const SUBSIDIARY_BOOK_PROBLEM: SubsidiaryTransaction[] = [
  { id: 'sb1', date: 'Jan 1', description: 'Purchased goods from Patil for ₹1,00,000 less 10% trade discount', party: 'Patil (Net after 10% TD)', netAmount: 90000, correctBook: 'Purchase Book', reason: 'Credit purchase of goods; Trade discount (₹10,000) is deducted directly -> ₹90,000.' },
  { id: 'sb2', date: 'Jan 3', description: 'Sold goods to Ramesh for ₹20,000', party: 'Ramesh', netAmount: 20000, correctBook: 'Sales Book', reason: 'Credit sale of goods to customer (Debtor).' },
  { id: 'sb3', date: 'Jan 10', description: 'Siva sent goods for ₹80,000', party: 'Siva', netAmount: 80000, correctBook: 'Purchase Book', reason: 'Supplier sent goods to us on credit -> Purchase Book.' },
  { id: 'sb4', date: 'Jan 13', description: 'Goods returned to Patil ₹10,000', party: 'Patil', netAmount: 10000, correctBook: 'Purchase Returns', reason: 'Goods returned TO supplier -> Purchase Returns Book (Debit Note).' },
  { id: 'sb5', date: 'Jan 16', description: 'Goods returned by Prasad ₹350', party: 'Prasad', netAmount: 350, correctBook: 'Sales Returns', reason: 'Goods returned BY customer -> Sales Returns Book (Credit Note).' },
  { id: 'sb6', date: 'Jan 19', description: 'Sold goods to Anupam for ₹24,000', party: 'Anupam', netAmount: 24000, correctBook: 'Sales Book', reason: 'Credit sale of goods -> Sales Book.' },
  { id: 'sb7', date: 'Jan 24', description: 'Sent goods to Amar ₹12,000', party: 'Amar', netAmount: 12000, correctBook: 'Sales Book', reason: 'We sent goods on credit -> Sales Book.' },
  { id: 'sb8', date: 'Jan 26', description: 'Purchased goods from Sitharam for CASH ₹600', party: 'Cash Deal', netAmount: 600, correctBook: 'Excluded (Cash Book)', reason: 'EXAM TRAP! Cash purchases are strictly excluded from Purchase Book — goes to Cash Book.' },
  { id: 'sb9', date: 'Jan 31', description: 'Sold goods to Rahul for ₹16,000', party: 'Rahul', netAmount: 16000, correctBook: 'Sales Book', reason: 'Credit sale of goods -> Sales Book.' },
];

// ============================================================================
// 4. JOURNAL ENTRY INTERACTIVE DRILL (Slides 100-118)
// ============================================================================

export interface JournalDrillItem {
  id: string;
  date: string;
  transaction: string;
  amount: number;
  correctDebit: string;
  correctCredit: string;
  debitOptions: string[];
  creditOptions: string[];
  narration: string;
  ruleExplanation: string;
}

export const JOURNAL_DRILL_ITEMS: JournalDrillItem[] = [
  {
    id: 'jd1',
    date: 'Mar 1',
    transaction: 'Mohan commenced business with cash ₹10,000',
    amount: 10000,
    correctDebit: 'Cash A/c',
    correctCredit: 'Capital A/c',
    debitOptions: ['Cash A/c', 'Mohan A/c', 'Capital A/c'],
    creditOptions: ['Capital A/c', 'Cash A/c', 'Sales A/c'],
    narration: '(Being cash brought in as capital)',
    ruleExplanation: 'Cash comes in (Real -> Dr); Capital is Owner\'s Personal A/c giving benefit (Personal -> Cr).',
  },
  {
    id: 'jd2',
    date: 'Mar 6',
    transaction: 'Sold goods to Praveen on credit ₹3,000',
    amount: 3000,
    correctDebit: 'Praveen A/c',
    correctCredit: 'Sales A/c',
    debitOptions: ['Praveen A/c', 'Cash A/c', 'Sales A/c'],
    creditOptions: ['Sales A/c', 'Praveen A/c', 'Purchases A/c'],
    narration: '(Being goods sold to Praveen on credit)',
    ruleExplanation: 'Praveen is the receiver/Debtor (Personal -> Dr); Goods go out as Sales (Cr).',
  },
  {
    id: 'jd3',
    date: 'Mar 12',
    transaction: 'Purchased furniture from Michael & Co. on credit ₹10,000',
    amount: 10000,
    correctDebit: 'Furniture A/c',
    correctCredit: 'Michael & Co. A/c',
    debitOptions: ['Furniture A/c', 'Purchases A/c', 'Michael & Co. A/c'],
    creditOptions: ['Michael & Co. A/c', 'Cash A/c', 'Furniture A/c'],
    narration: '(Being furniture purchased from Michael & Co. on credit)',
    ruleExplanation: 'Asset purchased -> Debit Asset (Furniture A/c), NEVER Purchases! Michael & Co. is Creditor/Giver -> Cr.',
  },
  {
    id: 'jd4',
    date: 'Mar 20',
    transaction: 'Goods withdrawn by Dinakar (proprietor) for personal use ₹2,500',
    amount: 2500,
    correctDebit: 'Drawings A/c',
    correctCredit: 'Purchases A/c',
    debitOptions: ['Drawings A/c', 'Capital A/c', 'Sales A/c'],
    creditOptions: ['Purchases A/c', 'Cash A/c', 'Capital A/c'],
    narration: '(Being goods withdrawn for personal use)',
    ruleExplanation: 'Proprietor receives benefit (Drawings Dr); Goods at cost reduce Purchases (Cr).',
  },
  {
    id: 'jd5',
    date: 'Mar 31',
    transaction: 'Paid Income Tax through cheque ₹2,000 (Slide 115)',
    amount: 2000,
    correctDebit: 'Drawings A/c',
    correctCredit: 'Bank A/c',
    debitOptions: ['Drawings A/c', 'Income Tax Expense A/c', 'Bank A/c'],
    creditOptions: ['Bank A/c', 'Cash A/c', 'Capital A/c'],
    narration: '(Being proprietor\'s income tax paid via cheque)',
    ruleExplanation: 'Income Tax of a sole proprietor is a personal expense -> Drawings A/c Dr To Bank A/c.',
  },
  {
    id: 'jd6',
    date: 'Mar 4',
    transaction: 'Plant installation expenses paid in cash ₹5,000 (Slide 108)',
    amount: 5000,
    correctDebit: 'Plant A/c',
    correctCredit: 'Cash A/c',
    debitOptions: ['Plant A/c', 'Installation Expenses A/c', 'Wages A/c'],
    creditOptions: ['Cash A/c', 'Bank A/c', 'Plant A/c'],
    narration: '(Being capital expenditure on plant installation capitalized)',
    ruleExplanation: 'Installation cost is Capital Expenditure added to the asset cost -> Plant A/c Dr To Cash A/c.',
  },
  {
    id: 'jd7',
    date: 'Jan 31',
    transaction: 'Rent paid by cheque ₹5,000 (Slide 102)',
    amount: 5000,
    correctDebit: 'Rent A/c',
    correctCredit: 'Bank A/c',
    debitOptions: ['Rent A/c', 'Bank A/c', 'Landlord A/c'],
    creditOptions: ['Bank A/c', 'Cash A/c', 'Rent A/c'],
    narration: '(Being rent paid by cheque)',
    ruleExplanation: 'Rent is Nominal Expense (Dr); Payment by cheque reduces Bank (Personal/Giver -> Cr).',
  },
  {
    id: 'jd8',
    date: 'Mar 28',
    transaction: 'Cash paid to Balan (Creditor) ₹700',
    amount: 700,
    correctDebit: 'Balan A/c',
    correctCredit: 'Cash A/c',
    debitOptions: ['Balan A/c', 'Cash A/c', 'Purchases A/c'],
    creditOptions: ['Cash A/c', 'Balan A/c', 'Bank A/c'],
    narration: '(Being cash paid to creditor Balan)',
    ruleExplanation: 'Balan is the receiver (Personal -> Dr); Cash goes out (Real -> Cr).',
  },
];

// ============================================================================
// 5. FINAL ACCOUNTS INTERACTIVE PROBLEMS (Slides 182–221)
// ============================================================================

export type FinalAccountBucket =
  | 'Trading Dr'
  | 'Trading Cr'
  | 'P&L Dr'
  | 'P&L Cr'
  | 'B/S Liability'
  | 'B/S Asset'
  | 'Exclude';

export interface FinalAccountItem {
  id: string;
  particular: string;
  amount: number;
  correctBucket: FinalAccountBucket;
  sign?: 1 | -1; // e.g., -1 for Returns or Drawings deducted from their side!
  isAdjustmentEffect?: boolean;
  adjustmentNote?: string;
  reason: string;
}

export interface FinalAccountsProblem {
  id: string;
  title: string;
  companyName: string;
  periodLabel: string;
  slideRef: string;
  mode: 'trading-only' | 'full-final';
  adjustmentsSummary: string[];
  expectedGrossProfit: number;
  expectedNetProfit?: number;
  expectedBalanceSheetTotal?: number;
  items: FinalAccountItem[];
}

export const FINAL_ACCOUNTS_PROBLEMS: FinalAccountsProblem[] = [
  {
    id: 'fa-xyz-trading',
    title: 'XYZ Co. — Trading Account Only',
    companyName: 'XYZ Co.',
    periodLabel: 'Year ended 31st March, 2019',
    slideRef: 'Slides 182–183',
    mode: 'trading-only',
    adjustmentsSummary: ['Closing Stock valued at ₹12,000'],
    expectedGrossProfit: 14600,
    items: [
      { id: 'x1', particular: 'Opening Stock', amount: 10000, correctBucket: 'Trading Dr', reason: 'Opening stock is always on Trading Debit side.' },
      { id: 'x2', particular: 'Purchases', amount: 42500, correctBucket: 'Trading Dr', reason: 'Purchases go on Trading Debit side.' },
      { id: 'x3', particular: 'Purchase Returns (Less from Purchases)', amount: 200, correctBucket: 'Trading Dr', sign: -1, reason: 'Deducted from Purchases on Trading Debit side (Net Purchases = ₹42,300).' },
      { id: 'x4', particular: 'Wages', amount: 5000, correctBucket: 'Trading Dr', reason: 'Direct factory labour -> Trading Dr.' },
      { id: 'x5', particular: 'Manufacturing Expenses', amount: 1950, correctBucket: 'Trading Dr', reason: 'Direct manufacturing cost -> Trading Dr.' },
      { id: 'x6', particular: 'Carriage Inward', amount: 100, correctBucket: 'Trading Dr', reason: 'Direct freight on purchases -> Trading Dr.' },
      { id: 'x7', particular: 'Power', amount: 300, correctBucket: 'Trading Dr', reason: 'Direct factory power -> Trading Dr.' },
      { id: 'x8', particular: 'Freight and Duty', amount: 5000, correctBucket: 'Trading Dr', reason: 'Direct purchase cost -> Trading Dr.' },
      { id: 'x9', particular: 'Stores Consumed', amount: 200, correctBucket: 'Trading Dr', reason: 'Direct factory consumable stores -> Trading Dr.' },
      { id: 'x10', particular: 'Sales', amount: 67500, correctBucket: 'Trading Cr', reason: 'Sales revenue -> Trading Credit side.' },
      { id: 'x11', particular: 'Sales Returns (Less from Sales)', amount: 50, correctBucket: 'Trading Cr', sign: -1, reason: 'Deducted from Sales on Trading Credit side (Net Sales = ₹67,450).' },
      { id: 'x12', particular: 'Closing Stock', amount: 12000, correctBucket: 'Trading Cr', reason: 'Unsold closing inventory -> Trading Credit side.' },
    ],
  },
  {
    id: 'fa-murugan-trading',
    title: 'Mr. Murugan — Trading Account (With Exam Traps!)',
    companyName: 'Mr. Murugan',
    periodLabel: 'Year ending 30th June, 2014',
    slideRef: 'Slide 184',
    mode: 'trading-only',
    adjustmentsSummary: ['Watch out! Two indirect items ("Carriage on Sales" & "Trading/Trade Expenses") do NOT belong in Trading A/c -> choose Exclude (P&L).'],
    expectedGrossProfit: 2940,
    items: [
      { id: 'm1', particular: 'Opening Stock', amount: 5900, correctBucket: 'Trading Dr', reason: 'Opening stock -> Trading Dr.' },
      { id: 'm2', particular: 'Purchases', amount: 6200, correctBucket: 'Trading Dr', reason: 'Direct purchases -> Trading Dr.' },
      { id: 'm3', particular: 'Return Outwards (Less from Purchases)', amount: 610, correctBucket: 'Trading Dr', sign: -1, reason: 'Purchase Returns deducted from Purchases on Trading Dr.' },
      { id: 'm4', particular: 'Wages', amount: 240, correctBucket: 'Trading Dr', reason: 'Direct expense -> Trading Dr.' },
      { id: 'm5', particular: 'Carriage on Purchases', amount: 50, correctBucket: 'Trading Dr', reason: 'Carriage Inward -> Trading Dr.' },
      { id: 'm6', particular: 'Carriage on Sales (Exam Trap!)', amount: 150, correctBucket: 'Exclude', reason: 'Carriage Outward is a selling expense -> goes to P&L A/c, EXCLUDE from Trading A/c!' },
      { id: 'm7', particular: 'Trading / Trade Expenses (Exam Trap!)', amount: 140, correctBucket: 'Exclude', reason: 'Classic exam trick! "Trade Expenses" is an indirect office expense -> P&L A/c, EXCLUDE from Trading A/c (gives exact GP ₹2,940!).' },
      { id: 'm8', particular: 'Sales', amount: 6020, correctBucket: 'Trading Cr', reason: 'Sales revenue -> Trading Cr.' },
      { id: 'm9', particular: 'Return Inwards (Less from Sales)', amount: 250, correctBucket: 'Trading Cr', sign: -1, reason: 'Sales Returns deducted from Sales on Trading Cr.' },
      { id: 'm10', particular: 'Closing Stock', amount: 8950, correctBucket: 'Trading Cr', reason: 'Closing stock -> Trading Cr.' },
    ],
  },
  {
    id: 'fa-agarwal-bros',
    title: 'Mrs. Agarwal & Bros. — Full Final Accounts',
    companyName: 'Mrs. Agarwal & Bros.',
    periodLabel: 'Full Trading, P&L & Balance Sheet',
    slideRef: 'Slides 191–193',
    mode: 'full-final',
    adjustmentsSummary: ['Closing Stock ₹80,240 -> Appears TWICE: Trading Cr AND Balance Sheet Asset!'],
    expectedGrossProfit: 137040,
    expectedNetProfit: 70640,
    expectedBalanceSheetTotal: 242640,
    items: [
      { id: 'ab1', particular: 'Opening Stock', amount: 88000, correctBucket: 'Trading Dr', reason: 'Opening stock -> Trading Dr.' },
      { id: 'ab2', particular: 'Purchases', amount: 440000, correctBucket: 'Trading Dr', reason: 'Goods purchased -> Trading Dr.' },
      { id: 'ab3', particular: 'Carriage on Purchase', amount: 7200, correctBucket: 'Trading Dr', reason: 'Direct carriage inward -> Trading Dr.' },
      { id: 'ab4', particular: 'Sales', amount: 602000, correctBucket: 'Trading Cr', reason: 'Sales revenue -> Trading Cr.' },
      { id: 'ab5', particular: 'Return Inwards (Less from Sales)', amount: 10000, correctBucket: 'Trading Cr', sign: -1, reason: 'Sales returns deducted on Trading Cr (Net Sales ₹5,92,000).' },
      { id: 'ab6', particular: 'Closing Stock (Effect 1: Trading)', amount: 80240, correctBucket: 'Trading Cr', isAdjustmentEffect: true, reason: 'Adjustment Effect 1 -> Trading Credit side.' },
      { id: 'ab7', particular: 'Salaries', amount: 36000, correctBucket: 'P&L Dr', reason: 'Indirect office expense -> P&L Dr.' },
      { id: 'ab8', particular: 'Taxes and Insurance', amount: 8000, correctBucket: 'P&L Dr', reason: 'Indirect expense -> P&L Dr.' },
      { id: 'ab9', particular: 'General Expenses', amount: 16000, correctBucket: 'P&L Dr', reason: 'Indirect office expense -> P&L Dr.' },
      { id: 'ab10', particular: 'Commission Allowed', amount: 8800, correctBucket: 'P&L Dr', reason: 'Selling expense -> P&L Dr.' },
      { id: 'ab11', particular: 'Bad Debts', amount: 3200, correctBucket: 'P&L Dr', reason: 'Business loss -> P&L Dr.' },
      { id: 'ab12', particular: 'Discount (Cr)', amount: 1600, correctBucket: 'P&L Cr', reason: 'Discount received is indirect income -> P&L Cr.' },
      { id: 'ab13', particular: 'Rent from Tenants', amount: 4000, correctBucket: 'P&L Cr', reason: 'Rent received is indirect income -> P&L Cr.' },
      { id: 'ab14', particular: 'Capital', amount: 100000, correctBucket: 'B/S Liability', reason: 'Owner\'s Capital -> Balance Sheet Liabilities (Net Profit auto-added).' },
      { id: 'ab15', particular: 'Bank Overdraft', amount: 16800, correctBucket: 'B/S Liability', reason: 'Short-term bank liability -> Balance Sheet Liabilities.' },
      { id: 'ab16', particular: 'Creditors', amount: 55200, correctBucket: 'B/S Liability', reason: 'Current Liability owed to suppliers -> Balance Sheet Liabilities.' },
      { id: 'ab17', particular: 'Debtors', amount: 72000, correctBucket: 'B/S Asset', reason: 'Current Asset owed by customers -> Balance Sheet Assets.' },
      { id: 'ab18', particular: 'Furniture', amount: 10400, correctBucket: 'B/S Asset', reason: 'Fixed Asset -> Balance Sheet Assets.' },
      { id: 'ab19', particular: 'Business Premises', amount: 80000, correctBucket: 'B/S Asset', reason: 'Fixed Asset -> Balance Sheet Assets.' },
      { id: 'ab20', particular: 'Closing Stock (Effect 2: B/S)', amount: 80240, correctBucket: 'B/S Asset', isAdjustmentEffect: true, reason: 'Adjustment Effect 2 -> Balance Sheet Assets.' },
    ],
  },
  {
    id: 'fa-karthik-adj',
    title: 'Mr. Karthik — Final Accounts + 4 Adjustments',
    companyName: 'Mr. Karthik',
    periodLabel: 'Year ended 31-12-2019',
    slideRef: 'Slides 214–217',
    mode: 'full-final',
    adjustmentsSummary: [
      '1. Closing Stock ₹2,00,000 (Trading Cr & B/S Asset)',
      '2. Outstanding Wages ₹2,500 (Add to Wages in Trading Dr & B/S Liability)',
      '3. Bad Debts Reserve @ 5% on Debtors ₹60,000 = ₹3,000 (P&L Dr & Less from Debtors in B/S Asset)',
      '4. Depreciation on Plant & Machinery @ 10% on ₹3,00,000 = ₹30,000 (P&L Dr & Less from P&M in B/S Asset)',
    ],
    expectedGrossProfit: 254500,
    expectedNetProfit: 105500,
    expectedBalanceSheetTotal: 552000,
    items: [
      { id: 'k1', particular: 'Opening Stock', amount: 30000, correctBucket: 'Trading Dr', reason: 'Opening inventory -> Trading Dr.' },
      { id: 'k2', particular: 'Purchases', amount: 250000, correctBucket: 'Trading Dr', reason: 'Direct purchases -> Trading Dr.' },
      { id: 'k3', particular: 'Purchase Returns (Less)', amount: 8500, correctBucket: 'Trading Dr', sign: -1, reason: 'Deducted from Purchases on Trading Dr (Net ₹2,41,500).' },
      { id: 'k4', particular: 'Wages (TB ₹10,000 + O/S ₹2,500)', amount: 12500, correctBucket: 'Trading Dr', isAdjustmentEffect: true, reason: 'Direct wages + Outstanding wages adjustment -> Trading Dr.' },
      { id: 'k5', particular: 'Motive Power', amount: 20000, correctBucket: 'Trading Dr', reason: 'Direct factory power -> Trading Dr.' },
      { id: 'k6', particular: 'Sales', amount: 373000, correctBucket: 'Trading Cr', reason: 'Sales revenue -> Trading Cr.' },
      { id: 'k7', particular: 'Sales Returns (Less)', amount: 14500, correctBucket: 'Trading Cr', sign: -1, reason: 'Deducted from Sales on Trading Cr (Net ₹3,58,500).' },
      { id: 'k8', particular: 'Closing Stock (Effect 1)', amount: 200000, correctBucket: 'Trading Cr', isAdjustmentEffect: true, reason: 'Adjustment Effect 1 -> Trading Cr.' },
      { id: 'k9', particular: 'Salaries', amount: 80000, correctBucket: 'P&L Dr', reason: 'Indirect expense -> P&L Dr.' },
      { id: 'k10', particular: 'Commission', amount: 16000, correctBucket: 'P&L Dr', reason: 'Debit balance commission = expense -> P&L Dr.' },
      { id: 'k11', particular: 'General Expenses', amount: 20000, correctBucket: 'P&L Dr', reason: 'Indirect office expense -> P&L Dr.' },
      { id: 'k12', particular: 'Depreciation on P&M (10% of 3,00,000)', amount: 30000, correctBucket: 'P&L Dr', isAdjustmentEffect: true, reason: 'Depreciation loss -> P&L Dr.' },
      { id: 'k13', particular: 'Bad Debts Reserve (5% of 60,000)', amount: 3000, correctBucket: 'P&L Dr', isAdjustmentEffect: true, reason: 'Provision for doubtful debts -> P&L Dr.' },
      { id: 'k14', particular: 'Capital', amount: 350000, correctBucket: 'B/S Liability', reason: 'Owner\'s Capital -> B/S Liability (Net Profit auto-added).' },
      { id: 'k15', particular: 'Reserve', amount: 24000, correctBucket: 'B/S Liability', reason: 'Reserves are Credit balance -> B/S Liability.' },
      { id: 'k16', particular: 'Creditors', amount: 70000, correctBucket: 'B/S Liability', reason: 'Sundry Creditors -> B/S Liability.' },
      { id: 'k17', particular: 'Outstanding Wages (Effect 2)', amount: 2500, correctBucket: 'B/S Liability', isAdjustmentEffect: true, reason: 'Unpaid wages liability -> B/S Liability.' },
      { id: 'k18', particular: 'Plant & Machinery (Net: 3,00,000 - 30,000 Dep)', amount: 270000, correctBucket: 'B/S Asset', isAdjustmentEffect: true, reason: 'Fixed Asset shown less Depreciation -> B/S Asset.' },
      { id: 'k19', particular: 'Furniture', amount: 25000, correctBucket: 'B/S Asset', reason: 'Fixed Asset -> B/S Asset.' },
      { id: 'k20', particular: 'Debtors (Net: 60,000 - 3,000 Reserve)', amount: 57000, correctBucket: 'B/S Asset', isAdjustmentEffect: true, reason: 'Sundry Debtors shown less Bad Debts Reserve -> B/S Asset.' },
      { id: 'k21', particular: 'Closing Stock (Effect 2)', amount: 200000, correctBucket: 'B/S Asset', isAdjustmentEffect: true, reason: 'Adjustment Effect 2 -> B/S Asset.' },
    ],
  },
  {
    id: 'fa-aravind-mills',
    title: 'M/s Aravind Mills — Final Accounts + Bad Debts & Dep',
    companyName: 'M/s Aravind Mills',
    periodLabel: 'Year ending 31-12-2013',
    slideRef: 'Slides 218–220',
    mode: 'full-final',
    adjustmentsSummary: [
      '1. Closing Stock ₹30,000 (Trading Cr & B/S Asset)',
      '2. Depreciation on Buildings @ 10% on ₹2,00,000 = ₹20,000 (P&L Dr & Less from Buildings)',
      '3. Further Bad Debts ₹1,000 (Add to TB Bad Debts ₹1,000 = ₹2,000 in P&L Dr; Less ₹1,000 from Debtors ₹50,000 = ₹49,000)',
      '4. Salaries yet to be paid ₹3,000 (Add to Salaries ₹10,000 = ₹13,000 in P&L Dr & B/S Liability)',
    ],
    expectedGrossProfit: 113000,
    expectedNetProfit: 60000,
    expectedBalanceSheetTotal: 379000,
    items: [
      { id: 'am1', particular: 'Opening Stock', amount: 25000, correctBucket: 'Trading Dr', reason: 'Opening stock -> Trading Dr.' },
      { id: 'am2', particular: 'Purchases', amount: 175000, correctBucket: 'Trading Dr', reason: 'Purchases -> Trading Dr.' },
      { id: 'am3', particular: 'Purchase Returns (Less)', amount: 5000, correctBucket: 'Trading Dr', sign: -1, reason: 'Deducted from Purchases on Trading Dr (Net ₹1,70,000).' },
      { id: 'am4', particular: 'Wages', amount: 12000, correctBucket: 'Trading Dr', reason: 'Direct factory wages -> Trading Dr.' },
      { id: 'am5', particular: 'Sales', amount: 300000, correctBucket: 'Trading Cr', reason: 'Sales -> Trading Cr.' },
      { id: 'am6', particular: 'Sales Returns (Less)', amount: 10000, correctBucket: 'Trading Cr', sign: -1, reason: 'Deducted from Sales on Trading Cr (Net ₹2,90,000).' },
      { id: 'am7', particular: 'Closing Stock (Effect 1)', amount: 30000, correctBucket: 'Trading Cr', isAdjustmentEffect: true, reason: 'Closing Stock -> Trading Cr.' },
      { id: 'am8', particular: 'Salaries (10,000 + O/S 3,000)', amount: 13000, correctBucket: 'P&L Dr', isAdjustmentEffect: true, reason: 'Salaries plus unpaid salaries -> P&L Dr.' },
      { id: 'am9', particular: 'General Expenses', amount: 5000, correctBucket: 'P&L Dr', reason: 'Indirect expense -> P&L Dr.' },
      { id: 'am10', particular: 'Insurance', amount: 1000, correctBucket: 'P&L Dr', reason: 'Indirect expense -> P&L Dr.' },
      { id: 'am11', particular: 'Selling Expenses', amount: 12000, correctBucket: 'P&L Dr', reason: 'Selling expense -> P&L Dr.' },
      { id: 'am12', particular: 'Bad Debts (TB 1,000 + Further 1,000)', amount: 2000, correctBucket: 'P&L Dr', isAdjustmentEffect: true, reason: 'Both TB Bad Debts and Additional Bad Debts debited to P&L.' },
      { id: 'am13', particular: 'Depreciation on Buildings (10%)', amount: 20000, correctBucket: 'P&L Dr', isAdjustmentEffect: true, reason: '10% of ₹2,00,000 -> P&L Dr.' },
      { id: 'am14', particular: 'Capital', amount: 281000, correctBucket: 'B/S Liability', reason: 'Capital -> B/S Liability (Net Profit auto-added).' },
      { id: 'am15', particular: 'Bank Overdraft', amount: 15000, correctBucket: 'B/S Liability', reason: 'Current Liability -> B/S Liability.' },
      { id: 'am16', particular: 'Creditors', amount: 20000, correctBucket: 'B/S Liability', reason: 'Sundry Creditors -> B/S Liability.' },
      { id: 'am17', particular: 'Outstanding Salaries (Effect 2)', amount: 3000, correctBucket: 'B/S Liability', isAdjustmentEffect: true, reason: 'Unpaid salaries -> B/S Liability.' },
      { id: 'am18', particular: 'Cash in Hand', amount: 5000, correctBucket: 'B/S Asset', reason: 'Liquid Asset -> B/S Asset.' },
      { id: 'am19', particular: 'Debtors (50,000 - Further BD 1,000)', amount: 49000, correctBucket: 'B/S Asset', isAdjustmentEffect: true, reason: 'Only Further Bad Debts deducted from Debtors -> B/S Asset.' },
      { id: 'am20', particular: 'Closing Stock (Effect 2)', amount: 30000, correctBucket: 'B/S Asset', isAdjustmentEffect: true, reason: 'Current Asset -> B/S Asset.' },
      { id: 'am21', particular: 'Goodwill', amount: 15000, correctBucket: 'B/S Asset', reason: 'Intangible Asset -> B/S Asset.' },
      { id: 'am22', particular: 'Buildings (2,00,000 - 20,000 Dep)', amount: 180000, correctBucket: 'B/S Asset', isAdjustmentEffect: true, reason: 'Fixed Asset net of depreciation -> B/S Asset.' },
      { id: 'am23', particular: 'Land', amount: 100000, correctBucket: 'B/S Asset', reason: 'Fixed Asset -> B/S Asset.' },
    ],
  },
  {
    id: 'fa-agarwal-unsolved',
    title: 'Mr. Agarwal — Unsolved Exam Exercise (With Prepaid & Drawings)',
    companyName: 'Mr. Agarwal',
    periodLabel: 'Year ended 31st Dec, 2013',
    slideRef: 'Slide 221 (Solved for Classmates!)',
    mode: 'full-final',
    adjustmentsSummary: [
      '1. Salaries unpaid ₹1,600 (Add to Salaries ₹14,000 = ₹15,600 in P&L Dr & B/S Liability)',
      '2. Prepaid Insurance ₹250 (Less from Insurance ₹800 = ₹550 in P&L Dr & B/S Asset)',
      '3. Depreciation on Machinery @ 10% on ₹31,000 = ₹3,100 (P&L Dr & Net Machinery ₹27,900 in B/S Asset)',
      '4. Closing Stock ₹26,000 (Trading Cr & B/S Asset)',
    ],
    expectedGrossProfit: 45000,
    expectedNetProfit: 19650,
    expectedBalanceSheetTotal: 77150,
    items: [
      { id: 'ag1', particular: 'Opening Stock (01-01-2013)', amount: 21500, correctBucket: 'Trading Dr', reason: 'Opening Stock -> Trading Dr.' },
      { id: 'ag2', particular: 'Purchases', amount: 120500, correctBucket: 'Trading Dr', reason: 'Purchases -> Trading Dr.' },
      { id: 'ag3', particular: 'Wages', amount: 25000, correctBucket: 'Trading Dr', reason: 'Direct Wages -> Trading Dr.' },
      { id: 'ag4', particular: 'Sales', amount: 186000, correctBucket: 'Trading Cr', reason: 'Sales -> Trading Cr.' },
      { id: 'ag5', particular: 'Closing Stock (Effect 1)', amount: 26000, correctBucket: 'Trading Cr', isAdjustmentEffect: true, reason: 'Closing Stock -> Trading Cr.' },
      { id: 'ag6', particular: 'Salaries (14,000 + O/S 1,600)', amount: 15600, correctBucket: 'P&L Dr', isAdjustmentEffect: true, reason: 'Salaries + Unpaid Salaries -> P&L Dr.' },
      { id: 'ag7', particular: 'Rent and Rates', amount: 3000, correctBucket: 'P&L Dr', reason: 'Office expense -> P&L Dr.' },
      { id: 'ag8', particular: 'Insurance (800 - Prepaid 250)', amount: 550, correctBucket: 'P&L Dr', isAdjustmentEffect: true, reason: 'Insurance less Prepaid Insurance -> P&L Dr.' },
      { id: 'ag9', particular: 'General Expenses', amount: 3100, correctBucket: 'P&L Dr', reason: 'Indirect expense -> P&L Dr.' },
      { id: 'ag10', particular: 'Depreciation on Machinery (10%)', amount: 3100, correctBucket: 'P&L Dr', isAdjustmentEffect: true, reason: '10% of ₹31,000 -> P&L Dr.' },
      { id: 'ag11', particular: 'Capital', amount: 52000, correctBucket: 'B/S Liability', reason: 'Capital -> B/S Liability (Net Profit auto-added).' },
      { id: 'ag12', particular: 'Drawings (Less from Capital)', amount: 7000, correctBucket: 'B/S Liability', sign: -1, reason: 'Drawings are deducted from Capital on Liabilities side!' },
      { id: 'ag13', particular: 'Sundry Creditors', amount: 10900, correctBucket: 'B/S Liability', reason: 'Current Liability -> B/S Liability.' },
      { id: 'ag14', particular: 'Outstanding Salaries (Effect 2)', amount: 1600, correctBucket: 'B/S Liability', isAdjustmentEffect: true, reason: 'Unpaid salaries -> B/S Liability.' },
      { id: 'ag15', particular: 'Machinery (31,000 - 3,100 Dep)', amount: 27900, correctBucket: 'B/S Asset', isAdjustmentEffect: true, reason: 'Fixed Asset net of depreciation -> B/S Asset.' },
      { id: 'ag16', particular: 'Sundry Debtors', amount: 20000, correctBucket: 'B/S Asset', reason: 'Current Asset -> B/S Asset.' },
      { id: 'ag17', particular: 'Cash at Bank', amount: 3000, correctBucket: 'B/S Asset', reason: 'Liquid Asset -> B/S Asset.' },
      { id: 'ag18', particular: 'Closing Stock (Effect 2)', amount: 26000, correctBucket: 'B/S Asset', isAdjustmentEffect: true, reason: 'Current Asset -> B/S Asset.' },
      { id: 'ag19', particular: 'Prepaid Insurance (Effect 2)', amount: 250, correctBucket: 'B/S Asset', isAdjustmentEffect: true, reason: 'Advance paid expense -> B/S Asset.' },
    ],
  },
];

// ============================================================================
// 6. RAPID EXAM DAY QUIZ (15 HIGH-PROBABILITY SEM 1 QUESTIONS)
// ============================================================================

export interface QuizQuestion {
  id: string;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const EXAM_DAY_QUIZ: QuizQuestion[] = [
  {
    id: 'q1',
    topic: 'Concepts & Conventions',
    question: 'Under which convention is Closing Stock valued at "Cost Price or Market Price, whichever is LESS"?',
    options: ['Convention of Consistency', 'Convention of Conservatism (Prudence)', 'Convention of Materiality', 'Going Concern Concept'],
    correctIndex: 1,
    explanation: 'Conservatism follows "Anticipate no profit, but provide for all possible losses" (Playing Safe).',
  },
  {
    id: 'q2',
    topic: 'Terminology',
    question: 'When goods are sold to Prasad on credit, Prasad is recorded in our books as a:',
    options: ['Creditor (Liability, Cr)', 'Debtor (Current Asset, Dr)', 'Nominal Expense (Dr)', 'Capital Account (Cr)'],
    correctIndex: 1,
    explanation: 'A Debtor is a person who owes money TO the business from credit sales (Current Asset -> Debit).',
  },
  {
    id: 'q3',
    topic: 'Golden Rules',
    question: 'Provision for Doubtful Debts and Provision for Depreciation belong to which category of accounts?',
    options: ['Personal Account', 'Real Account', 'Valuation Account', 'Nominal Expense Account'],
    correctIndex: 2,
    explanation: 'Slide 86–89: Provisions deducted from Assets/Debtors on the Balance Sheet are Valuation Accounts (Credit balance).',
  },
  {
    id: 'q4',
    topic: 'Discounts',
    question: 'Bought goods at list price ₹50,000 less 20% Trade Discount. What amount is debited to Purchases A/c?',
    options: ['₹50,000', '₹40,000', '₹49,000', '₹39,200'],
    correctIndex: 1,
    explanation: 'Trade Discount (20% of ₹50,000 = ₹10,000) is NEVER recorded in books. Purchases A/c is debited with the net ₹40,000.',
  },
  {
    id: 'q5',
    topic: 'Subsidiary Books',
    question: 'Which of the following transactions is STRICTLY PROHIBITED from being entered in the Purchase Book?',
    options: ['Credit purchase of goods from Rama & Co.', 'Credit purchase of goods with 10% trade discount', 'Purchase of goods for CASH or purchase of Furniture', 'Goods received on credit from a supplier'],
    correctIndex: 2,
    explanation: 'Purchase Book records ONLY credit purchases of goods meant for resale. Cash purchases go to Cash Book; Furniture goes to Journal Proper.',
  },
  {
    id: 'q6',
    topic: 'Subsidiary Books',
    question: 'When a buyer returns defective goods to a supplier, which document is sent by the buyer to the supplier?',
    options: ['Credit Note', 'Debit Note', 'Promissory Note', 'Trial Balance'],
    correctIndex: 1,
    explanation: 'Buyer sends a Debit Note indicating the supplier\'s account has been debited. Seller responds with a Credit Note.',
  },
  {
    id: 'q7',
    topic: 'Trial Balance',
    question: 'Which of the following items appears on the CREDIT side of a Trial Balance?',
    options: ['Drawings, Sales Returns, Sundry Debtors', 'Bank Overdraft, Purchase Returns, Sundry Creditors', 'Prepaid Expenses, Goodwill, Carriage Inward', 'Discount Allowed, Machinery, Cash at Bank'],
    correctIndex: 1,
    explanation: 'Bank Overdraft (Liability), Purchase Returns (Return Outwards), and Sundry Creditors (Liability) all carry Credit balances.',
  },
  {
    id: 'q8',
    topic: 'Trial Balance',
    question: 'If Debit Total of a Trial Balance is ₹56,900 and Credit Total is ₹58,500, how is the difference treated temporarily?',
    options: ['Suspense Account ₹1,600 on Debit side', 'Suspense Account ₹1,600 on Credit side', 'Added to Capital Account', 'Deducted from Sales Account'],
    correctIndex: 0,
    explanation: 'Slide 172: Credit exceeds Debit by ₹1,600, so Suspense Account ₹1,600 is entered on the shorter (Debit) side.',
  },
  {
    id: 'q9',
    topic: 'Adjustments',
    question: 'If "Outstanding Salaries" appears INSIDE the Trial Balance itself, where should it be shown in Final Accounts?',
    options: ['Both P&L Debit and Balance Sheet Liabilities', 'ONLY on Liabilities side of Balance Sheet', 'ONLY on Debit side of P&L Account', 'Assets side of Balance Sheet'],
    correctIndex: 1,
    explanation: 'Golden Adjustment Trap (Slide 198): Any adjustment item already INSIDE the Trial Balance gets ONE effect only (Liabilities side of Balance Sheet).',
  },
  {
    id: 'q10',
    topic: 'Final Accounts',
    question: 'Where does "Carriage Outward" (Carriage on Sales) belong in Final Accounts?',
    options: ['Trading Account — Debit side', 'Trading Account — Credit side', 'Profit & Loss Account — Debit side', 'Balance Sheet — Assets side'],
    correctIndex: 2,
    explanation: 'Carriage Inward is a direct purchase cost (Trading Dr), whereas Carriage Outward is an indirect selling expense (P&L Dr).',
  },
  {
    id: 'q11',
    topic: 'GAAP & IFRS',
    question: 'What is the fundamental methodological difference between US GAAP and IFRS?',
    options: ['GAAP is Principles-based; IFRS is Rules-based', 'GAAP is Rules-based; IFRS is Principles-based', 'GAAP is only for India; IFRS is only for USA', 'There is no difference in methodology'],
    correctIndex: 1,
    explanation: 'Slide 72: GAAP is rules-based (detailed rules), while IFRS is principles-based (more room for professional interpretation).',
  },
  {
    id: 'q12',
    topic: 'Accounting Equation',
    question: 'If Total Assets = ₹1,76,000 and Capital = ₹1,24,000, what are the Total Liabilities?',
    options: ['₹3,00,000', '₹52,000', '₹62,000', '₹48,000'],
    correctIndex: 1,
    explanation: 'Assets = Liabilities + Capital -> Liabilities = 1,76,000 - 1,24,000 = ₹52,000 (Slide 46).',
  },
  {
    id: 'q13',
    topic: 'Double Entry History',
    question: 'Who published "Summa" in 1494 documenting Double-Entry Book-keeping and is known as the Father of Accounting?',
    options: ['J.R. Batliboi', 'Luca Pacioli', 'R.N. Carter', 'Kohler'],
    correctIndex: 1,
    explanation: 'Slide 35 & 40: Italian mathematician Luca Pacioli documented double-entry bookkeeping in 1494.',
  },
  {
    id: 'q14',
    topic: 'Adjustments',
    question: 'Goods worth ₹400 withdrawn by proprietor for domestic use (given in adjustments) has which two effects?',
    options: ['Add to Sales & Add to Capital', 'Deduct from Purchases (Trading Dr) & Deduct from Capital (B/S Liability)', 'Debit P&L A/c & Deduct from Cash', 'Credit Trading A/c & Show as B/S Asset'],
    correctIndex: 1,
    explanation: 'Slide 213: Deduct from Purchases on Trading Debit side and deduct as Drawings from Capital on Liabilities side.',
  },
  {
    id: 'q15',
    topic: 'Cash Book',
    question: 'Why is the Cash Book said to play a "dual role" in accounting?',
    options: ['It records both cash and credit sales', 'It acts as both a Journal (Book of Original Entry) and a Ledger (Cash A/c)', 'It calculates both Gross Profit and Net Profit', 'It is used by both Debtors and Creditors'],
    correctIndex: 1,
    explanation: 'Slide 156: Cash transactions are entered directly into the Cash Book without journalizing, so no separate Cash Ledger A/c is required.',
  },
];
