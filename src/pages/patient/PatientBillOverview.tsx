import React from 'react';
import { bills, assuranceDecisions } from '../../data/mockData';
import { PaymentAllocationBar } from '../../components/shared/PaymentAllocationBar';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { AssuranceGauge } from '../../components/shared/AssuranceGauge';
import { format } from 'date-fns';
import { CheckCircle, HelpCircle, CreditCard, AlertTriangle } from 'lucide-react';

export const PatientBillOverview: React.FC = () => {
  const bill = bills[0]; // Adaeze's bill
  const decision = assuranceDecisions[0];

  return (
    <div style={{ padding: '28px 32px', maxWidth: 800, margin: '0 auto' }}>
      <div style={{ marginBottom: 32 }}>
        <h1 className="page-title">Your Bill</h1>
        <p className="page-subtitle">Transparent breakdown of your care costs and coverage</p>
      </div>

      {/* Care assured banner */}
      <div className="assurance-confirmed glow-animate" style={{ marginBottom: 24 }}>
        <div className="flex items-center gap-4">
          <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'rgba(16,185,129,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <CheckCircle size={24} color="var(--color-success)" />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '1.25rem', color: 'var(--color-success)' }}>Your care is financially covered ✓</div>
            <div style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginTop: 2 }}>
              WelliSure has arranged payment through insurance, subsidy, and a zero-interest payment plan.
            </div>
          </div>
          <div style={{ marginLeft: 'auto' }}>
            <AssuranceGauge coveragePercentage={100} totalAmount={bill.total} uncoveredAmount={0} size={90} />
          </div>
        </div>
      </div>

      {/* Bill summary */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div className="flex items-center justify-between mb-4">
          <div className="text-h4">Bill Summary</div>
          <StatusBadge state={bill.state} />
        </div>

        <div style={{ background: 'var(--color-surface-elevated)', borderRadius: 10, padding: '16px 20px', marginBottom: 16 }}>
          <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Total care cost</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '2.5rem', fontWeight: 800, color: 'var(--color-text)' }}>
            ₦{bill.total.toLocaleString()}
          </div>
          <div style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginTop: 4 }}>
            {'Caesarean Section — Lagos University Teaching Hospital'}
          </div>
        </div>

        {/* What pays for this */}
        <div style={{ marginBottom: 4 }}>
          <div style={{ fontWeight: 600, fontSize: '0.9375rem', marginBottom: 12 }}>What pays for this care:</div>
          <PaymentAllocationBar allocations={decision.allocations} total={decision.totalAmount} />
        </div>
      </div>

      {/* Plain language breakdown */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div className="text-h4" style={{ marginBottom: 16 }}>Your coverage explained</div>
        {[
          {
            icon: '🏥',
            title: 'Your NHIA insurance covers:',
            amount: 40000,
            detail: 'Your National Health Insurance Authority plan pays for the surgical procedure, lab work, and anaesthesia.',
            color: '#6366F1',
          },
          {
            icon: '🤝',
            title: 'Government subsidy (Lagos MCH Grant) covers:',
            amount: 20000,
            detail: 'You qualify for the Lagos State Maternal & Child Health grant because this is a maternity care case.',
            color: '#10B981',
          },
          {
            icon: '📅',
            title: 'Zero-interest payment plan covers:',
            amount: 25000,
            detail: 'A 3-month interest-free plan through WelliSure Credit bridges the remaining amount. ₦8,334/month.',
            color: '#F59E0B',
          },
          {
            icon: '💳',
            title: 'Your share (from wallet):',
            amount: 15000,
            detail: 'Collected from your WelliPay wallet right now.',
            color: '#F43F5E',
          },
        ].map((item) => (
          <div key={item.title} style={{ display: 'flex', gap: 14, padding: '14px 0', borderBottom: '1px solid var(--color-border)' }}>
            <div style={{ fontSize: '1.5rem', lineHeight: 1, flexShrink: 0, marginTop: 2 }}>{item.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, marginBottom: 4, color: item.color }}>{item.title}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.125rem', fontWeight: 700, marginBottom: 6 }}>₦{item.amount.toLocaleString()}</div>
              <div style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>{item.detail}</div>
            </div>
          </div>
        ))}
      </div>

      {/* What you need to do */}
      <div className="card card-primary-glow" style={{ marginBottom: 20 }}>
        <div className="text-h4" style={{ marginBottom: 16 }}>What you need to do</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="flex items-center gap-3">
            <CheckCircle size={18} color="var(--color-success)" />
            <span style={{ fontSize: '0.9375rem' }}>Insurance claim submitted — awaiting payment (~24 hrs)</span>
          </div>
          <div className="flex items-center gap-3">
            <CheckCircle size={18} color="var(--color-success)" />
            <span style={{ fontSize: '0.9375rem' }}>MCH Grant approved — funds reserved</span>
          </div>
          <div className="flex items-center gap-3">
            <CreditCard size={18} color="var(--color-warning)" />
            <span style={{ fontSize: '0.9375rem', color: 'var(--color-warning)', fontWeight: 500 }}>Review and accept your payment plan below</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3" style={{ flexWrap: 'wrap' }}>
        <button className="btn btn-primary"><CheckCircle size={16} /> Accept payment plan</button>
        <button className="btn btn-secondary"><HelpCircle size={16} /> Dispute a charge</button>
      </div>
    </div>
  );
};
