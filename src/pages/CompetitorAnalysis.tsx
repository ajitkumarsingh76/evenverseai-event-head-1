import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Card } from '../components/ui/Card';
import { Swords, TrendingDown, TrendingUp, ShieldAlert, Globe, MapPin, Target, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

export const CompetitorAnalysis = () => {
  const { data } = useData();
  const { competitorProfiles } = data.sections.marketAnalysis;
  const [selectedId, setSelectedId] = useState(competitorProfiles[0].id);

  const selectedCompetitor = competitorProfiles.find(c => c.id === selectedId) || competitorProfiles[0];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Competitor Intelligence Deck</h1>
        <p className="text-slate-500 mt-2">Deep-dive profiles, SWOT analysis, and threat assessment of key market players.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 h-[calc(100vh-200px)] min-h-[600px]">
        {/* Sidebar List */}
        <div className="w-full lg:w-80 flex-shrink-0 overflow-y-auto pr-2 space-y-2">
          {competitorProfiles.map((comp) => (
            <button
              key={comp.id}
              onClick={() => setSelectedId(comp.id)}
              className={cn(
                "w-full text-left p-4 rounded-xl border transition-all group relative overflow-hidden",
                selectedId === comp.id
                  ? "bg-slate-900 text-white border-slate-900 shadow-lg"
                  : "bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:shadow-md"
              )}
            >
              <div className="flex justify-between items-start mb-1">
                <span className={cn(
                  "text-xs font-bold uppercase tracking-wider",
                  selectedId === comp.id ? "text-indigo-400" : "text-slate-400"
                )}>{comp.type}</span>
                {selectedId === comp.id && <ChevronRight size={16} className="text-indigo-400" />}
              </div>
              <h3 className={cn(
                "font-bold text-lg leading-tight",
                selectedId === comp.id ? "text-white" : "text-slate-900"
              )}>{comp.name}</h3>
              <div className="mt-2 flex items-center gap-2">
                <span className={cn(
                  "text-xs px-2 py-0.5 rounded",
                  selectedId === comp.id ? "bg-slate-800 text-slate-300" : "bg-slate-100 text-slate-500"
                )}>Share: {comp.marketShare}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Detail View */}
        <div className="flex-1 overflow-y-auto">
          <Card className="h-full border-t-4 border-t-indigo-600">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 pb-6 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-3xl font-bold text-slate-900">{selectedCompetitor.name}</h2>
                  <span className={cn(
                    "px-3 py-1 rounded-full text-xs font-bold uppercase",
                    selectedCompetitor.threatLevel === 'Critical' ? "bg-red-100 text-red-700" :
                    selectedCompetitor.threatLevel === 'High' ? "bg-orange-100 text-orange-700" :
                    "bg-blue-100 text-blue-700"
                  )}>
                    {selectedCompetitor.threatLevel} Threat
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm text-slate-500">
                  <span className="flex items-center gap-1"><MapPin size={14} /> HQ: {selectedCompetitor.hq}</span>
                  <span className="flex items-center gap-1"><Globe size={14} /> Dominance: {selectedCompetitor.dominance}</span>
                </div>
              </div>
              <div className="mt-4 md:mt-0 text-right">
                <div className="text-3xl font-bold text-indigo-600">{selectedCompetitor.marketShare}</div>
                <div className="text-xs text-slate-400 uppercase tracking-wide">Est. Market Share</div>
              </div>
            </div>

            {/* Strategy Quote */}
            <div className="bg-slate-50 p-4 rounded-lg border-l-4 border-indigo-500 mb-8">
              <h4 className="text-xs font-bold text-slate-400 uppercase mb-1">Core Strategy</h4>
              <p className="text-lg text-slate-700 italic font-medium">"{selectedCompetitor.strategy}"</p>
            </div>

            {/* SWOT Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <h4 className="flex items-center gap-2 text-sm font-bold text-green-700 mb-3">
                  <TrendingUp size={16} /> Key Strengths
                </h4>
                <ul className="space-y-2">
                  {selectedCompetitor.strengths.map((s, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-700 bg-green-50/50 p-2 rounded border border-green-100">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 flex-shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="flex items-center gap-2 text-sm font-bold text-red-700 mb-3">
                  <TrendingDown size={16} /> Vulnerabilities
                </h4>
                <ul className="space-y-2">
                  {selectedCompetitor.weaknesses.map((w, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-700 bg-red-50/50 p-2 rounded border border-red-100">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
                      {w}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Verticals & Events */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase mb-3">Dominant Verticals</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedCompetitor.verticals.map((v, i) => (
                    <span key={i} className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full border border-slate-200">
                      {v}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase mb-3">Flagship Events</h4>
                <ul className="space-y-2">
                  {selectedCompetitor.flagshipEvents.map((e, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-indigo-700 font-medium">
                      <Target size={14} className="text-indigo-400" />
                      {e}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
