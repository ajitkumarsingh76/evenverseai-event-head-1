import React from 'react';
import { useData } from '../context/DataContext';
import { Card } from '../components/ui/Card';
import { Swords, Shield, Zap, Globe, Cpu, Activity, Factory, Building2, Users, PieChart } from 'lucide-react';
import { ResponsiveContainer, Treemap, Tooltip } from 'recharts';

export const CompetitorLandscape = () => {
  const { data } = useData();
  
  if (!data.sections.marketAnalysis) return <div>Loading Market Data...</div>;

  const { competitors, competitorProfiles } = data.sections.marketAnalysis;

  // Prepare data for Treemap (Market Share)
  const treeMapData = competitorProfiles.map(p => ({
    name: p.name,
    size: parseInt(p.marketShare.replace('%', '')),
    type: p.type
  }));

  const getIconForVertical = (name: string) => {
    if (name.includes("Manufacturing")) return Factory;
    if (name.includes("Pharma")) return Activity;
    if (name.includes("Defense")) return Shield;
    if (name.includes("AI")) return Cpu;
    if (name.includes("Fintech")) return Building2;
    return Globe;
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-slate-200 shadow-lg rounded-lg">
          <p className="font-bold text-slate-900">{payload[0].payload.name}</p>
          <p className="text-sm text-slate-600">Share: {payload[0].value}%</p>
          <p className="text-xs text-slate-400">{payload[0].payload.type}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Strategic Market Map</h1>
        <p className="text-slate-500 mt-2">High-level view of vertical dominance and market share distribution.</p>
      </div>

      {/* Market Share Visualization */}
      <Card title="Organizer Market Share (India/APAC)">
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <Treemap
              data={treeMapData}
              dataKey="size"
              aspectRatio={4 / 3}
              stroke="#fff"
              fill="#6366f1"
            >
              <Tooltip content={<CustomTooltip />} />
            </Treemap>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex gap-4 text-sm text-slate-600 justify-center">
          <div className="flex items-center gap-2"><div className="w-3 h-3 bg-indigo-600 rounded-sm"></div> Global Giants</div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 bg-indigo-400 rounded-sm"></div> Industry Bodies</div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 bg-indigo-200 rounded-sm"></div> Private Agencies</div>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-8">
        {/* Vertical Dominance */}
        <div>
          <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Factory className="text-indigo-600" /> Vertical Dominance Map
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {competitors.verticals.map((vertical, idx) => {
              const Icon = getIconForVertical(vertical.name);
              return (
                <Card key={idx} className="h-full border-t-4 border-t-indigo-500 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                      <Icon size={20} />
                    </div>
                    <h3 className="font-bold text-slate-900">{vertical.name}</h3>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase mb-2">Incumbents</h4>
                      <div className="flex flex-wrap gap-2">
                        {vertical.players.map((player, p) => (
                          <span key={p} className="px-2 py-1 bg-slate-100 text-slate-700 text-xs rounded border border-slate-200">
                            {player}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="bg-amber-50 p-3 rounded-lg border border-amber-100">
                      <h4 className="text-xs font-bold text-amber-600 uppercase mb-1">Entry Barrier</h4>
                      <p className="text-sm text-slate-700 leading-snug">{vertical.notes}</p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Horizontal Formats */}
        <div>
          <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Zap className="text-purple-600" /> Event Formats (Horizontals)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {competitors.horizontals.map((horizontal, idx) => (
              <Card key={idx} className="border-l-4 border-l-purple-500">
                <h3 className="text-lg font-bold text-slate-900 mb-3">{horizontal.type}</h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  {horizontal.players.map((player, p) => (
                    <span key={p} className="px-3 py-1 bg-purple-50 text-purple-700 text-sm rounded-full font-medium">
                      {player}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-slate-600 italic">"{horizontal.notes}"</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
