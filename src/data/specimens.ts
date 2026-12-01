export interface TrialBalanceReferenceItem {
  particular: string;
  side: 'Dr' | 'Cr';
  category: 'Asset / Debtor' | 'Liability / Creditor' | 'Capital / Reserve' | 'Expense / Loss' | 'Income / Gain' | 'Goods / Contra';
  finalAccountTarget: string;
  note: string;
}

export const MASTER_TRIAL_BALANCE_REFERENCE: TrialBalanceReferenceItem[] = [
  { particular: 'Capital', side: 'Cr', category: 'Capital / Reserve', finalAccountTarget: 'Balance Sheet (Liabilities)', note: 'Owner\'s claim on business (Business Entity Concept)' },
  { particular: 'Drawings', side: 'Dr', category: 'Capital / Reserve', finalAccountTarget: 'Balance Sheet (Less from Capital)', note: 'Personal withdrawal by proprietor reduces Capital' },
  { particular: 'Purchases', side: 'Dr', category: 'Goods / Contra', finalAccountTarget: 'Trading A/c (Dr)', note: 'Goods bought for resale — goods come in' },
  { particular: 'Sales', side: 'Cr', category: 'Goods / Contra', finalAccountTarget: 'Trading A/c (Cr)', note: 'Revenue from selling goods — goods go out' },
  { particular: 'Purchase Returns (Return Outwards)', side: 'Cr', category: 'Goods / Contra', finalAccountTarget: 'Trading A/c (Less from Purchases)', note: 'Goods returned to suppliers reduces purchases' },
  { particular: 'Sales Returns (Return Inwards)', side: 'Dr', category: 'Goods / Contra', finalAccountTarget: 'Trading A/c (Less from Sales)', note: 'Goods returned by customers reduces sales' },
  { particular: 'Opening Stock', side: 'Dr', category: 'Goods / Contra', finalAccountTarget: 'Trading A/c (Dr)', note: 'Stock at start of accounting period' },
  { particular: 'Closing Stock (if inside Trial Balance)', side: 'Dr', category: 'Asset / Debtor', finalAccountTarget: 'Balance Sheet (Assets ONLY)', note: 'Normally outside TB; if inside TB, only B/S Asset' },
  { particular: 'Carriage Inward / Carriage on Purchases', side: 'Dr', category: 'Expense / Loss', finalAccountTarget: 'Trading A/c (Dr)', note: 'Direct expense of bringing goods to warehouse' },
  { particular: 'Carriage Outward / Carriage on Sales', side: 'Dr', category: 'Expense / Loss', finalAccountTarget: 'Profit & Loss A/c (Dr)', note: 'Indirect selling & distribution expense' },
  { particular: 'Duty on Purchases / Freight & Clearing', side: 'Dr', category: 'Expense / Loss', finalAccountTarget: 'Trading A/c (Dr)', note: 'Direct purchase cost' },
  { particular: 'Wages / Motive Power / Manufacturing Exp', side: 'Dr', category: 'Expense / Loss', finalAccountTarget: 'Trading A/c (Dr)', note: 'Direct factory/production expense' },
  { particular: 'Sundry Debtors (Accounts Receivable)', side: 'Dr', category: 'Asset / Debtor', finalAccountTarget: 'Balance Sheet (Assets)', note: 'Customers who owe money TO the business' },
  { particular: 'Sundry Creditors (Accounts Payable)', side: 'Cr', category: 'Liability / Creditor', finalAccountTarget: 'Balance Sheet (Liabilities)', note: 'Suppliers to whom business owes money' },
  { particular: 'Bills Receivable', side: 'Dr', category: 'Asset / Debtor', finalAccountTarget: 'Balance Sheet (Assets)', note: 'Current asset received from debtors' },
  { particular: 'Bills Payable', side: 'Cr', category: 'Liability / Creditor', finalAccountTarget: 'Balance Sheet (Liabilities)', note: 'Current liability accepted for creditors' },
  { particular: 'Cash in Hand / Cash at Bank', side: 'Dr', category: 'Asset / Debtor', finalAccountTarget: 'Balance Sheet (Assets)', note: 'Liquid current assets' },
  { particular: 'Bank Overdraft', side: 'Cr', category: 'Liability / Creditor', finalAccountTarget: 'Balance Sheet (Liabilities)', note: 'Short-term bank borrowing (Credit balance!)' },
  { particular: 'Loan from Bank / Mortgage / Long-term Loan', side: 'Cr', category: 'Liability / Creditor', finalAccountTarget: 'Balance Sheet (Liabilities)', note: 'External debt obligation' },
  { particular: 'Land & Building / Plant & Machinery / Furniture / Motor Van', side: 'Dr', category: 'Asset / Debtor', finalAccountTarget: 'Balance Sheet (Assets)', note: 'Tangible Fixed Assets' },
  { particular: 'Goodwill / Patents / Copyrights / Trademarks', side: 'Dr', category: 'Asset / Debtor', finalAccountTarget: 'Balance Sheet (Assets)', note: 'Intangible Fixed Assets (Real Account)' },
  { particular: 'Investments', side: 'Dr', category: 'Asset / Debtor', finalAccountTarget: 'Balance Sheet (Assets)', note: 'Financial asset held by business' },
  { particular: 'Discount Allowed', side: 'Dr', category: 'Expense / Loss', finalAccountTarget: 'Profit & Loss A/c (Dr)', note: 'Cash discount given to debtors (Loss)' },
  { particular: 'Discount Received', side: 'Cr', category: 'Income / Gain', finalAccountTarget: 'Profit & Loss A/c (Cr)', note: 'Cash discount earned from creditors (Gain)' },
  { particular: 'Rent, Salaries, Stationery, General Exp, Insurance', side: 'Dr', category: 'Expense / Loss', finalAccountTarget: 'Profit & Loss A/c (Dr)', note: 'Indirect office & administrative expenses' },
  { particular: 'Interest Paid / Commission Allowed', side: 'Dr', category: 'Expense / Loss', finalAccountTarget: 'Profit & Loss A/c (Dr)', note: 'Financial / selling expenses' },
  { particular: 'Interest Received / Commission (Cr) / Rent Received', side: 'Cr', category: 'Income / Gain', finalAccountTarget: 'Profit & Loss A/c (Cr)', note: 'Indirect non-operating incomes' },
  { particular: 'Reserves / Reserve Fund / Provisions', side: 'Cr', category: 'Capital / Reserve', finalAccountTarget: 'Balance Sheet (Liabilities)', note: 'All reserves and provisions carry Credit balance' },
  { particular: 'Prepaid Expenses (Inside TB)', side: 'Dr', category: 'Asset / Debtor', finalAccountTarget: 'Balance Sheet (Assets)', note: 'Expense paid in advance is a Current Asset' },
  { particular: 'Outstanding Expenses (Inside TB)', side: 'Cr', category: 'Liability / Creditor', finalAccountTarget: 'Balance Sheet (Liabilities)', note: 'Unpaid expense due is a Current Liability' },
  { particular: 'Bad Debts (Inside TB)', side: 'Dr', category: 'Expense / Loss', finalAccountTarget: 'Profit & Loss A/c (Dr)', note: 'Irrecoverable debtor loss' },
  { particular: 'Depreciation (Inside TB)', side: 'Dr', category: 'Expense / Loss', finalAccountTarget: 'Profit & Loss A/c (Dr)', note: 'Permanent wear & tear expense' },
  { particular: 'Advertisement / Preliminary Expenses', side: 'Dr', category: 'Expense / Loss', finalAccountTarget: 'P&L A/c (Dr) / Deferred Asset', note: 'Selling or deferred revenue expenditure' },
];

