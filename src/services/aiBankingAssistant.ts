export interface AgentResponse {
  agentName: 'FINCORE GENERAL' | 'FRAUD SENTINEL' | 'WEALTH ADVISOR' | 'CREDIT COPILOT' | 'COMPLIANCE AGENT';
  text: string;
  suggestedAction?: string;
  navTarget?: string;
  dataSnippet?: any;
}

export function processBankingQuery(query: string, language: string = 'en'): AgentResponse {
  const lower = query.toLowerCase();

  // Multi-Agent Intent Routing
  
  // 1. Fraud Agent
  if (lower.includes('fraud') || lower.includes('block') || lower.includes('suspicious') || lower.includes('alert') || lower.includes('freeze')) {
    return {
      agentName: 'FRAUD SENTINEL',
      text: language === 'hi' 
        ? 'फ्रॉड सेंटिनल सुरक्षा सतर्क है। आपके खाते पर 1 जोखिम अलर्ट मिला है। क्या आप अपना डेबिट कार्ड तुरंत फ्रीज करना चाहते हैं?'
        : 'Fraud Sentinel AI active. 1 critical anomaly detected on transaction TXN-90814 ($48,500). You can immediately freeze your debit card or launch compliance investigation.',
      suggestedAction: 'Freeze Debit Card',
      navTarget: 'cards',
    };
  }

  // 2. Wealth / Spending Agent
  if (lower.includes('spend') || lower.includes('budget') || lower.includes('save') || lower.includes('invest') || lower.includes('health') || lower.includes('carbon')) {
    return {
      agentName: 'WEALTH ADVISOR',
      text: language === 'hi'
        ? 'इस महीने आपका खर्च 34.2% नियंत्रित रहा है। आपके निवेश पोर्टफोलियो ने $1,240 ESG लाभ उत्पन्न किया है।'
        : 'Your Financial Health Score is 88/100 (Excellent). This month you saved 34.2% of your income. Wealth Advisor recommends allocating $500 excess buffer into Vanguard Tech ETF.',
      suggestedAction: 'View Investment Portfolio',
      navTarget: 'investments',
    };
  }

  // 3. Credit / Loan Agent
  if (lower.includes('loan') || lower.includes('emi') || lower.includes('credit') || lower.includes('mortgage') || lower.includes('rate')) {
    return {
      agentName: 'CREDIT COPILOT',
      text: 'Your current credit score is 785 (Tier-1 Low Risk). You are pre-approved for a Home Loan up to $350,000 at 6.85% APR with estimated monthly EMI of $2,684.15.',
      suggestedAction: 'Open Loan EMI Calculator',
      navTarget: 'loans',
    };
  }

  // 4. Transfer / Payment Agent
  if (lower.includes('pay') || lower.includes('transfer') || lower.includes('upi') || lower.includes('qr') || lower.includes('send') || lower.includes('bill')) {
    return {
      agentName: 'FINCORE GENERAL',
      text: 'Instant UPI and Wire transfer engines are ready. You have 3 utility bills due this month totaling $339.59.',
      suggestedAction: 'Pay Pending Utility Bills',
      navTarget: 'bills',
    };
  }

  // Default response
  return {
    agentName: 'FINCORE GENERAL',
    text: `FinCore AI Assistant active in ${language.toUpperCase()}. I can help you analyze spending patterns, calculate loan EMIs, freeze compromised cards, scan KYC documents, or execute instant UPI payments.`,
    suggestedAction: 'Explore Customer Dashboard',
    navTarget: 'dashboard',
  };
}

// Browser Speech Synthesis Helper (Text-to-Speech)
export function speakText(text: string, lang: string = 'en-US') {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel(); // Stop active audio
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.lang = lang === 'hi' ? 'hi-IN' : 'en-US';
    window.speechSynthesis.speak(utterance);
  }
}
