import React from 'react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { assuranceOverTime, fundingSourceSplit, revenueAssuranceData } from '../../data/mockData';
import { Download } from 'lucide-react';

export const ReportsAnalytics: React.FC = () => {
  return (
    <div style={{ padding: '28px 32px' }}>
      <div className="flex items-center justify-between" style={{ marginBottom: 28 }}>
        <div>
          <h1 className="page-title">Reports & Analytics</h1>
          <p className="page-subtitle">Revenue assurance, claims performance, and financial intelligence</p>
        </div>
        <button className="btn btn-secondary btn-sm"><Download size={14} /> Export Report</button>
      </div>

      {/* Revenue assurance */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="text-h4" style={{ marginBottom: 4 }}>Revenue Assurance</div>
        <div style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: 20 }}>
          Total billed vs assured care value (₦)
        </div>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={revenueAssuranceData}>
            <defs>
              <linearGradient id="ra1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00D4B4" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#00D4B4" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="ra2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366F1" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.4} />
            <XAxis dataKey="name" tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={(v: unknown) => `₦${((v as number) / 1000000).toFixed(0)}M`} tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip formatter={(v: unknown) => `₦${((v as number) / 1000000).toFixed(1)}M`} contentStyle={{ background: 'var(--color-surface-elevated)', border: '1px solid var(--color-border)', borderRadius: 8 }} />
            <Legend />
            <Area type="monotone" dataKey="total" name="Total Billed" stroke="#6366F1" fill="url(#ra2)" strokeWidth={2} />
            <Area type="monotone" dataKey="assured" name="Assured" stroke="#00D4B4" fill="url(#ra1)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid-2">
        {/* Funding source split */}
        <div className="card">
          <div className="text-h4" style={{ marginBottom: 4 }}>Funding Source Mix</div>
          <div style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: 20 }}>Payment source allocation (%) over time</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={fundingSourceSplit}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.4} />
              <XAxis dataKey="name" tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'var(--color-surface-elevated)', border: '1px solid var(--color-border)', borderRadius: 8 }} />
              <Legend />
              <Bar dataKey="insurance" name="Insurance" fill="#6366F1" radius={[2, 2, 0, 0]} />
              <Bar dataKey="subsidy" name="Subsidy" fill="#10B981" radius={[2, 2, 0, 0]} />
              <Bar dataKey="credit" name="BNPL" fill="#F59E0B" radius={[2, 2, 0, 0]} />
              <Bar dataKey="direct" name="Direct" fill="#F43F5E" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Assurance rates */}
        <div className="card">
          <div className="text-h4" style={{ marginBottom: 4 }}>Assurance Outcome Trend</div>
          <div style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: 20 }}>Monthly assurance success rate (%)</div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={assuranceOverTime}>
              <defs>
                <linearGradient id="at1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.4} />
              <XAxis dataKey="name" tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis domain={[70, 100]} tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'var(--color-surface-elevated)', border: '1px solid var(--color-border)', borderRadius: 8 }} />
              <Area type="monotone" dataKey="assured" name="Assured %" stroke="#10B981" fill="url(#at1)" strokeWidth={2} />
              <Area type="monotone" dataKey="failed" name="Failed %" stroke="#F43F5E" fill="none" strokeWidth={1.5} strokeDasharray="4 4" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* KPI table */}
      <div className="card" style={{ marginTop: 24 }}>
        <div className="text-h4" style={{ marginBottom: 16 }}>Key Performance Indicators</div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Metric</th>
              <th>Current</th>
              <th>Previous</th>
              <th>Change</th>
              <th>Target</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {[
              { metric: 'Assurance Success Rate', current: '93%', prev: '88%', change: '+5pp', target: '90%', hit: true },
              { metric: 'Claims Approval Rate', current: '87%', prev: '84%', change: '+3pp', target: '85%', hit: true },
              { metric: 'Avg Time to Clearance', current: '4.2 min', prev: '5.8 min', change: '-28%', target: '< 5 min', hit: true },
              { metric: 'Bad Debt as % of Revenue', current: '2.1%', prev: '3.4%', change: '-1.3pp', target: '< 3%', hit: true },
              { metric: 'Subsidy Utilisation Rate', current: '74%', prev: '68%', change: '+6pp', target: '80%', hit: false },
              { metric: 'BNPL Default Rate', current: '1.8%', prev: '2.1%', change: '-0.3pp', target: '< 2%', hit: true },
            ].map(row => (
              <tr key={row.metric}>
                <td style={{ fontWeight: 500 }}>{row.metric}</td>
                <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{row.current}</td>
                <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-secondary)' }}>{row.prev}</td>
                <td style={{ fontFamily: 'var(--font-mono)', color: row.change.startsWith('-') && row.metric !== 'Avg Time to Clearance' ? 'var(--color-danger)' : 'var(--color-success)' }}>{row.change}</td>
                <td style={{ color: 'var(--color-text-secondary)' }}>{row.target}</td>
                <td><span className={`badge ${row.hit ? 'badge-success' : 'badge-warning'}`}>{row.hit ? 'On Track' : 'Below Target'}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
