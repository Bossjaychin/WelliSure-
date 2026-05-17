import React, { useState } from 'react';
import { Building2, User, Shield, CreditCard, ChevronRight, Zap } from 'lucide-react';
import type { UserRole } from '../../types';

interface LoginPageProps {
  onLogin: (role: UserRole) => void;
}

interface RoleOption {
  role: UserRole;
  label: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

const roleOptions: RoleOption[] = [
  {
    role: 'provider_admin',
    label: 'Provider / Hospital',
    description: 'Billing, assurance, claims, analytics',
    icon: <Building2 size={22} />,
    color: '#00D4B4',
  },
  {
    role: 'patient',
    label: 'Patient',
    description: 'Bills, coverage, financing, repayments',
    icon: <User size={22} />,
    color: '#6366F1',
  },
  {
    role: 'insurer',
    label: 'Insurer / HMO',
    description: 'Claims review, eligibility, remittance',
    icon: <Shield size={22} />,
    color: '#10B981',
  },
  {
    role: 'subsidy_manager',
    label: 'NGO / Subsidy Partner',
    description: 'Program management, budgets, impact',
    icon: <Zap size={22} />,
    color: '#F59E0B',
  },
  {
    role: 'financier',
    label: 'Credit Partner',
    description: 'Portfolio, repayment, arrears',
    icon: <CreditCard size={22} />,
    color: '#F43F5E',
  },
];

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [selected, setSelected] = useState<UserRole>('provider_admin');

  return (
    <div className="login-page">
      {/* Background glow */}
      <div className="login-bg-glow" style={{ top: '-100px', left: '-100px' }} />
      <div className="login-bg-glow" style={{ bottom: '-100px', right: '-100px', background: 'radial-gradient(circle, rgba(99,102,241,0.04) 0%, transparent 70%)' }} />

      <div className="login-card">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-6" style={{ marginBottom: 32 }}>
          <div className="logo-mark" style={{ width: 44, height: 44, fontSize: '1.3rem' }}>W</div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
              Welli<span style={{ color: 'var(--color-primary)' }}>Sure™</span>
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: 1 }}>
              Care Payment Assurance System
            </div>
          </div>
        </div>

        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: '1.375rem', fontWeight: 700, marginBottom: 6 }}>
            Welcome back
          </h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
            Select your role to access the appropriate portal
          </p>
        </div>

        {/* Role selection */}
        <div style={{ marginBottom: 28 }}>
          {roleOptions.map((option) => (
            <div
              key={option.role}
              className={`role-option ${selected === option.role ? 'selected' : ''}`}
              onClick={() => setSelected(option.role)}
            >
              <div
                className="role-icon-box"
                style={{
                  background: `${option.color}18`,
                  color: option.color,
                }}
              >
                {option.icon}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: '0.9375rem', color: 'var(--color-text)' }}>
                  {option.label}
                </div>
                <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', marginTop: 2 }}>
                  {option.description}
                </div>
              </div>
              {selected === option.role && (
                <div style={{
                  width: 20,
                  height: 20,
                  borderRadius: '50%',
                  background: 'var(--color-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path d="M1 4L3.5 6.5L9 1.5" stroke="#070B14" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Credentials note */}
        <div style={{
          background: 'var(--color-surface-elevated)',
          border: '1px solid var(--color-border)',
          borderRadius: 10,
          padding: '12px 16px',
          marginBottom: 24,
          fontSize: '0.8125rem',
          color: 'var(--color-text-secondary)',
        }}>
          <strong style={{ color: 'var(--color-text)' }}>Demo Mode</strong> — All data is simulated.
          No authentication required. Select a role and continue.
        </div>

        {/* CTA */}
        <button
          className="btn btn-primary"
          style={{ width: '100%', justifyContent: 'center', padding: '14px 28px', fontSize: '1rem' }}
          onClick={() => onLogin(selected)}
        >
          Enter Portal
          <ChevronRight size={18} />
        </button>

        <div style={{ textAlign: 'center', marginTop: 20 }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
            WelliSure™ v1.0 MVP · Care Payment Assurance Platform
          </span>
        </div>
      </div>
    </div>
  );
};
