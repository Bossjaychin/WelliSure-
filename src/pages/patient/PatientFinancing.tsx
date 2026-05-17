import React from 'react';
import { creditOffers, repaymentSchedule } from '../../data/mockData';
import { format } from 'date-fns';
import { CheckCircle, Clock, AlertTriangle } from 'lucide-react';

export const PatientFinancing: React.FC = () => {
  const offer = creditOffers[0];
  return (
    <div style={{ padding: '28px 32px', maxWidth: 760 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 className="page-title">Payment Plan</h1>
        <p className="page-subtitle">Your zero-interest care financing from WelliSure Credit</p>
      </div>
      <div className="card card-primary-glow" style={{ marginBottom: 20 }}>
        <div style={{ fontWeight: 700, fontSize: '1.25rem', color: 'var(--color-primary)', marginBottom: 4 }}>{offer.sponsor}</div>
        <div style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: 20 }}>No interest. No hidden fees. Care first, pay later.</div>
        <div className="grid-3" style={{ gap: 16, marginBottom: 20 }}>
          <div style={{ background: 'var(--color-surface-elevated)', borderRadius: 10, padding: '14px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>Total Amount</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.5rem', fontWeight: 700 }}>₦{offer.principalAmount.toLocaleString()}</div>
          </div>
          <div style={{ background: 'var(--color-surface-elevated)', borderRadius: 10, padding: '14px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>Monthly Payment</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-primary)' }}>₦{offer.monthlyInstalment.toLocaleString()}</div>
          </div>
          <div style={{ background: 'var(--color-success-dim)', borderRadius: 10, padding: '14px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>Interest</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-success)' }}>0%</div>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="btn btn-primary"><CheckCircle size={16} /> Accept this plan</button>
          <button className="btn btn-secondary">See alternatives</button>
        </div>
      </div>

      <div className="card">
        <div className="text-h4" style={{ marginBottom: 16 }}>Monthly schedule</div>
        {repaymentSchedule.instalments.map((inst, i) => (
          <div key={i} className="flex items-center justify-between" style={{ padding: '10px 0', borderBottom: '1px solid var(--color-border)' }}>
            <div className="flex items-center gap-3">
              <div style={{ width: 28, height: 28, borderRadius: '50%', background: inst.status === 'paid' ? 'var(--color-success-dim)' : 'var(--color-surface-elevated)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {inst.status === 'paid' ? <CheckCircle size={14} color="var(--color-success)" /> : <Clock size={14} color="var(--color-text-muted)" />}
              </div>
              <div>
                <div style={{ fontWeight: 500, fontSize: '0.875rem' }}>Month {i + 1}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{format(new Date(inst.dueDate), 'd MMM yyyy')}</div>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>₦{inst.amount.toLocaleString()}</div>
              <div style={{ fontSize: '0.75rem', color: inst.status === 'paid' ? 'var(--color-success)' : 'var(--color-text-muted)', textTransform: 'capitalize' }}>{inst.status}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
