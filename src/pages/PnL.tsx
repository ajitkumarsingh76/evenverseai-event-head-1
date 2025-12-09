import React from 'react';
import { useData } from '../context/DataContext';
import { Card } from '../components/ui/Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { formatCurrency } from '../lib/utils';

const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#10b981'];

export const PnL = () => {
  const { data } = useData();
  const { pnl } = data.sections;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">P&L & Revenue Architecture</h1>
        <p className="text-slate-500 mt-2">Financial modeling, unit economics, and profitability roadmap.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Revenue Growth Trajectory (5 Years)" className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={pnl.targets}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="year" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `$${value/1000000}M`} />
              <Tooltip formatter={(value: number) => formatCurrency(value)} cursor={{fill: '#f1f5f9'}} />
              <Legend />
              <Bar dataKey="revenue" name="Revenue" fill="#6366f1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Profit Margin Evolution" className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={pnl.targets}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="year" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `${value}%`} />
              <Tooltip />
              <Legend />
              <Bar dataKey="margin" name="Net Margin %" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="Revenue Stream Mix">
          <div className="flex flex-col md:flex-row items-center">
            <div className="h-64 w-full md:w-1/2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pnl.revenueStreams}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pnl.revenueStreams.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-full md:w-1/2 space-y-4">
              {pnl.revenueStreams.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                    <span className="text-sm text-slate-600">{item.name}</span>
                  </div>
                  <span className="font-bold text-slate-900">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card title="Cost Structure Breakdown">
          <div className="space-y-6">
            {pnl.costs.map((item, index) => (
              <div key={index}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-slate-700">{item.name}</span>
                  <span className="text-slate-500">{item.value}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div 
                    className="bg-slate-800 h-2 rounded-full" 
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card title="Detailed Financial Grid" className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
            <tr>
              <th className="px-6 py-4">Metric</th>
              <th className="px-6 py-4">Year 1</th>
              <th className="px-6 py-4">Year 2</th>
              <th className="px-6 py-4">Year 3</th>
              <th className="px-6 py-4">Year 4</th>
              <th className="px-6 py-4">Year 5</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            <tr>
              <td className="px-6 py-4 font-medium text-slate-900">Gross Revenue</td>
              {pnl.targets.map((t, i) => <td key={i} className="px-6 py-4">{formatCurrency(t.revenue)}</td>)}
            </tr>
            <tr>
              <td className="px-6 py-4 font-medium text-slate-900">COGS (Est.)</td>
              {pnl.targets.map((t, i) => <td key={i} className="px-6 py-4 text-red-500">-{formatCurrency(t.revenue * 0.6)}</td>)}
            </tr>
            <tr>
              <td className="px-6 py-4 font-medium text-slate-900">Gross Margin</td>
              {pnl.targets.map((t, i) => <td key={i} className="px-6 py-4 font-bold text-green-600">{formatCurrency(t.revenue * 0.4)}</td>)}
            </tr>
            <tr>
              <td className="px-6 py-4 font-medium text-slate-900">EBITDA %</td>
              {pnl.targets.map((t, i) => <td key={i} className="px-6 py-4">{t.margin}%</td>)}
            </tr>
          </tbody>
        </table>
      </Card>
    </div>
  );
};
