import React from 'react';
import { creditOffers, repaymentSchedule } from '../../data/mockData';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const portfolioData = [
  { name: 'Nov', onTime: 94, delinquent: 4, defaulted: 2 },
  { name: 'Dec', onTime: 95, delinquent: 3.5, defaulted: 1.5 },
  { name: 'Jan', onTime: 96, delinquent: 3, defaulted: 1 },
  { name: 'Feb', onTime: 96.5, delinquent: 2.5, defaulted: 1 },
  { name: 'Mar', onTime: 97, delinquent: 2, defaulted: 1 },
  { name: 'Apr', onTime: 98.2, delinquent: 1.8, defaulted: 0 },
];

export const FinancierPortal: React.FC = () => {
  const totalFinanced = creditOffers.filter(o => o.state !== 'declined' && o.state !== 'expired').reduce((s, o) => s + o.principalAmount, 0);
  const active = creditOffers.filter(o => o.state === 'active' || o.state === 'accepted');

  return (
    <div style={{ padding: '28px 32px' }}>
      <div style={{ marginBottom: 28 }}>
        <h1 className="page-title">Credit Partner Portal</h1>
        <p className="page-subtitle">WelliSure Credit · Portfolio performance and repayment analytics</p>
      </div>

      <div className="grid-4" style={{ marginBottom: 28 }}>
        {[
          { label: 'Total Financed', value: `₦${(totalFinanced / 1000).toFixed(0)}k`, color: 'var(--color-primary)' },
          { label: 'Active Loans', value: active.length, color: 'var(--color-success)' },
          { label: 'On-Time Payment Rate', value: '98.2%', color: 'var(--color-success)' },
          { label: 'Portfolio at Risk', value: '1.8%', color: 'var(--color-warning)' },
        ].map((s) => (
          <div key={s.label} className="card">
            <div className="stat-label">{s.label}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.75rem', fontWeight: 700, color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Portfolio health */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="text-h4" style={{ marginBottom: 4 }}>Portfolio Health</div>
        <div style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: 20 }}>Repayment performance (%) by month</div>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={portfolioData}>
            <defs>
              <linearGradient id="ph1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.4} />
            <XAxis dataKey="name" tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis domain={[0, 100]} tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: 'var(--color-surface-elevated)', border: '1px solid var(--color-border)', borderRadius: 8 }} />
            <Area type="monotone" dataKey="onTime" name="On-Time %" stroke="#10B981" fill="url(#ph1)" strokeWidth={2} />
            <Area type="monotone" dataKey="delinquent" name="Delinquent %" stroke="#F59E0B" fill="none" strokeWidth={1.5} />
            <Area type="monotone" dataKey="defaulted" name="Defaulted %" stroke="#F43F5E" fill="none" strokeWidth={1.5} strokeDasharray="4 4" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Offer table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--color-border)' }}>
          <div className="text-h4">Credit Portfolio</div>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Offer ID</th>
              <th>Patient</th>
              <th>Principal</th>
              <th>Interest Rate</th>
              <th>Tenure</th>
              <th>Monthly</th>
              <th>Credit Score</th>
              <th>Status</th>
              <th>Sponsor</th>
            </tr>
          </thead>
          <tbody>
            {creditOffers.map(offer => (
              <tr key={offer.id}>
                <td><span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: 'var(--color-primary)' }}>{offer.id}</span></td>
                <td style={{ fontWeight: 500 }}>{offer.patient.firstName} {offer.patient.lastName}</td>
                <td><span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>₦{offer.principalAmount.toLocaleString()}</span></td>
                <td>
                  {offer.interestRate === 0
                    ? <span style={{ color: 'var(--color-success)', fontWeight: 600 }}>0% (Zero-interest)</span>
                    : <span style={{ fontFamily: 'var(--font-mono)' }}>{offer.interestRate}% p.m.</span>
                  }
                </td>
                <td style={{ fontFamily: 'var(--font-mono)' }}>{offer.tenureMonths} mo</td>
                <td><span style={{ fontFamily: 'var(--font-mono)' }}>₦{offer.monthlyInstalment.toLocaleString()}</span></td>
                <td>
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 600,
                    color: offer.scoreUsed > 60 ? 'var(--color-success)' : offer.scoreUsed > 35 ? 'var(--color-warning)' : 'var(--color-danger)',
                  }}>
                    {offer.scoreUsed}/100
                  </span>
                </td>
                <td><StatusBadge state={offer.state} /></td>
                <td style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>{offer.sponsor ?? '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
