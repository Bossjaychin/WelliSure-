import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Users, FileText, Shield, CreditCard, Receipt,
  BarChart3, Settings, ChevronLeft, ChevronRight, Scale, AlertCircle,
  Layers, Wallet, Building2, ClipboardList
} from 'lucide-react';
import type { UserRole } from '../../types';

interface SidebarProps {
  role: UserRole;
  collapsed: boolean;
  onToggle: () => void;
}

interface NavItemDef {
  icon: React.ReactNode;
  label: string;
  to: string;
  badge?: number;
}

interface NavSection {
  title: string;
  items: NavItemDef[];
}

const providerNav: NavSection[] = [
  {
    title: 'Operations',
    items: [
      { icon: <LayoutDashboard size={18} />, label: 'Dashboard', to: '/provider' },
      { icon: <Users size={18} />, label: 'Patients', to: '/provider/patients' },
      { icon: <ClipboardList size={18} />, label: 'Encounters', to: '/provider/encounters' },
      { icon: <Shield size={18} />, label: 'Assurance', to: '/provider/assurance', badge: 3 },
    ],
  },
  {
    title: 'Finance',
    items: [
      { icon: <Receipt size={18} />, label: 'Billing', to: '/provider/billing' },
      { icon: <FileText size={18} />, label: 'Claims', to: '/provider/claims', badge: 5 },
      { icon: <Layers size={18} />, label: 'Subsidies', to: '/provider/subsidies' },
      { icon: <CreditCard size={18} />, label: 'Financing', to: '/provider/financing' },
      { icon: <Wallet size={18} />, label: 'Payments', to: '/provider/payments' },
    ],
  },
  {
    title: 'Compliance',
    items: [
      { icon: <Scale size={18} />, label: 'Disputes', to: '/provider/disputes', badge: 2 },
      { icon: <AlertCircle size={18} />, label: 'Ledger', to: '/provider/ledger' },
      { icon: <BarChart3 size={18} />, label: 'Analytics', to: '/provider/analytics' },
      { icon: <Settings size={18} />, label: 'Config', to: '/provider/config' },
    ],
  },
];

const patientNav: NavSection[] = [
  {
    title: 'My Care',
    items: [
      { icon: <LayoutDashboard size={18} />, label: 'My Bills', to: '/patient' },
      { icon: <Shield size={18} />, label: 'Coverage', to: '/patient/coverage' },
      { icon: <FileText size={18} />, label: 'Claims', to: '/patient/claims' },
    ],
  },
  {
    title: 'Payments',
    items: [
      { icon: <CreditCard size={18} />, label: 'Financing', to: '/patient/financing' },
      { icon: <Receipt size={18} />, label: 'Repayments', to: '/patient/repayments' },
      { icon: <Wallet size={18} />, label: 'History', to: '/patient/history' },
    ],
  },
  {
    title: 'Support',
    items: [
      { icon: <Scale size={18} />, label: 'Disputes', to: '/patient/disputes' },
    ],
  },
];

const partnerNav: NavSection[] = [
  {
    title: 'Partner View',
    items: [
      { icon: <Building2 size={18} />, label: 'Insurer Portal', to: '/partner/insurer' },
      { icon: <Layers size={18} />, label: 'Subsidy / NGO', to: '/partner/subsidy' },
      { icon: <CreditCard size={18} />, label: 'Financier', to: '/partner/financier' },
    ],
  },
];

const navForRole = (role: UserRole): NavSection[] => {
  if (role === 'patient') return patientNav;
  if (role === 'insurer' || role === 'subsidy_manager' || role === 'financier') return partnerNav;
  return providerNav;
};

export const Sidebar: React.FC<SidebarProps> = ({ role, collapsed, onToggle }) => {
  const sections = navForRole(role);

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo-mark" style={{ flexShrink: 0 }}>W</div>
        {!collapsed && (
          <div>
            <div className="logo-text">
              Welli<span>Sure</span>™
            </div>
            <div style={{ fontSize: '0.65rem', color: 'var(--color-text-muted)', marginTop: '1px' }}>
              Care Payment Assurance
            </div>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="sidebar-nav">
        {sections.map((section) => (
          <div key={section.title}>
            {!collapsed && (
              <div className="nav-section-label">{section.title}</div>
            )}
            {section.items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/provider' || item.to === '/patient' || item.to === '/partner/insurer'}
                className={({ isActive }: { isActive: boolean }) => `nav-item ${isActive ? 'active' : ''}`}
                title={collapsed ? item.label : undefined}
              >
                {item.icon}
                {!collapsed && <span style={{ flex: 1 }}>{item.label}</span>}
                {!collapsed && item.badge && (
                  <span className="nav-badge">{item.badge}</span>
                )}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      {/* Footer / Toggle */}
      <div className="sidebar-footer">
        <button
          onClick={onToggle}
          className="nav-item"
          style={{ width: '100%', cursor: 'pointer', background: 'none', border: 'none' }}
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>
    </aside>
  );
};
