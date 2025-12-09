import React from 'react';
import { useData } from '../context/DataContext';
import { Card } from '../components/ui/Card';
import { Calendar, TrendingUp, Globe, DollarSign } from 'lucide-react';

export const AnnualStrategy = () => {
  const { data } = useData();
  const { annualStrategy } = data.sections;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Annual Strategy Plan</h1>
        <p className="text-slate-500 mt-2">Year-by-year breakdown of objectives, programs, and channel strategies.</p>
      </div>

      <div className="space-y-8">
        {annualStrategy.years.map((year, idx) => (
          <Card key={idx} className="border-l-4 border-l-indigo-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">{year.year}</h2>
                <div className="flex items-center gap-2 mt-1">
                  <span className="px-2 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded uppercase">
                    Budget: {year.budget}
                  </span>
                </div>
              </div>
              <div className="mt-4 md:mt-0 flex gap-2">
                {year.objectives.map((obj, i) => (
                  <span key={i} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-sm font-medium">
                    {obj}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-bold text-slate-500 uppercase mb-3 flex items-center gap-2">
                  <Calendar size={14} /> Key Programs
                </h3>
                <ul className="space-y-2">
                  {year.programs.map((prog, i) => (
                    <li key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                      <div className="w-2 h-2 rounded-full bg-indigo-500" />
                      <span className="text-slate-700 font-medium">{prog}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-500 uppercase mb-3 flex items-center gap-2">
                  <Globe size={14} /> Channel Strategy
                </h3>
                <div className="flex flex-wrap gap-2">
                  {year.channels.map((chan, i) => (
                    <span key={i} className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-600 shadow-sm">
                      {chan}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