export const GOLDEN_RULES_SUMMARY = [
  {
    type: 'Personal Account',
    subtypes: 'Natural (Rama), Artificial (SBI, LIC), Representative (O/S Rent)',
    debitRule: 'Debit the Receiver',
    creditRule: 'Credit the Giver',
    example: 'Paid ₹1,200 to Z -> Z A/c Dr (Receiver) To Cash A/c',
  },
  {
    type: 'Real Account',
    subtypes: 'Tangible (Cash, Furniture, Land), Intangible (Goodwill, Patents)',
    debitRule: 'Debit what comes in',
    creditRule: 'Credit what goes out',
    example: 'Bought Furniture for cash ₹12,500 -> Furniture A/c Dr To Cash A/c',
  },
  {
    type: 'Nominal Account',
    subtypes: 'Expenses, Losses (Rent, Wages), Incomes, Gains (Commission Recd)',
    debitRule: 'Debit all Expenses & Losses',
    creditRule: 'Credit all Incomes & Gains',
    example: 'Paid Rent ₹500 -> Rent A/c Dr (Expense) To Cash A/c',
  },
  {
    type: 'Valuation Account',
    subtypes: 'Provision for Depreciation, Provision for Doubtful Debts',
    debitRule: 'Debit when account is decreased',
    creditRule: 'Credit when account is increased',
    example: 'Creating Provision for Doubtful Debts -> Cr Provision A/c (deducted from Debtors)',
  },
];

export const EIGHT_SUBSIDIARY_BOOKS = [
  { no: 1, name: 'Cash Book', records: 'All cash & bank receipts and payments (acts as both Journal & Ledger)' },
  { no: 2, name: 'Purchase Book (Bought Book)', records: 'ONLY credit purchases of goods meant for resale (NO cash, NO assets)' },
  { no: 3, name: 'Sales Book (Sales Day Book)', records: 'ONLY credit sales of goods meant for resale (NO cash, NO assets)' },
  { no: 4, name: 'Purchase Returns Book (Returns Outward)', records: 'Goods returned by business to suppliers (supported by Debit Note)' },
  { no: 5, name: 'Sales Returns Book (Returns Inward)', records: 'Goods returned by customers to business (supported by Credit Note)' },
  { no: 6, name: 'Bills Receivable Book', records: 'All bills of exchange drawn & received from debtors' },
  { no: 7, name: 'Bills Payable Book', records: 'All bills of exchange accepted & given to creditors' },
  { no: 8, name: 'Journal Proper', records: 'All residual entries: Opening entries, credit asset purchases, adjustments, rectifications' },
];
