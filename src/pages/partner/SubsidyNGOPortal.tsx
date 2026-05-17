import React, { useState } from 'react';
import { subsidyPrograms, subsidyAllocations, claims } from '../../data/mockData';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { format } from 'date-fns';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { CheckCircle, Clock, XCircle, FileText } from 'lucide-react';

const impactData = [
  { name: 'Oct', beneficiaries: 312 },
  { name: 'Nov', beneficiaries: 389 },
  { name: 'Dec', beneficiaries: 445 },
  { name: 'Jan', beneficiaries: 521 },
  { name: 'Feb', beneficiaries: 634 },
  { name: 'Mar', beneficiaries: 780 },
  { name: 'Apr', beneficiaries: 924 },
];

export const SubsidyNGOPortal: React.FC = () => {
  const [tab, setTab] = useState<'programs' | 'approvals' | 'impact'>('programs');

  return (
    <div style={{ padding: '28px 32px' }}>
      <div style={{ marginBottom: 28 }}>
        <h1 className="page-title">Subsidy / NGO Partner Portal</h1>
        <p className="page-subtitle">WelliSure Shield · Fund management and impact reporting</p>
      </div>

      {/* KPIs */}
      <div className="grid-4" style={{ marginBottom: 28 }}>
        {[
          { label: 'Total Disbursed', value: `₦${((18500000 + 89000000 + 6200000) / 1000000).toFixed(0)}M`, color: 'var(--color-success)' },
          { label: 'Beneficiaries Served', value: '7,234', color: 'var(--color-primary)' },
          { label: 'Active Programs', value: subsidyPrograms.filter(p => p.active).length, color: 'var(--color-text)' },
          { label: 'Pending Approvals', value: subsidyAllocations.filter(a => a.state === 'pending_approval').length, color: 'var(--color-warning)' },
        ].map((s) => (
          <div key={s.label} className="card">
            <div className="stat-label">{s.label}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.75rem', fontWeight: 700, color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="tab-group" style={{ marginBottom: 24, width: 'fit-content' }}>
        {(['programs', 'approvals', 'impact'] as const).map(t => (
          <button key={t} className={`tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {tab === 'programs' && (
        <div className="grid-2">
          {subsidyPrograms.map((prog) => {
            const utilisation = Math.round((prog.usedBudget / prog.totalBudget) * 100);
            return (
              <div key={prog.id} className="card">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: 4 }}>{prog.name}</div>
                    <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>{prog.sponsor}</div>
                  </div>
                  <StatusBadge state={prog.active ? 'active' : 'expired'} />
                </div>
                <div style={{ marginBottom: 12 }}>
                  <div className="flex items-center justify-between mb-2">
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Budget utilisation</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', fontWeight: 600 }}>{utilisation}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{
                      width: `${utilisation}%`,
                      background: utilisation > 85 ? 'var(--color-danger)' : utilisation > 65 ? 'var(--color-warning)' : 'var(--color-success)',
                    }} />
                  </div>
                  <div className="flex justify-between mt-2">
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>₦{(prog.usedBudget / 1000000).toFixed(1)}M used</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>₦{(prog.totalBudget / 1000000).toFixed(0)}M total</span>
                  </div>
                </div>
                <div className="flex items-center justify-between" style={{ fontSize: '0.8125rem' }}>
                  <span style={{ color: 'var(--color-text-secondary)' }}>
                    {prog.beneficiaryCount.toLocaleString()} / {prog.maxBeneficiaryCount.toLocaleString()} beneficiaries
                  </span>
                  <span style={{ color: 'var(--color-text-muted)' }}>
                    Ends {format(new Date(prog.endDate), 'd MMM')}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'approvals' && (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          {subsidyAllocations.map((alloc) => (
            <div key={alloc.id} style={{ padding: '20px', borderBottom: '1px solid var(--color-border)', display: 'flex', alignItems: 'flex-start', gap: 16 }}>
              <div style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                background: alloc.state === 'committed' ? 'var(--color-success-dim)' : alloc.state === 'pending_approval' ? 'var(--color-warning-dim)' : 'var(--color-primary-dim)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: alloc.state === 'committed' ? 'var(--color-success)' : alloc.state === 'pending_approval' ? 'var(--color-warning)' : 'var(--color-primary)',
                flexShrink: 0,
              }}>
                {alloc.state === 'committed' ? <CheckCircle size={18} /> : alloc.state === 'pending_approval' ? <Clock size={18} /> : <CheckCircle size={18} />}
              </div>
              <div style={{ flex: 1 }}>
                <div className="flex items-center gap-2 mb-1">
                  <span style={{ fontWeight: 600 }}>{alloc.patientName}</span>
                  <StatusBadge state={alloc.state} />
                </div>
                <div style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: 4 }}>{alloc.programName}</div>
                <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>{alloc.reason}</div>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--color-success)', marginBottom: 8 }}>
                  ₦{alloc.amount.toLocaleString()}
                </div>
                {alloc.state === 'pending_approval' && (
                  <div className="flex gap-2">
                    <button className="btn btn-danger btn-sm"><XCircle size={13} /></button>
                    <button className="btn btn-success btn-sm"><CheckCircle size={13} /> Approve</button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'impact' && (
        <div>
          <div className="card" style={{ marginBottom: 20 }}>
            <div className="text-h4" style={{ marginBottom: 4 }}>Beneficiaries Served — Lagos MCH Grant</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: 20 }}>Monthly cumulative beneficiaries</div>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={impactData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.4} />
                <XAxis dataKey="name" tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: 'var(--color-surface-elevated)', border: '1px solid var(--color-border)', borderRadius: 8 }} />
                <Bar dataKey="beneficiaries" name="Beneficiaries" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid-3">
            {[
              { label: 'Avg support per beneficiary', value: '₦20,020' },
              { label: 'Top condition funded', value: 'Maternal care' },
              { label: 'Top geography', value: 'Lagos Island' },
            ].map(s => (
              <div key={s.label} className="card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>{s.label}</div>
                <div style={{ fontWeight: 700, fontSize: '1.25rem', color: 'var(--color-primary)' }}>{s.value}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
