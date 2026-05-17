import React from 'react';
import { patients } from '../../data/mockData';
import { Shield, Calendar, AlertTriangle } from 'lucide-react';

export const PatientCoverage: React.FC = () => {
  const patient = patients[0];
  return (
    <div style={{ padding: '28px 32px', maxWidth: 760 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 className="page-title">Your Coverage</h1>
        <p className="page-subtitle">Insurance policies and funding sources linked to your account</p>
      </div>
      {patient.coverageSources.map(cs => (
        <div key={cs.id} className="card" style={{ marginBottom: 16 }}>
          <div className="flex items-start gap-4">
            <div style={{ width: 44, height: 44, borderRadius: 12, background: cs.type === 'insurance' ? 'rgba(99,102,241,0.15)' : cs.type === 'subsidy' ? 'rgba(16,185,129,0.15)' : 'var(--color-primary-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Shield size={20} color={cs.type === 'insurance' ? '#6366F1' : cs.type === 'subsidy' ? '#10B981' : 'var(--color-primary)'} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: '1.0625rem', marginBottom: 2 }}>{cs.name}</div>
              {cs.policyNumber && <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: 'var(--color-text-muted)', marginBottom: 8 }}>{cs.policyNumber}</div>}
              <div className="grid-3" style={{ gap: 12 }}>
                {cs.maxBenefit && <div><div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Total benefit</div><div style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>₦{(cs.maxBenefit / 1000).toFixed(0)}k</div></div>}
                {cs.usedBenefit !== undefined && <div><div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Used</div><div style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--color-warning)' }}>₦{(cs.usedBenefit / 1000).toFixed(0)}k</div></div>}
                {cs.validUntil && <div><div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Valid until</div><div style={{ fontSize: '0.875rem', fontWeight: 500 }}>{cs.validUntil}</div></div>}
              </div>
              {cs.maxBenefit && cs.usedBenefit !== undefined && (
                <div style={{ marginTop: 12 }}>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${(cs.usedBenefit / cs.maxBenefit) * 100}%`, background: 'var(--color-insurance)' }} />
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: 4 }}>
                    ₦{((cs.maxBenefit - cs.usedBenefit) / 1000).toFixed(0)}k remaining
                  </div>
                </div>
              )}
            </div>
            <span className={`badge ${cs.verified ? 'badge-success' : 'badge-warning'}`}>{cs.verified ? 'Verified' : 'Unverified'}</span>
          </div>
        </div>
      ))}
    </div>
  );
};
