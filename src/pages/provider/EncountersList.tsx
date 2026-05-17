import React from 'react';
import { encounters, assuranceDecisions } from '../../data/mockData';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { format } from 'date-fns';
import { Shield, AlertTriangle, Plus } from 'lucide-react';

export const EncountersList: React.FC = () => {
  return (
    <div style={{ padding: '28px 32px' }}>
      <div className="flex items-center justify-between" style={{ marginBottom: 28 }}>
        <div>
          <h1 className="page-title">Encounters</h1>
          <p className="page-subtitle">Clinical encounters and their financial assurance status</p>
        </div>
        <button className="btn btn-primary btn-sm"><Plus size={14} /> New Encounter</button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {encounters.map((enc) => {
          const decision = assuranceDecisions.find(d => d.encounterId === enc.id);
          return (
            <div key={enc.id} className="card" style={{ padding: '20px 24px' }}>
              <div className="flex items-start gap-4">
                <div style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: enc.type === 'emergency' ? 'var(--color-danger-dim)' : 'var(--color-primary-dim)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  color: enc.type === 'emergency' ? 'var(--color-danger)' : 'var(--color-primary)',
                }}>
                  {enc.type === 'emergency' ? <AlertTriangle size={20} /> : <Shield size={20} />}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="flex items-start justify-between">
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '1.0625rem', marginBottom: 2 }}>{enc.description}</div>
                      <div style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: 6 }}>
                        {enc.patient.firstName} {enc.patient.lastName} · {enc.clinicianName}
                      </div>
                      <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', marginBottom: 10 }}>
                        {enc.diagnosis}
                      </div>
                      <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
                        <span className={`badge ${enc.type === 'emergency' ? 'badge-danger' : enc.type === 'inpatient' ? 'badge-insurance' : 'badge-neutral'}`}>
                          {enc.type}
                        </span>
                        {decision && <StatusBadge state={decision.state} />}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right', flexShrink: 0, marginLeft: 16 }}>
                      {decision && (
                        <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '1.25rem', color: decision.treatmentCanProceed ? 'var(--color-success)' : 'var(--color-danger)', marginBottom: 4 }}>
                          ₦{decision.totalAmount.toLocaleString()}
                        </div>
                      )}
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                        {format(new Date(enc.createdAt), 'HH:mm, d MMM')}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
