import React, { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Sidebar, NavView } from './components/layout/Sidebar';
import { CustomerDashboard } from './components/dashboard/CustomerDashboard';
import { AccountsView } from './components/accounts/AccountsView';
import { TransfersView } from './components/transfers/TransfersView';
import { CardsView } from './components/cards/CardsView';
import { LoansView } from './components/loans/LoansView';
import { InvestmentsView } from './components/investments/InvestmentsView';
import { BillPaymentsView } from './components/bills/BillPaymentsView';
import { OcrKycView } from './components/kyc/OcrKycView';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { AiAssistantDrawer } from './components/ai/AiAssistantDrawer';
import { WearableWatchSimulator } from './components/innovations/WearableWatchSimulator';
import { IdentityWallet } from './components/innovations/IdentityWallet';

import { UserRole, BankAccount, Transaction, PaymentCard, FraudAlert, KycDocument } from './types/banking';
import { 
  MOCK_ACCOUNTS, 
  MOCK_TRANSACTIONS, 
  MOCK_CARDS, 
  MOCK_INVESTMENTS, 
  MOCK_BILLS, 
  MOCK_FRAUD_ALERTS, 
  MOCK_KYC_DOCUMENTS, 
  MOCK_AI_HEALTH_SCORE 
} from './services/mockData';
import { generateFraudAlertObject } from './services/aiFraudEngine';

