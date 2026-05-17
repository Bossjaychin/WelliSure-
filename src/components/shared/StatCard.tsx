import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import type { KpiMetric } from '../../types';

interface StatCardProps {
  metric: KpiMetric;
  icon?: React.ReactNode;
  iconColor?: string;
  accent?: boolean;
}

export const StatCard: React.FC<StatCardProps> = ({ metric, icon, iconColor = 'var(--color-primary)', accent }) => {
  const isPositive = metric.trendDirection === 'up' ? metric.positive : !metric.positive;

  return (
    <div className={`stat-card ${accent ? 'card-primary-glow' : ''}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="stat-label">{metric.label}</div>
        {icon && (
          <div style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            background: `${iconColor}18`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: iconColor,
            flexShrink: 0,
          }}>
            {icon}
          </div>
        )}
      </div>

      <div className="stat-value">
        {metric.prefix}{typeof metric.value === 'number' ? metric.value.toLocaleString() : metric.value}{metric.suffix}
      </div>

      <div className={`stat-trend ${isPositive ? 'up' : 'down'}`}>
        {metric.trendDirection === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
        <span>{metric.trend > 0 ? '+' : ''}{metric.trend}%</span>
        <span className="stat-trend-label">vs last month</span>
      </div>
    </div>
  );
};
