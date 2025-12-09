import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Card } from '../components/ui/Card';
import { Search, ArrowUpRight, AlertCircle, CheckCircle } from 'lucide-react';

export const KpiLibrary = () => {
  const { data } = useData();
  const { kpiLibrary } = data.sections;
  const [search, setSearch] = useState('');

  const filteredKpis = kpiLibrary.filter(k => 
    k.name.toLowerCase().includes(search.toLowerCase()) || 
    k.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">KPI Library</h1>
          <p className="text-slate-500 mt-2">Comprehensive metrics catalog for all business units.</p>
        </div>
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search KPIs..." 
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredKpis.map((kpi, i) => (
          <Card key={i} className="hover:shadow-md transition-shadow border-l-4 border-l-transparent hover:border-l-indigo-500">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{kpi.category}</span>
              {kpi.status === 'On Track' || kpi.status === 'Excellent' ? (
                <CheckCircle size={16} className="text-green-500" />
              ) : (
                <AlertCircle size={16} className="text-amber-500" />
              )}
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-1">{kpi.name}</h3>
            <div className="flex items-baseline gap-2 mt-4">
              <span className="text-sm text-slate-500">Target:</span>
              <span className="text-xl font-bold text-indigo-600">{kpi.target}</span>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between items-center">
              <span className={`text-xs px-2 py-1 rounded font-medium ${
                kpi.status === 'Excellent' ? 'bg-green-100 text-green-700' :
                kpi.status === 'On Track' ? 'bg-blue-50 text-blue-700' :
                kpi.status === 'At Risk' ? 'bg-red-50 text-red-700' :
                'bg-amber-50 text-amber-700'
              }`}>
                {kpi.status}
              </span>
              <button className="text-slate-400 hover:text-indigo-600">
                <ArrowUpRight size={18} />
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
