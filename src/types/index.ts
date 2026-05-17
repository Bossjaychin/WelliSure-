// Core Entity Types for WelliSure™

// ─── Enums / State Machines ───────────────────

export type AssuranceState =
  | 'draft'
  | 'evaluating'
  | 'partially_assured'
  | 'assured'
  | 'needs_manual_review'
  | 'failed'
  | 'overridden_for_emergency'
  | 'expired';

export type ClaimState =
  | 'draft'
  | 'validated'
  | 'submitted'
  | 'pending'
  | 'approved'
  | 'partially_paid'
  | 'rejected'
  | 'appealed'
  | 'settled';

export type SubsidyAllocationState =
  | 'matched'
  | 'pending_approval'
  | 'approved'
  | 'reserved'
  | 'committed'
  | 'released'
  | 'rejected'
  | 'expired';

export type CreditOfferState =
  | 'generated'
  | 'viewed'
  | 'accepted'
  | 'declined'
  | 'expired'
  | 'active'
  | 'completed'
  | 'defaulted';

export type BillState =
  | 'draft'
  | 'estimated'
  | 'finalized'
  | 'partially_paid'
  | 'paid'
  | 'disputed'
  | 'refunded'
  | 'written_off';

export type UserRole =
  | 'provider_admin'
  | 'clinical_staff'
  | 'patient'
  | 'insurer'
  | 'subsidy_manager'
  | 'financier'
  | 'system_admin';

// ─── Core Entities ─────────────────────────────

export interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  dob: string;
  gender: 'M' | 'F';
  phone: string;
  email?: string;
  nhiaId?: string;
  walletBalance: number;
  riskScore: number; // 0-100
  affordabilityScore: number; // 0-100
  coverageSources: CoverageSource[];
  tags?: string[];
}

export interface CoverageSource {
  id: string;
  type: 'insurance' | 'subsidy' | 'wallet' | 'employer' | 'sponsor';
  name: string;
  policyNumber?: string;
  verified: boolean;
  maxBenefit?: number;
  usedBenefit?: number;
  validUntil?: string;
}

export interface Organization {
  id: string;
  name: string;
  type: 'hospital' | 'clinic' | 'diagnostic' | 'pharmacy';
  state: string;
  lga: string;
}

export interface Encounter {
  id: string;
  patientId: string;
  patient: Patient;
  organizationId: string;
  type: 'outpatient' | 'inpatient' | 'emergency' | 'diagnostic' | 'pharmacy';
  description: string;
  status: 'active' | 'completed' | 'cancelled';
  createdAt: string;
  completedAt?: string;
  diagnosis?: string;
  clinicianName?: string;
}

export interface ServiceItem {
  id: string;
  code: string;
  description: string;
  category: string;
  unitPrice: number;
  quantity: number;
  total: number;
}

export interface Estimate {
  id: string;
  encounterId: string;
  items: ServiceItem[];
  subtotal: number;
  discount: number;
  total: number;
  createdAt: string;
}

export interface BillLineItem {
  id: string;
  serviceCode: string;
  description: string;
  category: string;
  quantity: number;
  unitPrice: number;
  total: number;
  covered: boolean;
}

export interface Bill {
  id: string;
  encounterId: string;
  patientId: string;
  patient: Patient;
  items: BillLineItem[];
  subtotal: number;
  discounts: number;
  total: number;
  paidAmount: number;
  outstandingAmount: number;
  state: BillState;
  createdAt: string;
  updatedAt: string;
}

export interface PaymentAllocation {
  sourceType: 'insurance' | 'subsidy' | 'credit' | 'wallet' | 'direct';
  sourceName: string;
  amount: number;
  percentage: number;
  status: 'confirmed' | 'pending' | 'failed';
}

export interface AssuranceDecision {
  id: string;
  encounterId: string;
  patientId: string;
  totalAmount: number;
  allocations: PaymentAllocation[];
  state: AssuranceState;
  coveragePercentage: number;
  uncoveredAmount: number;
  treatmentCanProceed: boolean;
  aiReasonCode?: string;
  aiExplanation?: string;
  confidenceScore?: number;
  createdAt: string;
  reviewedBy?: string;
  overrideReason?: string;
}

export interface InsurancePolicy {
  id: string;
  insurerId: string;
  insurerName: string;
  policyNumber: string;
  patientId: string;
  planName: string;
  maxBenefit: number;
  usedBenefit: number;
  deductible: number;
  copay: number;
  validFrom: string;
  validTo: string;
  exclusions: string[];
}

export interface Claim {
  id: string;
  billId: string;
  patientId: string;
  patient: Patient;
  insurerId: string;
  insurerName: string;
  policyNumber: string;
  amount: number;
  approvedAmount?: number;
  state: ClaimState;
  submittedAt?: string;
  decidedAt?: string;
  denialReason?: string;
  denialPredictionScore?: number; // 0-1, risk of denial
  createdAt: string;
  diagnosis: string;
  serviceDate: string;
}

export interface SubsidyProgram {
  id: string;
  name: string;
  sponsor: string;
  type: 'government' | 'ngo' | 'employer' | 'donor';
  totalBudget: number;
  usedBudget: number;
  beneficiaryCount: number;
  maxBeneficiaryCount: number;
  conditions: string[];
  geographies: string[];
  active: boolean;
  startDate: string;
  endDate: string;
}

export interface SubsidyAllocation {
  id: string;
  programId: string;
  programName: string;
  patientId: string;
  patientName: string;
  amount: number;
  state: SubsidyAllocationState;
  matchedAt: string;
  approvedAt?: string;
  reason: string;
}

export interface CreditOffer {
  id: string;
  patientId: string;
  patient: Patient;
  principalAmount: number;
  interestRate: number;
  tenureMonths: number;
  monthlyInstalment: number;
  state: CreditOfferState;
  generatedAt: string;
  expiresAt: string;
  scoreUsed: number;
  sponsor?: string;
}

export interface RepaymentSchedule {
  offerId: string;
  instalments: {
    dueDate: string;
    amount: number;
    status: 'upcoming' | 'paid' | 'overdue';
    paidAt?: string;
  }[];
  totalRepayable: number;
  totalPaid: number;
}

export interface LedgerEntry {
  id: string;
  encounterId?: string;
  billId?: string;
  claimId?: string;
  eventType: string;
  description: string;
  amount?: number;
  debit?: number;
  credit?: number;
  actor: string;
  actorRole: string;
  timestamp: string;
  metadata?: Record<string, unknown>;
}

export interface Dispute {
  id: string;
  billId: string;
  patientId: string;
  patientName: string;
  reason: string;
  status: 'open' | 'under_review' | 'resolved' | 'closed';
  amount: number;
  createdAt: string;
  resolvedAt?: string;
  resolution?: string;
}

export interface KpiMetric {
  label: string;
  value: string | number;
  trend: number; // percentage
  trendDirection: 'up' | 'down';
  positive: boolean; // is up direction good?
  suffix?: string;
  prefix?: string;
}

export interface ChartDataPoint {
  name: string;
  [key: string]: string | number;
}
