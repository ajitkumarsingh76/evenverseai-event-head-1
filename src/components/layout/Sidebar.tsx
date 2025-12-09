import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, Target, TrendingUp, DollarSign, 
  Users, Calendar, FileText, CheckSquare, 
  BarChart2, Shield, Layers, Globe, Briefcase, Award, Clock,
  Swords, Library
} from 'lucide-react';
import { cn } from '../../lib/utils';

const navItems = [
  { path: '/', label: 'Overview', icon: LayoutDashboard },
  { path: '/mandate', label: '5-Year Mandate', icon: Target },
  { path: '/pnl', label: 'P&L & Revenue', icon: DollarSign },
  { path: '/ops', label: 'Sales & RevOps', icon: TrendingUp },
  { path: '/roadmap', label: '5-Year Roadmap', icon: Globe },
  { path: '/strategy', label: 'Annual Strategy', icon: Calendar },
  { path: '/competitors', label: 'Competitor Landscape', icon: Swords }, // New
  { path: '/portfolio', label: 'Event Portfolio', icon: Library }, // New
  { path: '/org', label: 'Org Structure', icon: Users },
  { path: '/sops', label: 'SOP Framework', icon: FileText },
  { path: '/daci', label: 'Decision Models', icon: CheckSquare },
  { path: '/performance', label: 'Performance Review', icon: Award },
  { path: '/okrs', label: 'OKR Framework', icon: BarChart2 },
  { path: '/kpis', label: 'KPI Library', icon: Briefcase },
  { path: '/execution', label: '104-Week Plan', icon: Clock },
];

export const Sidebar = () => {
  return (
    <aside className="w-64 bg-slate-900 text-slate-300 h-screen fixed left-0 top-0 overflow-y-auto border-r border-slate-800 hidden md:block z-50">
      <div className="p-6 border-b border-slate-800">
        <h1 className="text-2xl font-bold text-white tracking-tight">
          Eventverse<span className="text-indigo-500">AI</span>
        </h1>
        <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider">Business Head Console</p>
      </div>
      <nav className="p-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                isActive 
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/20" 
                  : "hover:bg-slate-800 hover:text-white"
              )
            }
          >
            <item.icon size={18} />
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="p-6 border-t border-slate-800 mt-auto">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-xs">
            BH
          </div>
          <div>
            <p className="text-sm font-medium text-white">Business Head</p>
            <p className="text-xs text-slate-500">Admin Access</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
