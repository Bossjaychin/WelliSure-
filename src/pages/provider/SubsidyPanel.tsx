import React from 'react';
import { subsidyPrograms, subsidyAllocations } from '../../data/mockData';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { format } from 'date-fns';
import { Plus, TrendingUp } from 'lucide-react';

export const SubsidyPanel: React.FC = () => {
  return (
    <div style={{ padding: '28px 32px' }}>
      <div className="flex items-center justify-between" style={{ marginBottom: 28 }}>
        <div>
          <h1 className="page-title">Subsidies & Social Financing</h1>
          <p className="page-subtitle">WelliSure Shield · Fund allocation and program management</p>
        </div>
        <button className="btn btn-primary btn-sm"><Plus size={14} /> New Allocation</button>
      </div>

      {/* Programs */}
      <div className="text-h3" style={{ marginBottom: 16 }}>Active Programs</div>
      <div className="grid-2" style={{ marginBottom: 28 }}>
        {subsidyPrograms.map((prog) => {
          const utilPct = Math.round((prog.usedBudget / prog.totalBudget) * 100);
          const benefPct = Math.round((prog.beneficiaryCount / prog.maxBeneficiaryCount) * 100);
          return (
            <div key={prog.id} className="card">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: 4 }}>{prog.name}</div>
                  <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>
                    {prog.sponsor} · <span className="badge badge-neutral" style={{ fontSize: '0.7rem', padding: '2px 8px' }}>{prog.type}</span>
                  </div>
                </div>
                <span className={`badge ${prog.active ? 'badge-success' : 'badge-neutral'}`}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: prog.active ? 'var(--color-success)' : 'var(--color-text-muted)', display: 'inline-block' }} />
                  {prog.active ? 'Active' : 'Inactive'}
                </span>
              </div>

              <div className="grid-2" style={{ gap: 16, marginBottom: 16 }}>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Budget Used</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '1.1rem', marginBottom: 6 }}>
                    ₦{(prog.usedBudget / 1000000).toFixed(1)}M / ₦{(prog.totalBudget / 1000000).toFixed(0)}M
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${utilPct}%`, background: utilPct > 85 ? 'var(--color-danger)' : utilPct > 60 ? 'var(--color-warning)' : 'var(--color-success)' }} />
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: 4 }}>{utilPct}% utilised</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Beneficiaries</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '1.1rem', marginBottom: 6 }}>
                    {prog.beneficiaryCount.toLocaleString()} / {prog.maxBeneficiaryCount.toLocaleString()}
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${benefPct}%`, background: 'var(--color-primary)' }} />
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: 4 }}>{benefPct}% capacity</div>
                </div>
              </div>

              <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
                {prog.conditions.slice(0, 3).map(c => (
                  <span key={c} className="badge badge-primary" style={{ fontSize: '0.7rem' }}>{c}</span>
                ))}
              </div>

              <div style={{ marginTop: 12, fontSize: '0.8125rem', color: 'var(--color-text-secondary)', display: 'flex', justifyContent: 'space-between' }}>
                <span>Ends {format(new Date(prog.endDate), 'd MMM yyyy')}</span>
                <span>{prog.geographies.slice(0, 2).join(', ')}{prog.geographies.length > 2 ? ` +${prog.geographies.length - 2}` : ''}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent allocations */}
      <div className="text-h3" style={{ marginBottom: 16 }}>Recent Allocations</div>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Allocation ID</th>
              <th>Patient</th>
              <th>Program</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Matched</th>
              <th>Reason</th>
            </tr>
          </thead>
          <tbody>
            {subsidyAllocations.map((a) => (
              <tr key={a.id}>
                <td><span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: 'var(--color-primary)' }}>{a.id}</span></td>
                <td style={{ fontWeight: 500 }}>{a.patientName}</td>
                <td style={{ maxWidth: 200 }}>
                  <div className="truncate" style={{ fontSize: '0.875rem' }}>{a.programName}</div>
                </td>
                <td><span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--color-success)' }}>₦{a.amount.toLocaleString()}</span></td>
                <td><StatusBadge state={a.state} /></td>
                <td style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>
                  {format(new Date(a.matchedAt), 'HH:mm, d MMM')}
                </td>
                <td style={{ maxWidth: 220 }}>
                  <div className="truncate" style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>{a.reason}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
