import React from 'react';
import { creditOffers, repaymentSchedule } from '../../data/mockData';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { format } from 'date-fns';
import { CreditCard, Calendar, CheckCircle, Clock } from 'lucide-react';

export const FinancingPanel: React.FC = () => {
  const active = creditOffers.filter(o => o.state === 'active' || o.state === 'accepted');
  const pending = creditOffers.filter(o => o.state === 'generated');

  return (
    <div style={{ padding: '28px 32px' }}>
      <div style={{ marginBottom: 28 }}>
        <h1 className="page-title">Financing & BNPL</h1>
        <p className="page-subtitle">WelliSure Credit · Healthcare Buy-Now-Pay-Later</p>
      </div>

      {/* Summary */}
      <div className="grid-4" style={{ marginBottom: 28 }}>
        {[
          { label: 'Active Offers', value: active.length, color: 'var(--color-primary)' },
          { label: 'Pending Acceptance', value: pending.length, color: 'var(--color-warning)' },
          { label: 'Total Financed', value: `₦${creditOffers.filter(o => o.state !== 'declined' && o.state !== 'expired').reduce((s, o) => s + o.principalAmount, 0).toLocaleString()}`, color: 'var(--color-text)' },
          { label: 'Portfolio at Risk', value: '2.1%', color: 'var(--color-success)' },
        ].map((s) => (
          <div key={s.label} className="card">
            <div className="stat-label">{s.label}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.75rem', fontWeight: 700, color: s.color, marginBottom: 4 }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div className="grid-2" style={{ marginBottom: 28 }}>
        {/* Credit offers */}
        <div>
          <div className="text-h3" style={{ marginBottom: 16 }}>Credit Offers</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {creditOffers.map((offer) => (
              <div key={offer.id} className="card">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9375rem' }}>{offer.patient.firstName} {offer.patient.lastName}</div>
                    {offer.sponsor && (
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-primary)', marginTop: 2 }}>{offer.sponsor}</div>
                    )}
                  </div>
                  <StatusBadge state={offer.state} />
                </div>
                <div className="grid-2" style={{ gap: 12, marginBottom: 12 }}>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Principal</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '1.1rem' }}>₦{offer.principalAmount.toLocaleString()}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Monthly</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '1.1rem' }}>₦{offer.monthlyInstalment.toLocaleString()}</div>
                  </div>
                </div>
                <div className="flex items-center justify-between" style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>
                  <span>{offer.tenureMonths} months · {offer.interestRate === 0 ? <span style={{ color: 'var(--color-success)' }}>0% interest</span> : `${offer.interestRate}% p.m.`}</span>
                  <span>Score: {offer.scoreUsed}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Repayment schedule */}
        <div>
          <div className="text-h3" style={{ marginBottom: 16 }}>Repayment Schedule — CRED003</div>
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.25rem', fontWeight: 700 }}>
                  ₦{repaymentSchedule.totalPaid.toLocaleString()} paid
                </div>
                <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', marginTop: 2 }}>
                  of ₦{repaymentSchedule.totalRepayable.toLocaleString()} total
                </div>
              </div>
              <div className="badge badge-primary">{repaymentSchedule.instalments.filter(i => i.status === 'paid').length}/{repaymentSchedule.instalments.length} paid</div>
            </div>
            <div className="progress-bar" style={{ marginBottom: 20 }}>
              <div className="progress-fill" style={{
                width: `${(repaymentSchedule.totalPaid / repaymentSchedule.totalRepayable) * 100}%`,
                background: 'var(--color-primary)',
              }} />
            </div>
            <div style={{ maxHeight: 280, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {repaymentSchedule.instalments.slice(0, 8).map((inst, i) => (
                <div key={i} className="flex items-center justify-between" style={{ padding: '8px 0', borderBottom: '1px solid var(--color-border)' }}>
                  <div className="flex items-center gap-3">
                    <div style={{
                      width: 28,
                      height: 28,
                      borderRadius: '50%',
                      background: inst.status === 'paid' ? 'var(--color-success-dim)' : inst.status === 'overdue' ? 'var(--color-danger-dim)' : 'var(--color-surface-elevated)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: inst.status === 'paid' ? 'var(--color-success)' : inst.status === 'overdue' ? 'var(--color-danger)' : 'var(--color-text-muted)',
                      flexShrink: 0,
                    }}>
                      {inst.status === 'paid' ? <CheckCircle size={14} /> : <Clock size={14} />}
                    </div>
                    <div>
                      <div style={{ fontSize: '0.875rem', fontWeight: 500 }}>Instalment {i + 1}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{format(new Date(inst.dueDate), 'd MMM yyyy')}</div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>₦{inst.amount.toLocaleString()}</div>
                    <div style={{ fontSize: '0.75rem', color: inst.status === 'paid' ? 'var(--color-success)' : 'var(--color-text-muted)', textTransform: 'capitalize' }}>
                      {inst.status}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
