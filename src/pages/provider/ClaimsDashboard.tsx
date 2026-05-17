import React, { useState } from 'react';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { claims } from '../../data/mockData';
import { format } from 'date-fns';
import { AlertCircle, Upload, RefreshCw, Filter, Search } from 'lucide-react';
import type { ClaimState } from '../../types';

const columns: { state: ClaimState; label: string }[] = [
  { state: 'draft', label: 'Draft' },
  { state: 'submitted', label: 'Submitted' },
  { state: 'pending', label: 'Pending' },
  { state: 'approved', label: 'Approved' },
  { state: 'rejected', label: 'Rejected' },
  { state: 'settled', label: 'Settled' },
];

export const ClaimsDashboard: React.FC = () => {
  const [view, setView] = useState<'kanban' | 'list'>('list');
  const [search, setSearch] = useState('');

  const filtered = claims.filter(c =>
    `${c.patient.firstName} ${c.patient.lastName} ${c.id} ${c.insurerName}`.toLowerCase().includes(search.toLowerCase())
  );

  const totalApproved = claims.filter(c => c.state === 'approved' || c.state === 'settled').reduce((s, c) => s + (c.approvedAmount ?? 0), 0);
  const totalPending = claims.filter(c => c.state === 'submitted' || c.state === 'pending').reduce((s, c) => s + c.amount, 0);
  const rejectedCount = claims.filter(c => c.state === 'rejected').length;
  const highRisk = claims.filter(c => (c.denialPredictionScore ?? 0) > 0.3 && c.state === 'submitted');

  return (
    <div style={{ padding: '28px 32px' }}>
      <div className="flex items-center justify-between mb-6" style={{ marginBottom: 28 }}>
        <div>
          <h1 className="page-title">Claims Dashboard</h1>
          <p className="page-subtitle">Insurance claims lifecycle management</p>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-secondary btn-sm"><Filter size={14} /> Filter</button>
          <button className="btn btn-primary btn-sm"><Upload size={14} /> Submit Claims</button>
        </div>
      </div>

      {/* Summary stats */}
      <div className="grid-4" style={{ marginBottom: 28 }}>
        {[
          { label: 'Total Claims', value: claims.length, sub: 'all time' },
          { label: 'Approved / Settled', value: `₦${(totalApproved / 1000000).toFixed(1)}M`, sub: 'recovered' },
          { label: 'Pending Payment', value: `₦${(totalPending / 1000).toFixed(0)}k`, sub: 'in process' },
          { label: 'Rejected', value: rejectedCount, sub: 'requires appeal' },
        ].map((s) => (
          <div key={s.label} className="card">
            <div className="stat-label">{s.label}</div>
            <div className="stat-value" style={{ fontSize: '1.75rem' }}>{s.value}</div>
            <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* High denial risk alert */}
      {highRisk.length > 0 && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: '14px 20px',
          background: 'rgba(244,63,94,0.07)',
          border: '1px solid rgba(244,63,94,0.25)',
          borderRadius: 12,
          marginBottom: 24,
        }}>
          <AlertCircle size={18} color="var(--color-danger)" style={{ flexShrink: 0 }} />
          <div>
            <span style={{ fontWeight: 600, color: 'var(--color-danger)' }}>{highRisk.length} claim{highRisk.length > 1 ? 's' : ''} at high denial risk</span>
            <span style={{ color: 'var(--color-text-secondary)', marginLeft: 8, fontSize: '0.875rem' }}>
              AI predicts {'>'}30% probability of rejection. Review before submitting.
            </span>
          </div>
          <button className="btn btn-danger btn-sm" style={{ marginLeft: 'auto' }}>Review</button>
        </div>
      )}

      {/* Search */}
      <div style={{ position: 'relative', maxWidth: 360, marginBottom: 20 }}>
        <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
        <input
          className="form-input"
          style={{ paddingLeft: 38 }}
          placeholder="Search claims..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Claims table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Claim ID</th>
                <th>Patient</th>
                <th>Insurer</th>
                <th>Diagnosis</th>
                <th>Amount</th>
                <th>Approved</th>
                <th>Denial Risk</th>
                <th>Status</th>
                <th>Date</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((claim) => (
                <tr key={claim.id}>
                  <td>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: 'var(--color-primary)' }}>
                      {claim.id}
                    </span>
                  </td>
                  <td>
                    <div style={{ fontWeight: 500 }}>{claim.patient.firstName} {claim.patient.lastName}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{claim.patient.nhiaId ?? '—'}</div>
                  </td>
                  <td>{claim.insurerName}</td>
                  <td>
                    <div style={{ maxWidth: 160, fontSize: '0.8125rem' }} className="truncate">{claim.diagnosis}</div>
                  </td>
                  <td>
                    <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>₦{claim.amount.toLocaleString()}</span>
                  </td>
                  <td>
                    {claim.approvedAmount !== undefined
                      ? <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-success)' }}>₦{claim.approvedAmount.toLocaleString()}</span>
                      : <span style={{ color: 'var(--color-text-muted)' }}>—</span>}
                  </td>
                  <td>
                    {claim.denialPredictionScore !== undefined ? (
                      <div className="flex items-center gap-2">
                        <div className="progress-bar" style={{ width: 60, height: 6 }}>
                          <div
                            className="progress-fill"
                            style={{
                              width: `${claim.denialPredictionScore * 100}%`,
                              background: claim.denialPredictionScore > 0.5 ? 'var(--color-danger)' : claim.denialPredictionScore > 0.25 ? 'var(--color-warning)' : 'var(--color-success)',
                            }}
                          />
                        </div>
                        <span style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                          {Math.round(claim.denialPredictionScore * 100)}%
                        </span>
                      </div>
                    ) : <span style={{ color: 'var(--color-text-muted)' }}>—</span>}
                  </td>
                  <td><StatusBadge state={claim.state} /></td>
                  <td style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>
                    {format(new Date(claim.createdAt), 'd MMM')}
                  </td>
                  <td>
                    <button className="btn btn-ghost btn-sm btn-icon">
                      <RefreshCw size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
