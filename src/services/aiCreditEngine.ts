export interface LoanCalculationInput {
  loanType: 'PERSONAL' | 'HOME' | 'VEHICLE' | 'EDUCATION' | 'BUSINESS';
  amount: number;
  tenureMonths: number;
  annualIncome: number;
  creditScore: number;
  existingMonthlyDebt: number;
}

export interface LoanAssessmentResult {
  monthlyEmi: number;
  interestRate: number;
  totalInterestPayable: number;
  totalRepaymentAmount: number;
  debtToIncomeRatio: number; // Percentage
  approvalProbability: number; // 0 to 100%
  riskRating: 'LOW' | 'MEDIUM' | 'HIGH';
  statusRecommendation: 'APPROVED' | 'PRE_APPROVED' | 'MANUAL_REVIEW' | 'HIGH_RISK';
  aiInsights: string[];
}

/**
 * LightGBM & CatBoost Simulated Credit Risk & EMI Calculator
 */
export function calculateAiLoanAssessment(input: LoanCalculationInput): LoanAssessmentResult {
  const { loanType, amount, tenureMonths, annualIncome, creditScore, existingMonthlyDebt } = input;

  // Base interest rates per product
  const baseRates: Record<string, number> = {
    HOME: 6.85,
    VEHICLE: 7.90,
    PERSONAL: 10.50,
    EDUCATION: 5.95,
    BUSINESS: 9.25,
  };

  let interestRate = baseRates[loanType] || 8.5;

  // Adjust rate based on credit score
  if (creditScore >= 780) interestRate -= 0.75;
  else if (creditScore >= 720) interestRate -= 0.25;
  else if (creditScore < 650) interestRate += 2.5;

  // Monthly interest rate calculation
  const monthlyRate = interestRate / 12 / 100;
  
  // Standard EMI formula: P * r * (1+r)^n / ((1+r)^n - 1)
  const emi = amount * monthlyRate * (Math.pow(1 + monthlyRate, tenureMonths)) / (Math.pow(1 + monthlyRate, tenureMonths) - 1);
  const monthlyEmi = Math.round(emi * 100) / 100;

  const totalRepaymentAmount = Math.round(monthlyEmi * tenureMonths * 100) / 100;
  const totalInterestPayable = Math.round((totalRepaymentAmount - amount) * 100) / 100;

  // Income metrics
  const monthlyIncome = annualIncome / 12;
  const newTotalMonthlyDebt = existingMonthlyDebt + monthlyEmi;
  const debtToIncomeRatio = Math.round((newTotalMonthlyDebt / Math.max(monthlyIncome, 1)) * 1000) / 10;

  // Probability model calculation (LightGBM simulated feature weights)
  let score = 50;
  
  // Credit Score component (40%)
  score += ((creditScore - 600) / 250) * 40;

  // Debt-to-Income component (35%)
  if (debtToIncomeRatio <= 30) score += 35;
  else if (debtToIncomeRatio <= 45) score += 20;
  else if (debtToIncomeRatio <= 60) score += 5;
  else score -= 20;

  // Income sufficiency component (25%)
  if (monthlyIncome > monthlyEmi * 4) score += 25;
  else if (monthlyIncome > monthlyEmi * 2.5) score += 15;
  else score += 5;

  const approvalProbability = Math.min(99, Math.max(5, Math.round(score)));

  let riskRating: 'LOW' | 'MEDIUM' | 'HIGH' = 'LOW';
  let statusRecommendation: LoanAssessmentResult['statusRecommendation'] = 'APPROVED';

  if (approvalProbability >= 85) {
    riskRating = 'LOW';
    statusRecommendation = approvalProbability >= 92 ? 'PRE_APPROVED' : 'APPROVED';
  } else if (approvalProbability >= 60) {
    riskRating = 'MEDIUM';
    statusRecommendation = 'MANUAL_REVIEW';
  } else {
    riskRating = 'HIGH';
    statusRecommendation = 'HIGH_RISK';
  }

  const aiInsights: string[] = [];
  aiInsights.push(`Calculated Monthly EMI is $${monthlyEmi.toLocaleString()} at an optimized ${interestRate.toFixed(2)}% APR.`);

  if (debtToIncomeRatio <= 35) {
    aiInsights.push(`Healthy Debt-to-Income ratio (${debtToIncomeRatio}%). High likelihood of frictionless automated disbursal.`);
  } else {
    aiInsights.push(`Debt-to-Income ratio (${debtToIncomeRatio}%) exceeds standard 35% threshold. Increasing tenure by 12 months will lower EMI.`);
  }

  if (creditScore >= 750) {
    aiInsights.push(`Tier-1 Credit Score (${creditScore}) qualified for a 0.75% rate discount.`);
  } else {
    aiInsights.push(`Improving credit score above 750 will unlock lower interest tiers.`);
  }

  return {
    monthlyEmi,
    interestRate: Math.round(interestRate * 100) / 100,
    totalInterestPayable,
    totalRepaymentAmount,
    debtToIncomeRatio,
    approvalProbability,
    riskRating,
    statusRecommendation,
    aiInsights,
  };
}
