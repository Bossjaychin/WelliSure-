import React from 'react';
import { disputes } from '../../data/mockData';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { format } from 'date-fns';
import { AlertCircle, CheckCircle } from 'lucide-react';

export const DisputesReconciliation: React.FC = () => {
  return (
    <div style={{ padding: '28px 32px' }}>
      <div style={{ marginBottom: 28 }}>
        <h1 className="page-title">Disputes & Reconciliation</h1>
        <p className="page-subtitle">Billing disputes and payment reconciliation management</p>
      </div>

      <div className="grid-2" style={{ marginBottom: 28 }}>
        {[
          { label: 'Open Disputes', value: disputes.filter(d => d.status === 'open').length, color: 'var(--color-danger)' },
          { label: 'Under Review', value: disputes.filter(d => d.status === 'under_review').length, color: 'var(--color-warning)' },
          { label: 'Total Disputed Amount', value: `₦${disputes.reduce((s, d) => s + d.amount, 0).toLocaleString()}`, color: 'var(--color-text)' },
          { label: 'Resolved', value: disputes.filter(d => d.status === 'resolved').length, color: 'var(--color-success)' },
        ].map((s) => (
          <div key={s.label} className="card">
            <div className="stat-label">{s.label}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.75rem', fontWeight: 700, color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--color-border)' }}>
          <div className="text-h4">Active Disputes</div>
        </div>
        {disputes.map((d) => (
          <div key={d.id} style={{ padding: '20px', borderBottom: '1px solid var(--color-border)' }}>
            <div className="flex items-start gap-4">
              <div style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                background: d.status === 'open' ? 'var(--color-danger-dim)' : 'var(--color-warning-dim)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                color: d.status === 'open' ? 'var(--color-danger)' : 'var(--color-warning)',
              }}>
                <AlertCircle size={18} />
              </div>
              <div style={{ flex: 1 }}>
                <div className="flex items-center gap-3 mb-1">
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: 'var(--color-primary)' }}>{d.id}</span>
                  <span style={{ fontWeight: 600 }}>{d.patientName}</span>
                  <StatusBadge state={d.status} />
                </div>
                <div style={{ fontSize: '0.9375rem', marginBottom: 6 }}>{d.reason}</div>
                <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>
                  Bill: {d.billId} · Filed {format(new Date(d.createdAt), 'd MMM yyyy HH:mm')}
                </div>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--color-danger)', marginBottom: 8 }}>
                  ₦{d.amount.toLocaleString()}
                </div>
                <div className="flex gap-2">
                  <button className="btn btn-secondary btn-sm">Review</button>
                  <button className="btn btn-success btn-sm"><CheckCircle size={13} /> Resolve</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
