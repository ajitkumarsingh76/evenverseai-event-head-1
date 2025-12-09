import React from 'react';
import { useData } from '../context/DataContext';
import { Card } from '../components/ui/Card';
import { Flag, MapPin, TrendingUp } from 'lucide-react';

export const Roadmap = () => {
  const { data } = useData();
  const { mandate } = data.sections;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">5-Year Strategic Roadmap</h1>
        <p className="text-slate-500 mt-2">Long-term vision, expansion milestones, and revenue targets.</p>
      </div>

      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-slate-200 hidden md:block" />

        <div className="space-y-12">
          {mandate.timeline.map((year, idx) => (
            <div key={idx} className="relative flex flex-col md:flex-row gap-8 items-start">
              {/* Timeline Node */}
              <div className="absolute left-8 -translate-x-1/2 w-4 h-4 rounded-full bg-indigo-600 border-4 border-white shadow hidden md:block mt-6" />
              
              {/* Year Marker */}
              <div className="md:w-32 flex-shrink-0 pt-4 pl-16 md:pl-0">
                <span className="text-2xl font-black text-slate-200 md:text-right block">{year.year}</span>
              </div>

              {/* Content Card */}
              <Card className="flex-1 relative overflow-hidden group hover:border-indigo-300 transition-all">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Flag size={100} />
                </div>
                
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 border-b border-slate-100 pb-4">
                  <div>
                    <h3 className="text-xl font-bold text-indigo-700">{year.theme}</h3>
                    <p className="text-slate-500 text-sm">{year.focus}</p>
                  </div>
                  <div className="mt-2 md:mt-0 px-4 py-2 bg-green-50 text-green-700 rounded-lg font-bold text-right">
                    {year.revenue} <span className="text-xs font-normal text-green-600 block">Target Revenue</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase mb-3">Key Initiatives</h4>
                    <ul className="space-y-2">
                      {year.initiatives?.map((init, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-slate-700">
                          <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                          {init}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-4">
                    <h4 className="text-xs font-bold text-slate-400 uppercase mb-2">Success Indicators</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin size={14} className="text-slate-400" />
                        <span>Market Expansion</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <TrendingUp size={14} className="text-slate-400" />
                        <span>Revenue Diversification</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
