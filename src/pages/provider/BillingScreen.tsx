import React, { useState } from 'react';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { bills } from '../../data/mockData';
import { format } from 'date-fns';
import { Plus, FileText, AlertCircle } from 'lucide-react';

export const BillingScreen: React.FC = () => {
  const [search, setSearch] = useState('');

  const filtered = bills.filter(b =>
    `${b.patient.firstName} ${b.patient.lastName} ${b.id}`.toLowerCase().includes(search.toLowerCase())
  );

  const totalBilled = bills.reduce((s, b) => s + b.total, 0);
  const totalCollected = bills.reduce((s, b) => s + b.paidAmount, 0);
  const totalOutstanding = bills.reduce((s, b) => s + b.outstandingAmount, 0);

  return (
    <div style={{ padding: '28px 32px' }}>
      <div className="flex items-center justify-between" style={{ marginBottom: 28 }}>
        <div>
          <h1 className="page-title">Billing</h1>
          <p className="page-subtitle">Itemized bills and financial reconciliation</p>
        </div>
        <button className="btn btn-primary btn-sm"><Plus size={14} /> New Bill</button>
      </div>

      {/* Summary */}
      <div className="grid-3" style={{ marginBottom: 28 }}>
        {[
          { label: 'Total Billed', value: `₦${(totalBilled / 1000).toFixed(0)}k`, color: 'var(--color-text)' },
          { label: 'Collected', value: `₦${(totalCollected / 1000).toFixed(0)}k`, color: 'var(--color-success)' },
          { label: 'Outstanding', value: `₦${(totalOutstanding / 1000).toFixed(0)}k`, color: 'var(--color-danger)' },
        ].map((s) => (
          <div key={s.label} className="card">
            <div className="stat-label">{s.label}</div>
            <div className="stat-value" style={{ fontSize: '1.75rem', color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Bills table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div className="text-h4">Bills</div>
          <input
            className="form-input"
            style={{ maxWidth: 260, padding: '7px 12px' }}
            placeholder="Search..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Bill ID</th>
                <th>Patient</th>
                <th>Encounter</th>
                <th>Total</th>
                <th>Paid</th>
                <th>Outstanding</th>
                <th>Status</th>
                <th>Created</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((bill) => (
                <tr key={bill.id}>
                  <td>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: 'var(--color-primary)' }}>
                      {bill.id}
                    </span>
                  </td>
                  <td>
                    <div style={{ fontWeight: 500 }}>{bill.patient.firstName} {bill.patient.lastName}</div>
                  </td>
                  <td>
                    <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>{bill.encounterId}</span>
                  </td>
                  <td>
                    <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>₦{bill.total.toLocaleString()}</span>
                  </td>
                  <td>
                    <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-success)' }}>₦{bill.paidAmount.toLocaleString()}</span>
                  </td>
                  <td>
                    {bill.outstandingAmount > 0
                      ? <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-danger)', fontWeight: 600 }}>₦{bill.outstandingAmount.toLocaleString()}</span>
                      : <span style={{ color: 'var(--color-success)' }}>—</span>}
                  </td>
                  <td><StatusBadge state={bill.state} /></td>
                  <td style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>
                    {format(new Date(bill.createdAt), 'd MMM yyyy')}
                  </td>
                  <td>
                    <button className="btn btn-ghost btn-sm btn-icon"><FileText size={14} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bill detail — first bill */}
      <div className="card" style={{ marginTop: 24 }}>
        <div className="flex items-center justify-between mb-4">
          <div className="text-h4">Bill Detail — {bills[0].id}</div>
          <StatusBadge state={bills[0].state} />
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Description</th>
              <th>Category</th>
              <th>Qty</th>
              <th>Unit Price</th>
              <th>Total</th>
              <th>Covered</th>
            </tr>
          </thead>
          <tbody>
            {bills[0].items.map((item) => (
              <tr key={item.id}>
                <td><span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>{item.serviceCode}</span></td>
                <td style={{ fontWeight: 500 }}>{item.description}</td>
                <td><span className="badge badge-neutral">{item.category}</span></td>
                <td style={{ fontFamily: 'var(--font-mono)' }}>{item.quantity}</td>
                <td style={{ fontFamily: 'var(--font-mono)' }}>₦{item.unitPrice.toLocaleString()}</td>
                <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>₦{item.total.toLocaleString()}</td>
                <td>{item.covered ? <span style={{ color: 'var(--color-success)' }}>✓</span> : <span style={{ color: 'var(--color-danger)' }}>✗</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={{ marginTop: 16, padding: '12px 0', borderTop: '1px solid var(--color-border)', display: 'flex', justifyContent: 'flex-end', gap: 40 }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>Total</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.25rem', fontWeight: 700 }}>₦{bills[0].total.toLocaleString()}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
