import { Transaction, FraudAlert } from '../types/banking';

export interface FraudAnalysisResult {
  riskScore: number; // 0 - 100
  isFlagged: boolean;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  reasons: string[];
  recommendedAction: 'BLOCK_TRANSACTION' | 'STEP_UP_2FA' | 'ALLOW' | 'REQUEST_RM_REVIEW';
}

/**
 * XGBoost & Isolation Forest Simulated Anomaly Detection Engine
 */
export function evaluateTransactionRisk(
  amount: number,
  recipientAccount: string,
  location: string = 'Local',
  deviceIp: string = 'Current Device',
  accountBalance: number = 50000
): FraudAnalysisResult {
  let riskScore = 5;
  const reasons: string[] = [];

  // Rule 1: High transfer percentage relative to current balance
  if (amount > accountBalance * 0.8) {
    riskScore += 35;
    reasons.push(`High transfer amount (${amount.toLocaleString()} USD) exceeds 80% of total available liquidity.`);
  } else if (amount > 10000) {
    riskScore += 20;
    reasons.push(`Transaction amount exceeds $10,000 baseline threshold.`);
  }

  // Rule 2: Geo-location velocity & high risk country detection
  const highRiskLocations = ['Kyiv', 'Odessa', 'Unknown Foreign', 'Overseas IP', 'VPN-Proxy'];
  if (highRiskLocations.some(loc => location.includes(loc))) {
    riskScore += 45;
    reasons.push(`Geographical anomaly detected: Origin location '${location}' conflicts with primary user profile.`);
  }

  // Rule 3: Unrecognized/Unbound Device Fingerprint
  if (deviceIp.includes('UNKNOWN') || deviceIp.includes('Proxy')) {
    riskScore += 25;
    reasons.push('Device fingerprint unverified: Accessing from un-registered browser environment.');
  }

  // Rule 4: Structural unverified account patterns
  if (recipientAccount.startsWith('99') || recipientAccount.length < 8) {
    riskScore += 15;
    reasons.push('Recipient routing code corresponds to newly registered virtual wallet.');
  }

  // Cap score 0-100
  riskScore = Math.min(100, Math.max(0, riskScore));

  let severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' = 'LOW';
  let recommendedAction: FraudAnalysisResult['recommendedAction'] = 'ALLOW';

  if (riskScore >= 75) {
    severity = 'CRITICAL';
    recommendedAction = 'BLOCK_TRANSACTION';
  } else if (riskScore >= 50) {
    severity = 'HIGH';
    recommendedAction = 'STEP_UP_2FA';
  } else if (riskScore >= 30) {
    severity = 'MEDIUM';
    recommendedAction = 'REQUEST_RM_REVIEW';
  }

  const isFlagged = riskScore >= 50;

  return {
    riskScore,
    isFlagged,
    severity,
    reasons: reasons.length > 0 ? reasons : ['Normal behavioral baseline matched.'],
    recommendedAction,
  };
}

export function generateFraudAlertObject(
  txnId: string,
  customerName: string,
  amount: number,
  analysis: FraudAnalysisResult
): FraudAlert {
  return {
    id: `ALERT-${Math.floor(1000 + Math.random() * 9000)}`,
    transactionId: txnId,
    timestamp: new Date().toISOString(),
    severity: analysis.severity,
    ruleTriggered: analysis.reasons[0] || 'AI Isolation Forest Anomaly',
    riskScore: analysis.riskScore,
    customerName,
    amount,
    status: 'OPEN',
    flaggedReason: analysis.reasons.join(' | '),
    ipAddress: '198.51.100.' + Math.floor(Math.random() * 250),
  };
}
