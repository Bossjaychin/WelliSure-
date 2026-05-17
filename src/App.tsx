import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { Sidebar } from './components/layout/Sidebar';
import { Topbar } from './components/layout/Topbar';
import { LoginPage } from './pages/auth/LoginPage';

// Provider portal
import { ProviderDashboard } from './pages/provider/ProviderDashboard';
import { PatientsList } from './pages/provider/PatientsList';
import { EncountersList } from './pages/provider/EncountersList';
import { AssuranceDecision } from './pages/provider/AssuranceDecision';
import { BillingScreen } from './pages/provider/BillingScreen';
import { ClaimsDashboard } from './pages/provider/ClaimsDashboard';
import { SubsidyPanel } from './pages/provider/SubsidyPanel';
import { FinancingPanel } from './pages/provider/FinancingPanel';
import { LedgerView } from './pages/provider/LedgerView';
import { DisputesReconciliation } from './pages/provider/DisputesReconciliation';
import { ReportsAnalytics } from './pages/provider/ReportsAnalytics';

// Patient portal
import { PatientBillOverview } from './pages/patient/PatientBillOverview';
import { PatientCoverage } from './pages/patient/PatientCoverage';
import { PatientFinancing } from './pages/patient/PatientFinancing';
import { PatientClaimsTracking } from './pages/patient/PatientClaimsTracking';

// Partner portal
import { InsurerPortal } from './pages/partner/InsurerPortal';
import { SubsidyNGOPortal } from './pages/partner/SubsidyNGOPortal';
import { FinancierPortal } from './pages/partner/FinancierPortal';

import type { UserRole } from './types';

// ─── Stub pages ─────────────────────────────────────────────────────────────

const AdminConfig: React.FC = () => (
  <div style={{ padding: '28px 32px' }}>
    <h1 className="page-title">System Configuration</h1>
    <p className="page-subtitle">Decision engine rules, pricing, and integration settings</p>
    <div className="grid-2" style={{ marginTop: 28 }}>
      {[
        { title: 'Decision Engine Rules', desc: 'Configure payment routing priority: Insurance → Subsidy → Credit → Direct', icon: '⚡' },
        { title: 'Emergency Override Policy', desc: 'Threshold for automatic emergency assurance bypass', icon: '🚨' },
        { title: 'Insurer Integrations', desc: 'API connections to NHIA, Reliance HMO, Hygeia, AXA Mansard', icon: '🏥' },
        { title: 'Fraud Thresholds', desc: 'Anomaly detection sensitivity and manual review triggers', icon: '🔒' },
        { title: 'BNPL Products', desc: 'Configure financing product templates and interest rate bands', icon: '💳' },
        { title: 'Notification Templates', desc: 'SMS, email, and WhatsApp notification configuration', icon: '📱' },
      ].map((item) => (
        <div key={item.title} className="card" style={{ cursor: 'pointer' }}>
          <div style={{ fontSize: '1.5rem', marginBottom: 10 }}>{item.icon}</div>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>{item.title}</div>
          <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>{item.desc}</div>
        </div>
      ))}
    </div>
  </div>
);

const PaymentsPage: React.FC = () => (
  <div style={{ padding: '28px 32px' }}>
    <h1 className="page-title">Payments</h1>
    <p className="page-subtitle">Wallet transactions, card payments, and mobile money</p>
    <div className="card" style={{ marginTop: 28, textAlign: 'center', padding: 60 }}>
      <div style={{ fontSize: '3rem', marginBottom: 16 }}>💳</div>
      <div style={{ fontWeight: 600, fontSize: '1.125rem', marginBottom: 8 }}>Payments module</div>
      <div style={{ color: 'var(--color-text-secondary)' }}>Payment processing integration (Phase 2)</div>
    </div>
  </div>
);

const PatientRepayments: React.FC = () => (
  <div style={{ padding: '28px 32px' }}>
    <h1 className="page-title">Repayments</h1>
    <p className="page-subtitle">Your active repayment schedules</p>
    <div className="card" style={{ marginTop: 28, textAlign: 'center', padding: 60 }}>
      <div style={{ fontSize: '3rem', marginBottom: 16 }}>📅</div>
      <div style={{ fontWeight: 600 }}>See Financing page for your active payment plan</div>
    </div>
  </div>
);

