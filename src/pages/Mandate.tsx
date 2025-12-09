import React from 'react';
import { useData } from '../context/DataContext';
import { Card } from '../components/ui/Card';
import { Flag, CheckCircle } from 'lucide-react';

export const Mandate = () => {
  const { data } = useData();
  const { mandate } = data.sections;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">5-Year Mandate</h1>
        <p className="text-slate-500 mt-2">Vision, Strategy, and Execution Roadmap</p>
      </div>

      <Card className="bg-indigo-600 text-white">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-white/10 rounded-full">
            <Flag size={32} />
          </div>
          <div>
            <h2 className="text-lg font-medium text-indigo-100">Vision 2030</h2>
            <p className="text-2xl font-bold">{mandate.vision}</p>
          </div>
        </div>
      </Card>

      <div className="relative border-l-2 border-indigo-200 ml-4 space-y-12 py-4">
        {mandate.timeline.map((item, index) => (
          <div key={index} className="relative pl-8">
            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-indigo-600 border-4 border-white shadow-sm" />
            <div className="flex flex-col md:flex-row md:items-start gap-6">
              <div className="md:w-32 flex-shrink-0">
                <span className="text-sm font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                  {item.year}
                </span>
              </div>
              <Card className="flex-1 -mt-4">
                <h3 className="text-xl font-bold text-slate-900 mb-1">{item.theme}</h3>
                <p className="text-slate-600 mb-4">{item.focus}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 bg-slate-50 p-4 rounded-lg">
                  <div>
                    <h4 className="text-xs font-semibold text-slate-500 uppercase mb-2">Key Initiatives</h4>
                    <ul className="space-y-1">
                      <li className="text-sm text-slate-700 flex items-center gap-2"><CheckCircle size={12} className="text-green-500"/> Initiative Alpha</li>
                      <li className="text-sm text-slate-700 flex items-center gap-2"><CheckCircle size={12} className="text-green-500"/> Strategic Hire</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-500 uppercase mb-2">Success Metrics</h4>
                    <ul className="space-y-1">
                      <li className="text-sm text-slate-700 flex items-center gap-2"><div className="w-1 h-1 bg-slate-400 rounded-full"/> Revenue Growth</li>
                      <li className="text-sm text-slate-700 flex items-center gap-2"><div className="w-1 h-1 bg-slate-400 rounded-full"/> Market Share</li>
                    </ul>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
