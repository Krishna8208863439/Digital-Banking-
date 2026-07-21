export type UserRole = 
  | 'CUSTOMER' 
  | 'RELATIONSHIP_MANAGER' 
  | 'BANK_EMPLOYEE' 
  | 'BRANCH_MANAGER' 
  | 'ADMINISTRATOR';

export type AccountType = 
  | 'SAVINGS' 
  | 'CURRENT' 
  | 'SALARY' 
  | 'JOINT' 
  | 'FIXED_DEPOSIT' 
  | 'RECURRING_DEPOSIT' 
  | 'DIGITAL_WALLET';

export type TransactionCategory = 
  | 'SHOPPING' 
  | 'DINING' 
  | 'UTILITIES' 
  | 'TRANSFERS' 
  | 'TRAVEL' 
  | 'ENTERTAINMENT' 
  | 'INVESTMENTS' 
  | 'SALARY' 
  | 'OTHER';

export interface BankAccount {
  id: string;
  accountNumber: string;
  accountType: AccountType;
  holderName: string;
  balance: number;
  currency: string;
  ifscCode: string;
  branchName: string;
  interestRate?: number;
  maturityDate?: string;
  status: 'ACTIVE' | 'FROZEN' | 'DORMANT';
  carbonPoints: number;
}

export interface Transaction {
  id: string;
  accountId: string;
  senderName: string;
  recipientName: string;
  recipientAccount: string;
  amount: number;
  currency: string;
  category: TransactionCategory;
  type: 'DEBIT' | 'CREDIT';
  date: string;
  status: 'COMPLETED' | 'PENDING' | 'FLAGGED' | 'REJECTED';
  fraudScore: number; // 0 to 100
  carbonKg: number; // Carbon footprint
  upiId?: string;
  location?: string;
  deviceFingerprint?: string;
}

export interface PaymentCard {
  id: string;
  cardNumber: string;
  cardHolder: string;
  expiryDate: string;
  cvv: string;
  type: 'DEBIT' | 'CREDIT' | 'VIRTUAL';
  cardNetwork: 'VISA' | 'MASTERCARD' | 'RUPAY';
  isFrozen: boolean;
  onlinePayments: boolean;
  internationalTx: boolean;
  contactlessPay: boolean;
  monthlyLimit: number;
  currentSpending: number;
  pinSet: boolean;
}

export interface LoanApplication {
  id: string;
  applicantName: string;
  loanType: 'PERSONAL' | 'HOME' | 'VEHICLE' | 'EDUCATION' | 'BUSINESS';
  amountRequested: number;
  tenureMonths: number;
  interestRate: number;
  monthlyEmi: number;
  creditScore: number;
  riskRating: 'LOW' | 'MEDIUM' | 'HIGH';
  approvalProbability: number;
  status: 'APPLIED' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED' | 'DISBURSED';
  appliedDate: string;
}

export interface InvestmentAsset {
  id: string;
  name: string;
  category: 'MUTUAL_FUND' | 'FIXED_DEPOSIT' | 'BONDS' | 'GOVT_SECURITIES' | 'SIP';
  investedAmount: number;
  currentValue: number;
  returnsPercentage: number;
  riskLevel: 'LOW' | 'MODERATE' | 'HIGH';
  esgRating: 'AAA' | 'AA' | 'A' | 'BBB';
  unitsHeld?: number;
}

export interface FraudAlert {
  id: string;
  transactionId: string;
  timestamp: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  ruleTriggered: string;
  riskScore: number;
  customerName: string;
  amount: number;
  status: 'OPEN' | 'INVESTIGATING' | 'RESOLVED' | 'DISMISSED';
  flaggedReason: string;
  ipAddress: string;
}

export interface KycDocument {
  id: string;
  documentType: 'PASSPORT' | 'DRIVING_LICENSE' | 'NATIONAL_ID' | 'UTILITY_BILL' | 'CHEQUE';
  documentNumber: string;
  extractedName: string;
  extractedAddress?: string;
  extractedIfsc?: string;
  confidenceScore: number; // 0 - 100%
  scanDate: string;
  verificationStatus: 'VERIFIED' | 'NEEDS_REVIEW' | 'FAILED';
}

export interface BillPayable {
  id: string;
  billerName: string;
  billerCategory: 'ELECTRICITY' | 'WATER' | 'GAS' | 'BROADBAND' | 'MOBILE' | 'INSURANCE' | 'TAXES';
  dueDate: string;
  amountDue: number;
  autoPayEnabled: boolean;
  status: 'DUE' | 'PAID' | 'OVERDUE';
  consumerId: string;
}

export interface AiHealthScore {
  overallScore: number; // 0 to 100
  savingsRating: 'EXCELLENT' | 'GOOD' | 'NEEDS_IMPROVEMENT';
  debtToIncomeRatio: number;
  emergencyFundMonths: number;
  monthlyInsights: string[];
  recommendedActions: string[];
}