const PatientHistory: React.FC = () => (
  <div style={{ padding: '28px 32px' }}>
    <h1 className="page-title">Payment History</h1>
    <p className="page-subtitle">All payments made to date</p>
    <div className="card" style={{ marginTop: 28 }}>
      {[
        { date: '15 Apr 2026', desc: 'Wallet payment — Caesarean Section', amount: 15000, type: 'paid' },
        { date: '14 Apr 2026', desc: 'Consultation — Reliance HMO covered', amount: 29500, type: 'covered' },
        { date: '10 Apr 2026', desc: 'Instalment 1 — Knee replacement BNPL', amount: 9747, type: 'paid' },
      ].map((tx, i) => (
        <div key={i} className="flex items-center justify-between" style={{ padding: '14px 0', borderBottom: '1px solid var(--color-border)' }}>
          <div>
            <div style={{ fontWeight: 500 }}>{tx.desc}</div>
            <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', marginTop: 2 }}>{tx.date}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: tx.type === 'covered' ? 'var(--color-success)' : 'var(--color-text)' }}>
              ₦{tx.amount.toLocaleString()}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', textTransform: 'capitalize' }}>{tx.type}</div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const PatientDisputes: React.FC = () => (
  <div style={{ padding: '28px 32px' }}>
    <h1 className="page-title">Disputes &amp; Support</h1>
    <p className="page-subtitle">Report a billing concern</p>
    <div className="card" style={{ marginTop: 28 }}>
      <div className="form-group" style={{ marginBottom: 16 }}>
        <label className="form-label">Which bill are you disputing?</label>
        <select className="form-select"><option>BILL001 — Caesarean Section — ₦100,000</option></select>
      </div>
      <div className="form-group" style={{ marginBottom: 16 }}>
        <label className="form-label">Reason</label>
        <textarea className="form-input" rows={3} placeholder="Describe the charge you believe is incorrect..." style={{ resize: 'vertical' }} />
      </div>
      <button className="btn btn-primary">Submit Dispute</button>
    </div>
  </div>
);

// ─── Role Switcher Modal (needs useNavigate — lives inside BrowserRouter) ───

const getDefaultRoute = (r: UserRole) => {
  if (r === 'patient') return '/patient';
  if (r === 'insurer') return '/partner/insurer';
  if (r === 'subsidy_manager') return '/partner/subsidy';
  if (r === 'financier') return '/partner/financier';
  return '/provider';
};

interface RoleSwitcherModalProps {
  onClose: () => void;
  onRoleChange: (r: UserRole) => void;
}

const RoleSwitcherModal: React.FC<RoleSwitcherModalProps> = ({ onClose, onRoleChange }) => {
  const navigate = useNavigate();
  const handleLogin = (r: UserRole) => {
    onRoleChange(r);
    onClose();
    navigate(getDefaultRoute(r));
  };
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" style={{ maxWidth: 480 }} onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div className="text-h4">Switch Portal Role</div>
          <button className="btn btn-ghost btn-icon btn-sm" onClick={onClose}>✕</button>
        </div>
        <div style={{ padding: '0 28px 28px' }}>
          <LoginPage onLogin={handleLogin} />
        </div>
      </div>
    </div>
  );
};

// ─── Inner App (inside BrowserRouter) ──────────────────────────────────────

interface InnerAppProps {
  role: UserRole;
  onRoleChange: (r: UserRole) => void;
}

const InnerApp: React.FC<InnerAppProps> = ({ role, onRoleChange }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showRolePicker, setShowRolePicker] = useState(false);
  const defaultRoute = getDefaultRoute(role);

  return (
    <>
      {showRolePicker && (
        <RoleSwitcherModal
          onClose={() => setShowRolePicker(false)}
          onRoleChange={onRoleChange}
        />
      )}
      <div className="app-shell">
        <Sidebar role={role} collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
        <div className={`main-content ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
          <Topbar role={role} onRoleChange={() => setShowRolePicker(true)} />
          <main style={{ overflowY: 'auto', height: 'calc(100vh - 64px)' }}>
            <Routes>
              {/* Provider routes */}
              <Route path="/provider" element={<ProviderDashboard />} />
              <Route path="/provider/patients" element={<PatientsList />} />
              <Route path="/provider/encounters" element={<EncountersList />} />
              <Route path="/provider/assurance" element={<AssuranceDecision />} />
              <Route path="/provider/billing" element={<BillingScreen />} />
              <Route path="/provider/claims" element={<ClaimsDashboard />} />
              <Route path="/provider/subsidies" element={<SubsidyPanel />} />
              <Route path="/provider/financing" element={<FinancingPanel />} />
              <Route path="/provider/payments" element={<PaymentsPage />} />
              <Route path="/provider/disputes" element={<DisputesReconciliation />} />
              <Route path="/provider/ledger" element={<LedgerView />} />
              <Route path="/provider/analytics" element={<ReportsAnalytics />} />
              <Route path="/provider/config" element={<AdminConfig />} />

              {/* Patient routes */}
              <Route path="/patient" element={<PatientBillOverview />} />
              <Route path="/patient/coverage" element={<PatientCoverage />} />
              <Route path="/patient/claims" element={<PatientClaimsTracking />} />
              <Route path="/patient/financing" element={<PatientFinancing />} />
              <Route path="/patient/repayments" element={<PatientRepayments />} />
              <Route path="/patient/history" element={<PatientHistory />} />
              <Route path="/patient/disputes" element={<PatientDisputes />} />

              {/* Partner routes */}
              <Route path="/partner/insurer" element={<InsurerPortal />} />
              <Route path="/partner/subsidy" element={<SubsidyNGOPortal />} />
              <Route path="/partner/financier" element={<FinancierPortal />} />

              {/* Default */}
              <Route path="*" element={<Navigate to={defaultRoute} replace />} />
            </Routes>
          </main>
        </div>
      </div>
    </>
  );
};

// ─── Root App ────────────────────────────────────────────────────────────────

function App() {
  const [role, setRole] = useState<UserRole | null>(null);

  return (
    <BrowserRouter>
      {!role ? (
        <LoginPage onLogin={(r) => setRole(r)} />
      ) : (
        <InnerApp role={role} onRoleChange={(r) => setRole(r)} />
      )}
    </BrowserRouter>
  );
}

export default App;
