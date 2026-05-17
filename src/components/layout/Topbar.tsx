import React, { useState } from 'react';
import { Search, Bell, HelpCircle, LogOut, ChevronDown } from 'lucide-react';
import type { UserRole } from '../../types';

interface TopbarProps {
  role: UserRole;
  onRoleChange: () => void;
}

const roleLabels: Record<UserRole, string> = {
  provider_admin: 'Provider Admin',
  clinical_staff: 'Clinical Staff',
  patient: 'Patient View',
  insurer: 'Insurer Portal',
  subsidy_manager: 'NGO / Subsidy',
  financier: 'Financier Portal',
  system_admin: 'System Admin',
};

const roleInitials: Record<UserRole, string> = {
  provider_admin: 'PA',
  clinical_staff: 'CS',
  patient: 'PT',
  insurer: 'IN',
  subsidy_manager: 'NG',
  financier: 'FI',
  system_admin: 'SA',
};

export const Topbar: React.FC<TopbarProps> = ({ role, onRoleChange }) => {
  const [hasNotif] = useState(true);

  return (
    <header className="topbar">
      {/* Search */}
      <div className="topbar-search">
        <Search size={15} className="topbar-search-icon" />
        <input placeholder="Search patients, bills, claims..." />
      </div>

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Actions */}
      <div className="topbar-actions">
        {/* Role switcher */}
        <button className="role-badge-pill" onClick={onRoleChange}>
          <span>{roleLabels[role]}</span>
          <ChevronDown size={13} />
        </button>

        {/* Notifications */}
        <button className="topbar-icon-btn">
          <Bell size={18} />
          {hasNotif && <span className="notif-dot" />}
        </button>

        {/* Help */}
        <button className="topbar-icon-btn">
          <HelpCircle size={18} />
        </button>

        {/* Divider */}
        <div style={{ width: 1, height: 24, background: 'var(--color-border)', margin: '0 4px' }} />

        {/* Avatar */}
        <div className="avatar">{roleInitials[role]}</div>
      </div>
    </header>
  );
};
