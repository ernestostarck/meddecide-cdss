'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, HeartPulse, Calculator, Cpu, User } from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Nuevo Diagnóstico', path: '/new-assessment', icon: HeartPulse },
    { name: 'Calculadoras Clínicas', path: '/calculators', icon: Calculator },
    { name: 'Arquitectura Serverless', path: '/architecture', icon: Cpu },
  ];

  return (
    <aside className="sidebar">
      <div className="logo-section">
        <div className="logo-icon">MD</div>
        <div>
          <h1 className="logo-text">MedDecide</h1>
          <span className="logo-badge">DSS</span>
        </div>
      </div>

      <nav style={{ flex: 1 }}>
        <ul className="nav-list">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.path;
            return (
              <li key={item.path}>
                <Link 
                  href={item.path} 
                  className={`nav-link ${isActive ? 'active' : ''}`}
                >
                  <Icon size={18} />
                  <span>{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="sidebar-footer">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <User size={14} />
          <span>Dr. Ernest (Demo)</span>
        </div>
        <div>MedDecide DSS v1.0.0</div>
      </div>
    </aside>
  );
}
