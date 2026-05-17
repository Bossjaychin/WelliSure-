import React from 'react';
import { ledgerEntries } from '../../data/mockData';
import { format } from 'date-fns';
import { Lock, Download } from 'lucide-react';

const eventColors: Record<string, string> = {
  'assurance.requested': '#6366F1',
  'assurance.approved': '#10B981',
  'assurance.overridden_for_emergency': '#F43F5E',
  'insurer.eligibility.checked': '#3B82F6',
  'subsidy.matched': '#10B981',
  'credit.offer.generated': '#F59E0B',
  'claim.created': '#6366F1',
  'claim.submitted': '#6366F1',
  'claim.approved': '#10B981',
  'payment.received': '#00D4B4',
};

export const LedgerView: React.FC = () => {
  return (
    <div style={{ padding: '28px 32px' }}>
      <div className="flex items-center justify-between" style={{ marginBottom: 28 }}>
        <div>
          <h1 className="page-title">Audit Ledger</h1>
          <p className="page-subtitle">WelliSure Ledger · Immutable financial event trail</p>
        </div>
        <div className="flex gap-2">
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px', background: 'var(--color-success-dim)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 8, fontSize: '0.8125rem', color: 'var(--color-success)' }}>
            <Lock size={13} /> Immutable
          </div>
          <button className="btn btn-secondary btn-sm"><Download size={14} /> Export</button>
        </div>
      </div>

      <div className="card">
        <div className="timeline" style={{ paddingLeft: 32 }}>
          {ledgerEntries.map((entry, i) => {
            const color = eventColors[entry.eventType] ?? 'var(--color-text-muted)';
            return (
              <div key={entry.id} className="timeline-item">
                <div className="timeline-dot" style={{ background: color, left: -24 }} />
                <div className="timeline-content">
                  <div className="flex items-start justify-between">
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="flex items-center gap-2 mb-1">
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color, background: `${color}18`, padding: '2px 8px', borderRadius: 4 }}>
                          {entry.eventType}
                        </span>
                        {entry.encounterId && (
                          <span style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', fontFamily: 'var(--font-mono)' }}>
                            {entry.encounterId}
                          </span>
                        )}
                      </div>
                      <div style={{ fontWeight: 500, fontSize: '0.9375rem', marginBottom: 4 }}>
                        {entry.description}
                      </div>
                      <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>
                        {entry.actor} · <span style={{ textTransform: 'capitalize', color: 'var(--color-text-muted)' }}>{entry.actorRole.replace('_', ' ')}</span>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right', flexShrink: 0, marginLeft: 16 }}>
                      {entry.credit !== undefined && (
                        <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--color-success)', fontSize: '0.9375rem' }}>
                          +₦{entry.credit.toLocaleString()}
                        </div>
                      )}
                      {entry.debit !== undefined && (
                        <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--color-danger)', fontSize: '0.9375rem' }}>
                          −₦{entry.debit.toLocaleString()}
                        </div>
                      )}
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: 2 }}>
                        {format(new Date(entry.timestamp), 'HH:mm:ss')}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>
                        {format(new Date(entry.timestamp), 'd MMM yyyy')}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
