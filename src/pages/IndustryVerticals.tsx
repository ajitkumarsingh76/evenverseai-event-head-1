import React from 'react';
import { useData } from '../context/DataContext';
import { Card } from '../components/ui/Card';
import { Factory, Activity, Shield, Cpu, Database, Server } from 'lucide-react';

const icons: Record<string, any> = {
  "Manufacturing 4.0": Factory,
  "Pharma & Biotech": Activity,
  "Defense & Aerospace": Shield,
  "AI & GenAI": Cpu,
  "Cybersecurity": Database,
  "ERP & Enterprise Tech": Server
};

export const IndustryVerticals = () => {
  const { data } = useData();
  const { industryVerticals } = data.sections;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Industry Vertical Strategy</h1>
        <p className="text-slate-500 mt-2">Deep-dive playbooks for specific industrial domains.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {industryVerticals.map((vertical, i) => {
          const Icon = icons[vertical.name] || Factory;
          return (
            <Card key={i} className="border-t-4 border-t-indigo-500">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                  <Icon size={32} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">{vertical.name}</h2>
                  <p className="text-sm text-slate-500">{vertical.focus}</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-slate-50 p-4 rounded-lg">
                  <h3 className="text-xs font-bold text-slate-500 uppercase mb-2">Strategic Approach</h3>
                  <p className="text-sm text-slate-700 leading-relaxed italic">"{vertical.strategy}"</p>
                </div>

                <div>
                  <h3 className="text-xs font-bold text-slate-500 uppercase mb-2">Key Competitor Events</h3>
                  <div className="flex flex-wrap gap-2">
                    {vertical.keyEvents.map((event, idx) => (
                      <span key={idx} className="px-3 py-1 bg-white border border-slate-200 rounded-full text-sm text-slate-600 shadow-sm">
                        {event}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-bold text-slate-500 uppercase mb-2">Primary Rivals</h3>
                  <div className="flex gap-2">
                    {vertical.competitors.map((comp, idx) => (
                      <span key={idx} className="px-2 py-1 bg-red-50 text-red-700 text-xs font-bold rounded">
                        {comp}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
