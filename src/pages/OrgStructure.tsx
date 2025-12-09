import React from 'react';
import { useData } from '../context/DataContext';
import { Card } from '../components/ui/Card';
import { Users, UserPlus, Briefcase } from 'lucide-react';

export const OrgStructure = () => {
  const { data } = useData();
  const { orgStructure } = data.sections;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Organizational Structure</h1>
        <p className="text-slate-500 mt-2">Team hierarchy, department roles, and 5-year hiring plan.</p>
      </div>

      {/* Hiring Roadmap */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {orgStructure.hiringPlan.map((plan, i) => (
          <Card key={i} className="text-center p-4 border-t-4 border-t-indigo-500">
            <p className="text-lg font-bold text-slate-900">{plan.year}</p>
            <p className="text-3xl font-bold text-indigo-600 my-2">{plan.count}</p>
            <p className="text-xs text-slate-500 uppercase tracking-wide">Headcount</p>
            <p className="text-xs text-slate-400 mt-2 border-t pt-2">{plan.focus}</p>
          </Card>
        ))}
      </div>

      {/* Departments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {orgStructure.departments.map((dept, i) => (
          <Card key={i} className="flex flex-col h-full">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                <Briefcase size={20} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">{dept.name}</h3>
                <p className="text-xs text-slate-500">Lead: {dept.head}</p>
              </div>
            </div>
            
            <div className="flex-1 bg-slate-50 rounded-lg p-4">
              <h4 className="text-xs font-bold text-slate-400 uppercase mb-3 flex items-center gap-2">
                <Users size={12} /> Key Roles
              </h4>
              <ul className="space-y-2">
                {dept.roles.map((role, r) => (
                  <li key={r} className="text-sm text-slate-700 flex items-center gap-2">
                    <div className="w-1 h-1 bg-slate-400 rounded-full" />
                    {role}
                  </li>
                ))}
              </ul>
            </div>
            
            <button className="mt-4 w-full py-2 border border-dashed border-slate-300 rounded-lg text-slate-500 text-sm hover:border-indigo-500 hover:text-indigo-600 flex items-center justify-center gap-2 transition-colors">
              <UserPlus size={14} /> Add Role
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
};
