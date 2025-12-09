import React from 'react';
import { useData } from '../context/DataContext';
import { Card } from '../components/ui/Card';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

export const Okrs = () => {
  const { data } = useData();
  const { okrs } = data.sections;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">OKR Framework</h1>
        <p className="text-slate-500 mt-2">Objectives and Key Results for the next 12 quarters.</p>
      </div>

      <div className="space-y-6">
        {okrs.map((okr, index) => (
          <Card key={okr.id} delay={index * 0.1}>
            <div className="flex items-start justify-between mb-6">
              <div>
                <span className="text-xs font-bold text-indigo-500 uppercase tracking-wider">Objective {index + 1}</span>
                <h3 className="text-xl font-bold text-slate-900 mt-1">{okr.objective}</h3>
              </div>
              <div className="px-3 py-1 bg-slate-100 rounded text-sm font-medium text-slate-600">
                Q1-Q4 2025
              </div>
            </div>

            <div className="space-y-6">
              {okr.keyResults.map((kr, kIndex) => (
                <div key={kIndex}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-slate-700">{kr.label}</span>
                    <span className="font-bold text-slate-900">
                      {kr.progress} / {kr.target}
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${(kr.progress / kr.target) * 100}%` }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className={cn(
                        "h-full rounded-full",
                        (kr.progress / kr.target) > 0.8 ? "bg-green-500" :
                        (kr.progress / kr.target) > 0.4 ? "bg-indigo-500" : "bg-amber-500"
                      )}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
