import React from 'react';
import { claims } from '../../data/mockData';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { format } from 'date-fns';

export const PatientClaimsTracking: React.FC = () => {
  const myClaims = claims.filter(c => c.patientId === 'P001');
  return (
    <div style={{ padding: '28px 32px', maxWidth: 760 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 className="page-title">Your Claims</h1>
        <p className="page-subtitle">Insurance claims filed on your behalf</p>
      </div>
      {myClaims.map(claim => (
        <div key={claim.id} className="card" style={{ marginBottom: 14 }}>
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <StatusBadge state={claim.state} />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{claim.id}</span>
              </div>
              <div style={{ fontWeight: 600, fontSize: '1rem', marginBottom: 4 }}>{claim.insurerName}</div>
              <div style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: 4 }}>{claim.diagnosis}</div>
              <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>Service date: {claim.serviceDate}</div>
              {claim.denialReason && (
                <div style={{ marginTop: 8, padding: '8px 12px', background: 'var(--color-danger-dim)', borderRadius: 8, fontSize: '0.8125rem', color: 'var(--color-danger)' }}>
                  ⚠ {claim.denialReason}
                </div>
              )}
            </div>
            <div style={{ textAlign: 'right', flexShrink: 0 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '1.25rem' }}>₦{claim.amount.toLocaleString()}</div>
              {claim.approvedAmount !== undefined && (
                <div style={{ fontSize: '0.8125rem', color: 'var(--color-success)', marginTop: 2 }}>₦{claim.approvedAmount.toLocaleString()} approved</div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
