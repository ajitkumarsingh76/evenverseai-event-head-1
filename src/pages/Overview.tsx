import React from 'react';
import { useData } from '../context/DataContext';
import { Card } from '../components/ui/Card';
import { motion } from 'framer-motion';
import { ArrowRight, Target, Users, TrendingUp, Globe } from 'lucide-react';

export const Overview = () => {
  const { data } = useData();
  const { rolePurpose } = data.sections;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Executive Dashboard</h1>
        <p className="text-slate-500 mt-2">Welcome back. Here is the high-level strategic overview of the Event Management mandate.</p>
      </div>

      {/* Hero Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {rolePurpose.kpis.map((kpi, idx) => (
          <Card key={idx} delay={idx * 0.1} className="border-l-4 border-l-indigo-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">{kpi.label}</p>
                <p className="text-3xl font-bold text-slate-900 mt-2">{kpi.value}</p>
              </div>
              <div className="p-3 bg-indigo-50 rounded-lg text-indigo-600">
                {idx === 0 ? <TrendingUp /> : idx === 1 ? <Globe /> : <Users />}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Mission Statement */}
      <Card title="Role Purpose & Charter" className="bg-gradient-to-r from-slate-900 to-slate-800 text-white border-none">
        <div className="max-w-3xl">
          <p className="text-2xl font-light leading-relaxed text-slate-200">
            "{rolePurpose.mission}"
          </p>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-slate-700 pt-8">
            {rolePurpose.strategicIntent.map((intent, i) => (
              <div key={i}>
                <div className="flex items-center gap-2 mb-2 text-indigo-400 font-semibold">
                  <Target size={16} />
                  <span>Strategic Pillar {i + 1}</span>
                </div>
                <p className="text-slate-300 text-sm">{intent}</p>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Core Responsibilities" subtitle="Key areas of ownership">
          <ul className="space-y-4">
            {rolePurpose.responsibilities.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <div className="mt-1 min-w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs">✓</div>
                <span className="text-slate-700">{item}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Quick Actions" subtitle="Jump to key frameworks">
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "View P&L Model", path: "/pnl" },
              { label: "Check OKRs", path: "/okrs" },
              { label: "SOP Repository", path: "/sops" },
              { label: "RACI Matrix", path: "/raci" },
            ].map((action, i) => (
              <a 
                key={i} 
                href={action.path}
                className="p-4 rounded-lg border border-slate-200 hover:border-indigo-500 hover:bg-indigo-50 transition-all group flex items-center justify-between"
              >
                <span className="font-medium text-slate-700 group-hover:text-indigo-700">{action.label}</span>
                <ArrowRight size={16} className="text-slate-400 group-hover:text-indigo-500" />
              </a>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};
