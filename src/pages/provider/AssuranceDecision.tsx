import React, { useState } from 'react';
import { CheckCircle, AlertTriangle, Zap, Brain, ChevronDown, ChevronUp, Lock, RefreshCw, ArrowRight } from 'lucide-react';
import { AssuranceGauge } from '../../components/shared/AssuranceGauge';
import { PaymentAllocationBar } from '../../components/shared/PaymentAllocationBar';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { assuranceDecisions, encounters, patients } from '../../data/mockData';
import { format } from 'date-fns';

export const AssuranceDecision: React.FC = () => {
  const [selectedId, setSelectedId] = useState(assuranceDecisions[0].id);
  const [showAI, setShowAI] = useState(true);

  const decision = assuranceDecisions.find(d => d.id === selectedId)!;
  const _encounter = encounters.find(e => e.id === decision.encounterId);
  const _patient = patients.find(p => p.id === decision.patientId);
  void _encounter; void _patient;

  const isAssured = decision.state === 'assured' || decision.state === 'overridden_for_emergency';
  const isPartial = decision.state === 'partially_assured';

  const stateColor = isAssured
    ? 'var(--color-success)'
    : isPartial
    ? 'var(--color-warning)'
    : 'var(--color-danger)';

  const sourceColors: Record<string, string> = {
    insurance: '#6366F1',
    subsidy: '#10B981',
    credit: '#F59E0B',
    wallet: '#3B82F6',
    direct: '#F43F5E',
  };

  return (
    <div style={{ padding: '28px 32px' }}>
      <div className="flex items-center justify-between mb-6" style={{ marginBottom: 28 }}>
        <div>
          <h1 className="page-title">Assurance Decision</h1>
          <p className="page-subtitle">WelliSure Core · Payment pathway evaluation</p>
        </div>
        <button className="btn btn-secondary btn-sm">
          <RefreshCw size={14} /> Re-evaluate
        </button>
      </div>

      {/* Case selector */}
      <div className="flex gap-3" style={{ marginBottom: 28, flexWrap: 'wrap' }}>
        {assuranceDecisions.map((d) => {
          const pat = patients.find(p => p.id === d.patientId);
          return (
            <button
              key={d.id}
              onClick={() => setSelectedId(d.id)}
              className={`btn ${selectedId === d.id ? 'btn-primary' : 'btn-secondary'} btn-sm`}
            >
              {pat?.firstName} {pat?.lastName?.charAt(0)}. · ₦{(d.totalAmount / 1000).toFixed(0)}k
            </button>
          );
        })}
      </div>

      {/* Main decision card */}
      <div
        className={`${isAssured ? 'assurance-confirmed glow-animate' : isPartial ? 'assurance-pending' : 'assurance-failed'}`}
        style={{ marginBottom: 24 }}
      >
        {/* Header */}
        <div className="flex items-start justify-between" style={{ marginBottom: 24 }}>
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: `${stateColor}20`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: stateColor,
              }}>
                {isAssured ? <CheckCircle size={20} /> : isPartial ? <AlertTriangle size={20} /> : <Zap size={20} />}
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '1.25rem', color: stateColor, lineHeight: 1.2 }}>
                  {isAssured ? 'Care Financially Assured' : isPartial ? 'Partially Assured' : 'Assurance Failed'}
                </div>
                <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', marginTop: 2 }}>
                  Decision ID: {decision.id} · {format(new Date(decision.createdAt), 'HH:mm, d MMM yyyy')}
                </div>
              </div>
            </div>
            {decision.state === 'overridden_for_emergency' && (
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '4px 12px',
                background: 'rgba(244,63,94,0.12)',
                border: '1px solid rgba(244,63,94,0.3)',
                borderRadius: 100,
                fontSize: '0.75rem',
                color: 'var(--color-danger)',
                fontWeight: 600,
                marginTop: 8,
              }}>
                <AlertTriangle size={12} /> Emergency override active
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Total Bill
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '2rem', fontWeight: 700, color: 'var(--color-text)' }}>
                ₦{decision.totalAmount.toLocaleString()}
              </div>
            </div>
          </div>
        </div>

        {/* Gauge + Treatment proceed */}
        <div className="grid-2" style={{ gap: 24, marginBottom: 24 }}>
          {/* Gauge */}
          <div style={{
            background: 'rgba(7,11,20,0.4)',
            borderRadius: 12,
            padding: '20px 24px',
            display: 'flex',
            alignItems: 'center',
            gap: 24,
          }}>
            <AssuranceGauge
              coveragePercentage={decision.coveragePercentage}
              totalAmount={decision.totalAmount}
              uncoveredAmount={decision.uncoveredAmount}
              size={140}
            />
            <div>
              <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', marginBottom: 8 }}>
                Coverage breakdown
              </div>
              {decision.uncoveredAmount === 0 ? (
                <div style={{ color: 'var(--color-success)', fontWeight: 600 }}>
                  ✓ Fully covered across {decision.allocations.length} sources
                </div>
              ) : (
                <div>
                  <div style={{ color: 'var(--color-warning)', fontWeight: 600 }}>
                    ₦{decision.uncoveredAmount.toLocaleString()} uncovered
                  </div>
                  <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', marginTop: 4 }}>
                    Requires manual review
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Treatment status */}
          <div style={{
            background: decision.treatmentCanProceed ? 'rgba(16,185,129,0.08)' : 'rgba(244,63,94,0.08)',
            border: `1px solid ${decision.treatmentCanProceed ? 'rgba(16,185,129,0.25)' : 'rgba(244,63,94,0.25)'}`,
            borderRadius: 12,
            padding: '20px 24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}>
            <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-text-muted)', marginBottom: 8 }}>
              Treatment Status
            </div>
            <div style={{
              fontSize: '1.5rem',
              fontWeight: 800,
              color: decision.treatmentCanProceed ? 'var(--color-success)' : 'var(--color-danger)',
              marginBottom: 8,
            }}>
              {decision.treatmentCanProceed ? '✓ Proceed' : '✗ Hold'}
            </div>
            <div style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
              {decision.treatmentCanProceed
                ? 'Financial pathway confirmed. Clinical team may proceed with care.'
                : 'Financial pathway incomplete. Escalation required before care proceeds.'}
            </div>
          </div>
        </div>

        {/* Allocation bar */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', marginBottom: 12, fontWeight: 500 }}>
            Payment allocation
          </div>
          <PaymentAllocationBar allocations={decision.allocations} total={decision.totalAmount} />
        </div>

        {/* Line-by-line breakdown */}
        <div>
          <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', marginBottom: 12, fontWeight: 500 }}>
            Funding source details
          </div>
          {decision.allocations.map((alloc) => (
            <div key={alloc.sourceType} className="payment-segment">
              <div className="payment-segment-label">
                <div className="payment-dot" style={{ background: sourceColors[alloc.sourceType] ?? '#888' }} />
                <div>
                  <div style={{ fontWeight: 600 }}>{alloc.sourceName}</div>
                  <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', textTransform: 'capitalize' }}>
                    {alloc.sourceType.replace('_', ' ')} · {alloc.percentage}%
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="payment-amount" style={{ color: sourceColors[alloc.sourceType] ?? 'var(--color-text)' }}>
                  ₦{alloc.amount.toLocaleString()}
                </div>
                <StatusBadge state={alloc.status} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Reasoning panel */}
      {decision.aiExplanation && (
        <div className="card" style={{ marginBottom: 24 }}>
          <button
            onClick={() => setShowAI(!showAI)}
            className="flex items-center gap-3 w-full"
            style={{ background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', color: 'var(--color-text)' }}
          >
            <div style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              background: 'rgba(99,102,241,0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#6366F1',
              flexShrink: 0,
            }}>
              <Brain size={16} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, marginBottom: 2 }}>AI Reasoning</div>
              <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>
                Code: <code style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', background: 'var(--color-surface-elevated)', padding: '1px 6px', borderRadius: 4 }}>{decision.aiReasonCode}</code>
                {decision.confidenceScore !== undefined && (
                  <span style={{ marginLeft: 12 }}>Confidence: {Math.round((decision.confidenceScore ?? 0) * 100)}%</span>
                )}
              </div>
            </div>
            {showAI ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>

          {showAI && (
            <div style={{
              marginTop: 16,
              paddingTop: 16,
              borderTop: '1px solid var(--color-border)',
              fontSize: '0.9375rem',
              color: 'var(--color-text-secondary)',
              lineHeight: 1.6,
            }}>
              {decision.aiExplanation}
              {decision.overrideReason && (
                <div style={{ marginTop: 12, padding: '10px 14px', background: 'rgba(244,63,94,0.08)', borderRadius: 8, fontSize: '0.875rem' }}>
                  <span style={{ color: 'var(--color-danger)', fontWeight: 600 }}>Override reason: </span>
                  {decision.overrideReason}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="card">
        <div className="text-h4" style={{ marginBottom: 16 }}>Actions</div>
        <div className="flex gap-3" style={{ flexWrap: 'wrap' }}>
          {isAssured && (
            <button className="btn btn-success">
              <CheckCircle size={16} /> Confirm & Finalise Bill
            </button>
          )}
          <button className="btn btn-secondary">
            <Lock size={16} /> Request Authorisation
          </button>
          <button className="btn btn-secondary">
            <ArrowRight size={16} /> Escalate to Manual Review
          </button>
          {decision.state !== 'overridden_for_emergency' && (
            <button className="btn btn-danger">
              <Zap size={16} /> Emergency Override
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
