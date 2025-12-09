import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Card } from '../components/ui/Card';
import { Shield, CheckSquare, Layers } from 'lucide-react';
import { cn } from '../lib/utils';

export const DecisionModels = () => {
  const { data } = useData();
  const { raci, daci, rapid } = data.sections;
  const [activeTab, setActiveTab] = useState<'raci' | 'daci' | 'rapid'>('daci');

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Decision Frameworks</h1>
        <p className="text-slate-500 mt-2">Governance models for clarity, speed, and accountability.</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-slate-200">
        {[
          { id: 'daci', label: 'DACI Model', icon: CheckSquare },
          { id: 'rapid', label: 'RAPID Model', icon: Shield },
          { id: 'raci', label: 'RACI Matrix', icon: Layers },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={cn(
              "flex items-center gap-2 px-6 py-3 border-b-2 font-medium transition-colors",
              activeTab === tab.id 
                ? "border-indigo-600 text-indigo-600" 
                : "border-transparent text-slate-500 hover:text-slate-700"
            )}
          >
            <tab.icon size={18} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="min-h-[500px]">
        {activeTab === 'daci' && (
          <Card title="DACI: Driver, Approver, Contributor, Informed">
             <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-500">
                  <tr>
                    <th className="px-6 py-4">Decision</th>
                    <th className="px-6 py-4 text-indigo-600">Driver</th>
                    <th className="px-6 py-4 text-purple-600">Approver</th>
                    <th className="px-6 py-4">Contributors</th>
                    <th className="px-6 py-4">Informed</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {daci.map((row, i) => (
                    <tr key={i} className="hover:bg-slate-50">
                      <td className="px-6 py-4 font-medium">{row.decision}</td>
                      <td className="px-6 py-4 font-bold text-indigo-700">{row.driver}</td>
                      <td className="px-6 py-4 font-bold text-purple-700">{row.approver}</td>
                      <td className="px-6 py-4 text-slate-600">{row.contributors}</td>
                      <td className="px-6 py-4 text-slate-500">{row.informed}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {activeTab === 'rapid' && (
          <Card title="RAPID: Recommend, Agree, Perform, Input, Decide">
             <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-500">
                  <tr>
                    <th className="px-6 py-4">Activity</th>
                    <th className="px-6 py-4">Recommend</th>
                    <th className="px-6 py-4">Agree</th>
                    <th className="px-6 py-4 text-green-600">Perform</th>
                    <th className="px-6 py-4">Input</th>
                    <th className="px-6 py-4 text-red-600">Decide</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {rapid.map((row, i) => (
                    <tr key={i} className="hover:bg-slate-50">
                      <td className="px-6 py-4 font-medium">{row.activity}</td>
                      <td className="px-6 py-4">{row.recommend}</td>
                      <td className="px-6 py-4">{row.agree}</td>
                      <td className="px-6 py-4 font-bold text-green-700">{row.perform}</td>
                      <td className="px-6 py-4">{row.input}</td>
                      <td className="px-6 py-4 font-bold text-red-700">{row.decide}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {activeTab === 'raci' && (
          <Card title="RACI: Responsible, Accountable, Consulted, Informed">
             <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-500">
                  <tr>
                    <th className="px-6 py-4">Task</th>
                    <th className="px-6 py-4 text-indigo-600">Responsible</th>
                    <th className="px-6 py-4 text-purple-600">Accountable</th>
                    <th className="px-6 py-4">Consulted</th>
                    <th className="px-6 py-4">Informed</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {raci.map((row, i) => (
                    <tr key={i} className="hover:bg-slate-50">
                      <td className="px-6 py-4 font-medium">{row.task}</td>
                      <td className="px-6 py-4 font-bold text-indigo-700">{row.r}</td>
                      <td className="px-6 py-4 font-bold text-purple-700">{row.a}</td>
                      <td className="px-6 py-4 text-slate-600">{row.c}</td>
                      <td className="px-6 py-4 text-slate-500">{row.i}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};
