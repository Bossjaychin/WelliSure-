import React from 'react';
import { claims } from '../../data/mockData';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { format } from 'date-fns';
import { CheckCircle, XCircle, Clock, AlertCircle } from 'lucide-react';

export const InsurerPortal: React.FC = () => {
  const pending = claims.filter(c => c.state === 'submitted' || c.state === 'pending');
  const settled = claims.filter(c => c.state === 'settled' || c.state === 'approved');

  return (
    <div style={{ padding: '28px 32px' }}>
      <div style={{ marginBottom: 28 }}>
        <h1 className="page-title">Insurer / HMO Portal</h1>
        <p className="page-subtitle">Claims review, eligibility verification, and remittance management</p>
      </div>

      <div className="grid-4" style={{ marginBottom: 28 }}>
        {[
          { label: 'Pending Review', value: pending.length, icon: <Clock size={18} />, color: '#F59E0B' },
          { label: 'Approved / Settled', value: settled.length, icon: <CheckCircle size={18} />, color: '#10B981' },
          { label: 'Total Payable', value: `₦${(settled.reduce((s, c) => s + (c.approvedAmount ?? 0), 0) / 1000).toFixed(0)}k`, icon: <CheckCircle size={18} />, color: '#00D4B4' },
          { label: 'Rejected', value: claims.filter(c => c.state === 'rejected').length, icon: <XCircle size={18} />, color: '#F43F5E' },
        ].map((s) => (
          <div key={s.label} className="card">
            <div className="stat-label">{s.label}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.75rem', fontWeight: 700, color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Pending claims */}
      <div className="text-h3" style={{ marginBottom: 16 }}>Claims Awaiting Decision</div>
      <div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: 24 }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Claim ID</th>
              <th>Patient</th>
              <th>Policy</th>
              <th>Diagnosis</th>
              <th>Amount</th>
              <th>Denial Risk</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {claims.map(claim => (
              <tr key={claim.id}>
                <td><span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: 'var(--color-primary)' }}>{claim.id}</span></td>
                <td style={{ fontWeight: 500 }}>{claim.patient.firstName} {claim.patient.lastName}</td>
                <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>{claim.policyNumber}</td>
                <td style={{ maxWidth: 180 }}><div className="truncate" style={{ fontSize: '0.8125rem' }}>{claim.diagnosis}</div></td>
                <td><span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>₦{claim.amount.toLocaleString()}</span></td>
                <td>
                  {claim.denialPredictionScore !== undefined ? (
                    <div className="flex items-center gap-2">
                      <div className="progress-bar" style={{ width: 50, height: 5 }}>
                        <div className="progress-fill" style={{
                          width: `${claim.denialPredictionScore * 100}%`,
                          background: claim.denialPredictionScore > 0.5 ? 'var(--color-danger)' : claim.denialPredictionScore > 0.25 ? 'var(--color-warning)' : 'var(--color-success)',
                        }} />
                      </div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>{Math.round(claim.denialPredictionScore * 100)}%</span>
                    </div>
                  ) : '—'}
                </td>
                <td><StatusBadge state={claim.state} /></td>
                <td>
                  <div className="flex gap-2">
                    <button className="btn btn-success btn-sm" style={{ fontSize: '0.75rem', padding: '4px 10px' }}>Approve</button>
                    <button className="btn btn-danger btn-sm" style={{ fontSize: '0.75rem', padding: '4px 10px' }}>Reject</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
