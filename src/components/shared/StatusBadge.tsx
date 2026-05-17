import React from 'react';
import type { AssuranceState, ClaimState, BillState, SubsidyAllocationState, CreditOfferState } from '../../types';

type AnyState = AssuranceState | ClaimState | BillState | SubsidyAllocationState | CreditOfferState | string;

const stateConfig: Record<string, { label: string; className: string; dot: string }> = {
  // Assurance
  assured: { label: 'Assured', className: 'badge-success', dot: 'var(--color-success)' },
  partially_assured: { label: 'Partial', className: 'badge-warning', dot: 'var(--color-warning)' },
  evaluating: { label: 'Evaluating', className: 'badge-info', dot: 'var(--color-info)' },
  needs_manual_review: { label: 'Review', className: 'badge-warning', dot: 'var(--color-warning)' },
  failed: { label: 'Failed', className: 'badge-danger', dot: 'var(--color-danger)' },
  overridden_for_emergency: { label: 'Emergency', className: 'badge-danger', dot: 'var(--color-danger)' },
  draft: { label: 'Draft', className: 'badge-neutral', dot: 'var(--color-text-muted)' },
  expired: { label: 'Expired', className: 'badge-neutral', dot: 'var(--color-text-muted)' },
  // Claims
  validated: { label: 'Validated', className: 'badge-info', dot: 'var(--color-info)' },
  submitted: { label: 'Submitted', className: 'badge-info', dot: 'var(--color-info)' },
  pending: { label: 'Pending', className: 'badge-warning', dot: 'var(--color-warning)' },
  approved: { label: 'Approved', className: 'badge-success', dot: 'var(--color-success)' },
  partially_paid: { label: 'Partial', className: 'badge-warning', dot: 'var(--color-warning)' },
  rejected: { label: 'Rejected', className: 'badge-danger', dot: 'var(--color-danger)' },
  appealed: { label: 'Appealed', className: 'badge-warning', dot: 'var(--color-warning)' },
  settled: { label: 'Settled', className: 'badge-success', dot: 'var(--color-success)' },
  // Bills
  estimated: { label: 'Estimated', className: 'badge-info', dot: 'var(--color-info)' },
  finalized: { label: 'Finalized', className: 'badge-primary', dot: 'var(--color-primary)' },
  paid: { label: 'Paid', className: 'badge-success', dot: 'var(--color-success)' },
  disputed: { label: 'Disputed', className: 'badge-danger', dot: 'var(--color-danger)' },
  refunded: { label: 'Refunded', className: 'badge-info', dot: 'var(--color-info)' },
  written_off: { label: 'Written Off', className: 'badge-neutral', dot: 'var(--color-text-muted)' },
  // Subsidy
  matched: { label: 'Matched', className: 'badge-info', dot: 'var(--color-info)' },
  pending_approval: { label: 'Pending', className: 'badge-warning', dot: 'var(--color-warning)' },
  reserved: { label: 'Reserved', className: 'badge-primary', dot: 'var(--color-primary)' },
  committed: { label: 'Committed', className: 'badge-success', dot: 'var(--color-success)' },
  released: { label: 'Released', className: 'badge-neutral', dot: 'var(--color-text-muted)' },
  // Credit
  generated: { label: 'Generated', className: 'badge-info', dot: 'var(--color-info)' },
  viewed: { label: 'Viewed', className: 'badge-info', dot: 'var(--color-info)' },
  accepted: { label: 'Accepted', className: 'badge-success', dot: 'var(--color-success)' },
  declined: { label: 'Declined', className: 'badge-danger', dot: 'var(--color-danger)' },
  active: { label: 'Active', className: 'badge-primary', dot: 'var(--color-primary)' },
  completed: { label: 'Completed', className: 'badge-success', dot: 'var(--color-success)' },
  defaulted: { label: 'Defaulted', className: 'badge-danger', dot: 'var(--color-danger)' },
  // Disputes
  open: { label: 'Open', className: 'badge-danger', dot: 'var(--color-danger)' },
  under_review: { label: 'Under Review', className: 'badge-warning', dot: 'var(--color-warning)' },
  resolved: { label: 'Resolved', className: 'badge-success', dot: 'var(--color-success)' },
  closed: { label: 'Closed', className: 'badge-neutral', dot: 'var(--color-text-muted)' },
};

interface StatusBadgeProps {
  state: AnyState;
  showDot?: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ state, showDot = true }) => {
  const config = stateConfig[state] ?? { label: state, className: 'badge-neutral', dot: 'var(--color-text-muted)' };

  return (
    <span className={`badge ${config.className}`}>
      {showDot && (
        <span style={{ width: 6, height: 6, borderRadius: '50%', background: config.dot, display: 'inline-block', flexShrink: 0 }} />
      )}
      {config.label}
    </span>
  );
};
