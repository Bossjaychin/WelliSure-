import React from 'react';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { Shield, FileText, Layers, CreditCard, TrendingUp, AlertTriangle, Clock, CheckCircle } from 'lucide-react';
import { StatCard } from '../../components/shared/StatCard';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { assuranceOverTime, claimsByStatus, bills, claims, encounters, assuranceDecisions } from '../../data/mockData';
import type { KpiMetric } from '../../types';
import { format } from 'date-fns';

const kpis: KpiMetric[] = [
  { label: 'Assured Care Value', value: '₦147M', trend: 8.2, trendDirection: 'up', positive: true },
  { label: 'Assurance Success Rate', value: '93%', trend: 4.5, trendDirection: 'up', positive: true },
  { label: 'Avg Time to Clearance', value: '4.2 min', trend: -12.3, trendDirection: 'down', positive: true },
  { label: 'Claims Approval Rate', value: '87%', trend: 2.1, trendDirection: 'up', positive: true },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="card" style={{ padding: '10px 14px', minWidth: 160 }}>
        <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', marginBottom: 6 }}>{label}</div>
        {payload.map((p: any) => (
          <div key={p.name} className="flex items-center gap-2" style={{ fontSize: '0.875rem', marginBottom: 2 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: p.color, display: 'inline-block' }} />
            <span style={{ color: 'var(--color-text-secondary)' }}>{p.name}:</span>
            <span style={{ color: 'var(--color-text)', fontFamily: 'var(--font-mono)' }}>{p.value}{typeof p.value === 'number' && p.value < 200 ? '%' : ''}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export const ProviderDashboard: React.FC = () => {
  const pendingAssurance = encounters.filter(e => e.status === 'active');

  return (
    <div style={{ padding: '28px 32px' }}>
      {/* Page header */}
      <div className="page-header">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="page-title">Provider Dashboard</h1>
            <p className="page-subtitle">Real-time overview · {format(new Date(), 'EEEE, d MMMM yyyy')}</p>
          </div>
          <div className="flex gap-2">
            <button className="btn btn-secondary btn-sm">
              <Clock size={14} /> Last 30 days
            </button>
            <button className="btn btn-primary btn-sm">
              <Shield size={14} /> New Assurance
            </button>
          </div>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid-4" style={{ marginBottom: 28 }}>
        {kpis.map((kpi) => (
          <StatCard key={kpi.label} metric={kpi} accent={kpi.label === 'Assurance Success Rate'} />
        ))}
      </div>

      {/* Charts row */}
      <div className="grid-2" style={{ marginBottom: 28 }}>
        {/* Assurance trend */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-h4">Assurance Outcomes</div>
              <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', marginTop: 2 }}>Monthly breakdown (%)</div>
            </div>
            <div className="badge badge-success"><span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--color-success)', display: 'inline-block' }} /> Live</div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={assuranceOverTime}>
              <defs>
                <linearGradient id="colorAssured" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorPartial" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.4} />
              <XAxis dataKey="name" tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="assured" name="Assured" stroke="#10B981" fill="url(#colorAssured)" strokeWidth={2} />
              <Area type="monotone" dataKey="partial" name="Partial" stroke="#F59E0B" fill="url(#colorPartial)" strokeWidth={2} />
              <Area type="monotone" dataKey="failed" name="Failed" stroke="#F43F5E" fill="none" strokeWidth={2} strokeDasharray="4 4" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Claims donut */}
        <div className="card">
          <div className="text-h4 mb-4">Claims by Status</div>
          <div className="flex items-center gap-6">
            <ResponsiveContainer width={180} height={180}>
              <PieChart>
                <Pie data={claimsByStatus} cx="50%" cy="50%" innerRadius={54} outerRadius={80} dataKey="value" strokeWidth={0}>
                  {claimsByStatus.map((entry, i) => (
                    <Cell key={i} fill={entry.fill as string} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div style={{ flex: 1 }}>
              {claimsByStatus.map((item) => (
                <div key={item.name} className="flex items-center justify-between" style={{ marginBottom: 10 }}>
                  <div className="flex items-center gap-2">
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: item.fill as string }} />
                    <span style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>{item.name}</span>
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.875rem', fontWeight: 600 }}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Active encounters + recent claims */}
      <div className="grid-2">
        {/* Active encounters */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <div className="text-h4">Active Encounters</div>
            <span className="badge badge-warning">
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--color-warning)', display: 'inline-block' }} />
              {pendingAssurance.length} pending
            </span>
          </div>
          {encounters.map((enc) => {
            const decision = assuranceDecisions.find(a => a.encounterId === enc.id);
            return (
              <div
                key={enc.id}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 14,
                  padding: '14px 0',
                  borderBottom: '1px solid var(--color-border)',
                }}
              >
                <div style={{
                  width: 38,
                  height: 38,
                  borderRadius: 10,
                  background: enc.type === 'emergency' ? 'var(--color-danger-dim)' : 'var(--color-primary-dim)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  color: enc.type === 'emergency' ? 'var(--color-danger)' : 'var(--color-primary)',
                }}>
                  {enc.type === 'emergency' ? <AlertTriangle size={16} /> : <Shield size={16} />}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: 2 }}>
                    {enc.patient.firstName} {enc.patient.lastName}
                  </div>
                  <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', marginBottom: 6 }} className="truncate">
                    {enc.description}
                  </div>
                  {decision && (
                    <StatusBadge state={decision.state} />
                  )}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', textAlign: 'right', flexShrink: 0 }}>
                  {format(new Date(enc.createdAt), 'HH:mm')}
                </div>
              </div>
            );
          })}
        </div>

        {/* Recent claims */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <div className="text-h4">Recent Claims</div>
            <button className="btn btn-ghost btn-sm">View all</button>
          </div>
          {claims.slice(0, 5).map((claim) => (
            <div
              key={claim.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '12px 0',
                borderBottom: '1px solid var(--color-border)',
              }}
            >
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="flex items-center gap-2 mb-1">
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                    {claim.id}
                  </span>
                  <StatusBadge state={claim.state} />
                </div>
                <div style={{ fontSize: '0.875rem', fontWeight: 500, marginBottom: 2 }}>
                  {claim.patient.firstName} {claim.patient.lastName}
                </div>
                <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>
                  {claim.insurerName}
                </div>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: '0.9375rem' }}>
                  ₦{(claim.approvedAmount ?? claim.amount).toLocaleString()}
                </div>
                {claim.denialPredictionScore !== undefined && claim.state === 'submitted' && (
                  <div style={{
                    fontSize: '0.75rem',
                    color: claim.denialPredictionScore > 0.3 ? 'var(--color-danger)' : 'var(--color-success)',
                    marginTop: 2,
                  }}>
                    {claim.denialPredictionScore > 0.3 ? '⚠ ' : ''}Denial risk: {Math.round(claim.denialPredictionScore * 100)}%
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
