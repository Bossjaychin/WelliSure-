import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface AssuranceGaugeProps {
  coveragePercentage: number;
  totalAmount: number;
  uncoveredAmount: number;
  size?: number;
}

export const AssuranceGauge: React.FC<AssuranceGaugeProps> = ({
  coveragePercentage,
  totalAmount,
  uncoveredAmount,
  size = 180,
}) => {
  const covered = Math.max(0, Math.min(100, coveragePercentage));
  const uncovered = 100 - covered;

  const data = [
    { name: 'Covered', value: covered },
    { name: 'Uncovered', value: uncovered },
  ];

  const isFullyCovered = uncoveredAmount === 0;
  const color = isFullyCovered
    ? '#10B981'
    : covered >= 80
    ? '#F59E0B'
    : '#F43F5E';

  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={size * 0.36}
            outerRadius={size * 0.46}
            startAngle={90}
            endAngle={-270}
            dataKey="value"
            strokeWidth={0}
          >
            <Cell fill={color} />
            <Cell fill="var(--color-surface-elevated)" />
          </Pie>
        </PieChart>
      </ResponsiveContainer>

      {/* Center text */}
      <div style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <div style={{
          fontSize: size * 0.18,
          fontWeight: 700,
          fontFamily: 'var(--font-mono)',
          color,
          lineHeight: 1,
        }}>
          {Math.round(covered)}%
        </div>
        <div style={{ fontSize: size * 0.09, color: 'var(--color-text-muted)', marginTop: 4 }}>
          Covered
        </div>
      </div>
    </div>
  );
};
