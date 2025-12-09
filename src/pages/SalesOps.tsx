import React from 'react';
import { useData } from '../context/DataContext';
import { Card } from '../components/ui/Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, Cell } from 'recharts';
import { TrendingUp, Users, DollarSign, Target, Filter, Loader2 } from 'lucide-react';
import { formatCurrency } from '../lib/utils';

export const SalesOps = () => {
  const { data } = useData();
  
  // Guard clause for data availability
  if (!data || !data.sections || !data.sections.salesOps) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-slate-500 space-y-4">
        <Loader2 className="animate-spin text-indigo-600" size={32} />
        <p>Loading Sales Operations Data...</p>
        <p className="text-xs text-slate-400">If this persists, try resetting data in settings.</p>
      </div>
    );
  }

  const { salesOps } = data.sections;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Sales Ops & Demand Gen</h1>
          <p className="text-slate-500 mt-2">Funnel analytics, lead attribution, and revenue operations.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50">
          <Filter size={16} /> Filter View
        </button>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Total Pipeline", value: "$12.5M", icon: DollarSign, color: "text-green-600" },
          { label: "Conversion Rate", value: "3.2%", icon: TrendingUp, color: "text-indigo-600" },
          { label: "Active Leads", value: "3,450", icon: Users, color: "text-blue-600" },
          { label: "Avg Deal Size", value: "$45k", icon: Target, color: "text-purple-600" },
        ].map((stat, i) => (
          <Card key={i} className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg bg-slate-50 ${stat.color}`}>
                <stat.icon size={20} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Funnel Chart */}
        <Card title="Lead-to-Revenue Funnel" className="lg:col-span-2 h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={salesOps.funnel} layout="horizontal" margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="stage" />
              <YAxis />
              <Tooltip formatter={(value) => value.toLocaleString()} />
              <Area type="monotone" dataKey="value" stroke="#6366f1" fill="#818cf8" fillOpacity={0.2} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Lead Sources */}
        <Card title="Lead Sources" className="h-[400px] overflow-y-auto">
          <div className="space-y-4">
            {salesOps.leadSources.map((source, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 border border-slate-100 rounded-lg hover:bg-slate-50">
                <div>
                  <p className="font-medium text-slate-900">{source.source}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    source.quality === 'High' || source.quality === 'Very High' ? 'bg-green-100 text-green-700' :
                    source.quality === 'Medium' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {source.quality} Quality
                  </span>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-900">{source.count}</p>
                  <p className="text-xs text-slate-500">leads</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Strategic Initiatives */}
      <Card title="Growth Strategies & Campaigns">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-medium">
              <tr>
                <th className="px-6 py-4">Strategy Name</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Owner</th>
                <th className="px-6 py-4">Est. Impact</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {salesOps.strategies.map((strat, i) => (
                <tr key={i}>
                  <td className="px-6 py-4 font-medium text-slate-900">{strat.name}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      strat.status === 'Active' ? 'bg-green-100 text-green-800' :
                      strat.status === 'Planned' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {strat.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{strat.owner}</td>
                  <td className="px-6 py-4">
                    <span className={`font-bold ${
                      strat.impact === 'High' ? 'text-green-600' : 'text-amber-600'
                    }`}>{strat.impact}</span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-indigo-600 hover:text-indigo-900 font-medium">Details</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
