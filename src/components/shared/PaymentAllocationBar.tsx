import React from 'react';
import type { PaymentAllocation } from '../../types';

interface PaymentAllocationBarProps {
  allocations: PaymentAllocation[];
  total: number;
  showLegend?: boolean;
}

const sourceColors: Record<string, string> = {
  insurance: '#6366F1',
  subsidy: '#10B981',
  credit: '#F59E0B',
  wallet: '#3B82F6',
  direct: '#F43F5E',
};

const sourceLabels: Record<string, string> = {
  insurance: 'Insurance',
  subsidy: 'Subsidy',
  credit: 'BNPL / Credit',
  wallet: 'Wallet',
  direct: 'Direct Pay',
};

export const PaymentAllocationBar: React.FC<PaymentAllocationBarProps> = ({
  allocations,
  total,
  showLegend = true,
}) => {
  return (
    <div>
      {/* Stacked bar */}
      <div className="allocation-bar" style={{ height: 16, borderRadius: 8 }}>
        {allocations.map((a) => (
          <div
            key={a.sourceType}
            className="allocation-segment"
            style={{
              width: `${a.percentage}%`,
              background: sourceColors[a.sourceType] ?? '#888',
              opacity: a.status === 'pending' ? 0.65 : 1,
            }}
            title={`${sourceLabels[a.sourceType]}: ₦${a.amount.toLocaleString()} (${a.percentage}%)`}
          />
        ))}
      </div>

      {/* Legend */}
      {showLegend && (
        <div className="flex" style={{ flexWrap: 'wrap', gap: '12px 24px', marginTop: 14 }}>
          {allocations.map((a) => (
            <div key={a.sourceType} className="flex items-center gap-2">
              <div style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                background: sourceColors[a.sourceType] ?? '#888',
                flexShrink: 0,
                opacity: a.status === 'pending' ? 0.6 : 1,
              }} />
              <div>
                <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>
                  {sourceLabels[a.sourceType] ?? a.sourceName}
                </span>
                <span style={{ fontSize: '0.8125rem', color: 'var(--color-text)', fontFamily: 'var(--font-mono)', marginLeft: 8 }}>
                  ₦{a.amount.toLocaleString()}
                </span>
                {a.status === 'pending' && (
                  <span style={{ fontSize: '0.7rem', color: 'var(--color-warning)', marginLeft: 6 }}>pending</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