export function App() {
  // Global State
  const [currentRole, setCurrentRole] = useState<UserRole>('CUSTOMER');
  const [currentView, setCurrentView] = useState<NavView>('dashboard');

  const [accounts, setAccounts] = useState<BankAccount[]>(MOCK_ACCOUNTS);
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [cards, setCards] = useState<PaymentCard[]>(MOCK_CARDS);
  const [investments] = useState(MOCK_INVESTMENTS);
  const [bills, setBills] = useState(MOCK_BILLS);
  const [fraudAlerts, setFraudAlerts] = useState<FraudAlert[]>(MOCK_FRAUD_ALERTS);
  const [kycDocs, setKycDocs] = useState<KycDocument[]>(MOCK_KYC_DOCUMENTS);

  // Modals & Drawers
  const [isAiDrawerOpen, setIsAiDrawerOpen] = useState(false);
  const [isWatchModalOpen, setIsWatchModalOpen] = useState(false);
  const [isIdentityWalletOpen, setIsIdentityWalletOpen] = useState(false);

  // Handlers
  const handleExecuteTransfer = (newTxnData: Omit<Transaction, 'id' | 'date'>) => {
    const newTxn: Transaction = {
      ...newTxnData,
      id: `TXN-${Math.floor(10000 + Math.random() * 90000)}`,
      date: new Date().toISOString(),
    };

    setTransactions(prev => [newTxn, ...prev]);

    // Update account balance
    setAccounts(prev => prev.map(acc => {
      if (acc.id === newTxnData.accountId) {
        return { ...acc, balance: acc.balance - newTxnData.amount };
      }
      return acc;
    }));

    // If flagged by AI Fraud engine, append to Admin Fraud Alerts
    if (newTxnData.status === 'FLAGGED' || newTxnData.fraudScore > 50) {
      const alert = generateFraudAlertObject(
        newTxn.id,
        newTxn.senderName,
        newTxn.amount,
        {
          riskScore: newTxnData.fraudScore,
          isFlagged: true,
          severity: newTxnData.fraudScore > 85 ? 'CRITICAL' : 'HIGH',
          reasons: ['XGBoost anomaly velocity trigger', 'Geo-IP mismatch'],
          recommendedAction: 'BLOCK_TRANSACTION'
        }
      );
      setFraudAlerts(prev => [alert, ...prev]);
    }
  };

  const handleCreateFd = (amount: number, tenureMonths: number) => {
    const newFd: BankAccount = {
      id: `ACC-${Math.floor(1000 + Math.random() * 9000)}`,
      accountNumber: `${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}`,
      accountType: 'FIXED_DEPOSIT',
      holderName: 'Alex Mercer',
      balance: amount,
      currency: 'USD',
      ifscCode: 'FINC0009182',
      branchName: 'Financial Plaza Main Branch',
      interestRate: 7.10,
      maturityDate: '2027-07-21',
      status: 'ACTIVE',
      carbonPoints: 100,
    };

    setAccounts(prev => [...prev, newFd]);
  };

  const handleToggleFreezeCard = (cardId: string) => {
    setCards(prev => prev.map(c => c.id === cardId ? { ...c, isFrozen: !c.isFrozen } : c));
  };

  const handleUpdateCardLimit = (cardId: string, limit: number) => {
    setCards(prev => prev.map(c => c.id === cardId ? { ...c, monthlyLimit: limit } : c));
  };

  const handleGenerateVirtualCard = () => {
    const newVirtualCard: PaymentCard = {
      id: `CARD-${Math.floor(10 + Math.random() * 90)}`,
      cardNumber: `4${Math.floor(100 + Math.random() * 900)} •••• •••• ${Math.floor(1000 + Math.random() * 9000)}`,
      cardHolder: 'FINCORE INSTANT VIRTUAL',
      expiryDate: '12/28',
      cvv: `${Math.floor(100 + Math.random() * 900)}`,
      type: 'VIRTUAL',
      cardNetwork: 'VISA',
      isFrozen: false,
      onlinePayments: true,
      internationalTx: true,
      contactlessPay: false,
      monthlyLimit: 3000,
      currentSpending: 0,
      pinSet: true,
    };
    setCards(prev => [...prev, newVirtualCard]);
  };

  const handlePayBill = (billId: string) => {
    setBills(prev => prev.map(b => b.id === billId ? { ...b, status: 'PAID' } : b));
  };

  const handleResolveFraudAlert = (alertId: string) => {
    setFraudAlerts(prev => prev.filter(a => a.id !== alertId));
  };

  return (
    <div className="min-h-screen bg-[#080b11] text-slate-100 flex flex-col font-sans">
      {/* Top Navbar */}
      <Navbar
        currentRole={currentRole}
        onRoleChange={setCurrentRole}
        openWatchModal={() => setIsWatchModalOpen(true)}
        openIdentityWallet={() => setIsIdentityWalletOpen(true)}
        openAiAssistant={() => setIsAiDrawerOpen(true)}
        activeFraudAlertsCount={fraudAlerts.length}
        onNavigateToFraud={() => setCurrentView('admin')}
      />

      {/* Main Body Workspace Layout */}
      <div className="flex flex-1">
        {/* Sidebar Navigation */}
        <Sidebar
          currentView={currentView}
          onSelectView={setCurrentView}
          currentRole={currentRole}
        />

        {/* Dynamic Viewport Container */}
        <main className="flex-1 p-4 lg:p-8 max-w-7xl mx-auto w-full overflow-y-auto">
          {currentView === 'dashboard' && (
            <CustomerDashboard
              accounts={accounts}
              transactions={transactions}
              healthScore={MOCK_AI_HEALTH_SCORE}
              onNavigate={setCurrentView}
              openAiAssistant={() => setIsAiDrawerOpen(true)}
            />
          )}

          {currentView === 'accounts' && (
            <AccountsView
              accounts={accounts}
              onCreateFd={handleCreateFd}
            />
          )}

          {currentView === 'transfers' && (
            <TransfersView
              accounts={accounts}
              onExecuteTransfer={handleExecuteTransfer}
            />
          )}

          {currentView === 'cards' && (
            <CardsView
              cards={cards}
              onToggleFreeze={handleToggleFreezeCard}
              onUpdateLimit={handleUpdateCardLimit}
              onGenerateVirtualCard={handleGenerateVirtualCard}
            />
          )}

          {currentView === 'loans' && <LoansView />}

          {currentView === 'investments' && <InvestmentsView investments={investments} />}

          {currentView === 'bills' && (
            <BillPaymentsView
              bills={bills}
              onPayBill={handlePayBill}
            />
          )}

          {currentView === 'kyc' && (
            <OcrKycView
              onAddKycDoc={(doc) => setKycDocs(prev => [doc, ...prev])}
            />
          )}

          {currentView === 'admin' && (
            <AdminDashboard
              fraudAlerts={fraudAlerts}
              onResolveAlert={handleResolveFraudAlert}
              currentRole={currentRole}
            />
          )}
        </main>
      </div>

      {/* AI Voice & Multi-Agent Drawer */}
      <AiAssistantDrawer
        isOpen={isAiDrawerOpen}
        onClose={() => setIsAiDrawerOpen(false)}
        onNavigateView={setCurrentView}
      />

      {/* Smartwatch Simulator Modal */}
      <WearableWatchSimulator
        isOpen={isWatchModalOpen}
        onClose={() => setIsWatchModalOpen(false)}
        accounts={accounts}
      />

      {/* Digital Identity Wallet Modal */}
      <IdentityWallet
        isOpen={isIdentityWalletOpen}
        onClose={() => setIsIdentityWalletOpen(false)}
      />
    </div>
  );
}

export default App;
