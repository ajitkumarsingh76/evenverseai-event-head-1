import React from 'react';
import { useData } from '../context/DataContext';
import { Card } from '../components/ui/Card';
import { Award, BarChart2, Star } from 'lucide-react';

export const PerformanceReview = () => {
  const { data } = useData();
  const { performanceReview } = data.sections;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Performance Review System</h1>
        <p className="text-slate-500 mt-2">Framework for evaluating event success and team performance.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card title="Evaluation Criteria & Weighting">
            <div className="space-y-6">
              {performanceReview.metrics.map((metric, idx) => (
                <div key={idx}>
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-bold text-slate-900">{metric.category}</h3>
                    <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-bold">
                      Weight: {metric.weight}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2 mb-3">
                    <div 
                      className="bg-indigo-500 h-2 rounded-full" 
                      style={{ width: `${metric.weight}%` }}
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {metric.kpis.map((kpi, k) => (
                      <span key={k} className="text-xs px-2 py-1 bg-slate-50 border border-slate-200 rounded text-slate-600">
                        {kpi}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div>
          <Card title="Rating Scale" className="h-full">
            <div className="space-y-4">
              {performanceReview.ratingScale.map((scale, idx) => (
                <div key={idx} className="p-3 border border-slate-100 rounded-lg bg-slate-50/50">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm">
                      {scale.score}
                    </div>
                    <span className="font-bold text-slate-900">{scale.label}</span>
                  </div>
                  <p className="text-xs text-slate-500 ml-10">{scale.description}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
