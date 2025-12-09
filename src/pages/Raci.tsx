import React from 'react';
import { useData } from '../context/DataContext';
import { Card } from '../components/ui/Card';

export const Raci = () => {
  const { data } = useData();
  const { raci } = data.sections;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">RACI Matrix</h1>
        <p className="text-slate-500 mt-2">Responsible, Accountable, Consulted, Informed framework for event operations.</p>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { l: 'R', t: 'Responsible', d: 'The doer. Completes the task.' },
          { l: 'A', t: 'Accountable', d: 'The owner. Signs off on work.' },
          { l: 'C', t: 'Consulted', d: 'The expert. Provides input.' },
          { l: 'I', t: 'Informed', d: 'The stakeholder. Kept in loop.' },
        ].map((item) => (
          <div key={item.l} className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
            <div className="text-2xl font-bold text-indigo-600 mb-1">{item.l}</div>
            <div className="font-semibold text-slate-900">{item.t}</div>
            <div className="text-xs text-slate-500 mt-1">{item.d}</div>
          </div>
        ))}
      </div>

      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-900 text-white">
              <tr>
                <th className="px-6 py-4 w-1/3">Activity / Decision</th>
                <th className="px-6 py-4 text-center bg-indigo-600 w-1/6">Responsible</th>
                <th className="px-6 py-4 text-center bg-purple-600 w-1/6">Accountable</th>
                <th className="px-6 py-4 text-center w-1/6">Consulted</th>
                <th className="px-6 py-4 text-center w-1/6">Informed</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {raci.map((row, index) => (
                <tr key={index} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900">{row.task}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-block px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold border border-indigo-200">
                      {row.r}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-block px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-bold border border-purple-200">
                      {row.a}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center text-slate-600">{row.c}</td>
                  <td className="px-6 py-4 text-center text-slate-500">{row.i}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
