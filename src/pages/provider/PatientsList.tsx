import React from 'react';
import { patients, encounters, assuranceDecisions } from '../../data/mockData';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { PaymentAllocationBar } from '../../components/shared/PaymentAllocationBar';
import { format } from 'date-fns';
import { Shield, Phone, Mail } from 'lucide-react';

export const PatientsList: React.FC = () => {
  const [selected, setSelected] = React.useState(patients[0].id);
  const patient = patients.find(p => p.id === selected)!;
  const patientEncounters = encounters.filter(e => e.patientId === selected);
  const decision = assuranceDecisions.find(d => d.patientId === selected);

  return (
    <div style={{ padding: '28px 32px' }}>
      <div style={{ marginBottom: 28 }}>
        <h1 className="page-title">Patients</h1>
        <p className="page-subtitle">Financial profiles and coverage overview</p>
      </div>

      <div className="grid-2" style={{ gap: 28, alignItems: 'flex-start' }}>
        {/* Patient list */}
        <div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {patients.map((p) => (
              <div
                key={p.id}
                className={`card ${selected === p.id ? 'card-primary-glow' : ''}`}
                onClick={() => setSelected(p.id)}
                style={{ cursor: 'pointer', padding: '16px 20px' }}
              >
                <div className="flex items-center gap-14">
                  <div style={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--color-primary), #0098a8)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontSize: '0.875rem',
                    color: '#070B14',
                    flexShrink: 0,
                  }}>
                    {p.firstName[0]}{p.lastName[0]}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600 }}>{p.firstName} {p.lastName}</div>
                    <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>{p.nhiaId ?? 'No insurance ID'}</div>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: 2 }}>Affordability</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: p.affordabilityScore > 60 ? 'var(--color-success)' : p.affordabilityScore > 30 ? 'var(--color-warning)' : 'var(--color-danger)' }}>
                      {p.affordabilityScore}/100
                    </div>
                  </div>
                </div>
                {p.tags && (
                  <div className="flex gap-2 mt-2" style={{ flexWrap: 'wrap' }}>
                    {p.tags.map(t => <span key={t} className="badge badge-primary" style={{ fontSize: '0.65rem' }}>{t}</span>)}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Patient detail */}
        <div style={{ position: 'sticky', top: 88 }}>
          <div className="card card-primary-glow" style={{ marginBottom: 16 }}>
            <div className="flex items-start gap-4 mb-4">
              <div style={{
                width: 56,
                height: 56,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--color-primary), #0098a8)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: '1.25rem',
                color: '#070B14',
                flexShrink: 0,
              }}>
                {patient.firstName[0]}{patient.lastName[0]}
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '1.25rem' }}>{patient.firstName} {patient.lastName}</div>
                <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', marginTop: 2 }}>
                  DOB: {format(new Date(patient.dob), 'd MMM yyyy')} · {patient.gender === 'M' ? 'Male' : 'Female'}
                </div>
                <div className="flex items-center gap-3 mt-2">
                  <span className="flex items-center gap-1" style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>
                    <Phone size={12} /> {patient.phone}
                  </span>
                  {patient.email && (
                    <span className="flex items-center gap-1" style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>
                      <Mail size={12} /> {patient.email}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="grid-3" style={{ gap: 12, marginBottom: 16 }}>
              {[
                { l: 'Wallet', v: `₦${patient.walletBalance.toLocaleString()}`, c: 'var(--color-primary)' },
                { l: 'Risk Score', v: `${patient.riskScore}/100`, c: patient.riskScore < 40 ? 'var(--color-success)' : patient.riskScore < 65 ? 'var(--color-warning)' : 'var(--color-danger)' },
                { l: 'Affordability', v: `${patient.affordabilityScore}/100`, c: patient.affordabilityScore > 60 ? 'var(--color-success)' : patient.affordabilityScore > 30 ? 'var(--color-warning)' : 'var(--color-danger)' },
              ].map((s) => (
                <div key={s.l} style={{ background: 'var(--color-surface-elevated)', borderRadius: 10, padding: '12px 14px', textAlign: 'center' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>{s.l}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: s.c, fontSize: '1rem' }}>{s.v}</div>
                </div>
              ))}
            </div>

            {/* Coverage sources */}
            <div style={{ marginBottom: 4 }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Coverage Sources</div>
              {patient.coverageSources.map(cs => (
                <div key={cs.id} className="flex items-center justify-between" style={{ padding: '8px 0', borderBottom: '1px solid var(--color-border)' }}>
                  <div className="flex items-center gap-2">
                    <Shield size={14} color={cs.type === 'insurance' ? '#6366F1' : cs.type === 'subsidy' ? '#10B981' : 'var(--color-primary)'} />
                    <div>
                      <div style={{ fontSize: '0.875rem', fontWeight: 500 }}>{cs.name}</div>
                      {cs.policyNumber && (
                        <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontFamily: 'var(--font-mono)' }}>{cs.policyNumber}</div>
                      )}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    {cs.maxBenefit && (
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.875rem' }}>₦{(cs.maxBenefit / 1000).toFixed(0)}k</div>
                    )}
                    <span className={`badge ${cs.verified ? 'badge-success' : 'badge-warning'}`} style={{ fontSize: '0.6rem', padding: '1px 6px' }}>
                      {cs.verified ? 'Verified' : 'Unverified'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Latest assurance */}
          {decision && (
            <div className="card">
              <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Latest Assurance</div>
              <PaymentAllocationBar allocations={decision.allocations} total={decision.totalAmount} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
