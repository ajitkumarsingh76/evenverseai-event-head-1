import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Card } from '../components/ui/Card';
import { Calendar, CheckSquare, ChevronLeft, ChevronRight } from 'lucide-react';

export const Execution = () => {
  const { data } = useData();
  const { executionPlan } = data.sections;
  const [page, setPage] = useState(0);
  const itemsPerPage = 10;
  
  const totalPages = Math.ceil(executionPlan.length / itemsPerPage);
  const currentWeeks = executionPlan.slice(page * itemsPerPage, (page + 1) * itemsPerPage);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">104-Week Execution Plan</h1>
          <p className="text-slate-500 mt-2">Detailed weekly tactical roadmap for the first 2 years.</p>
        </div>
        <div className="flex items-center gap-2 bg-white p-2 rounded-lg border border-slate-200 shadow-sm">
          <button 
            onClick={() => setPage(p => Math.max(0, p - 1))}
            disabled={page === 0}
            className="p-2 hover:bg-slate-100 rounded disabled:opacity-50"
          >
            <ChevronLeft size={20} />
          </button>
          <span className="text-sm font-medium text-slate-600 min-w-[100px] text-center">
            Weeks {page * itemsPerPage + 1} - {Math.min((page + 1) * itemsPerPage, executionPlan.length)}
          </span>
          <button 
            onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
            disabled={page === totalPages - 1}
            className="p-2 hover:bg-slate-100 rounded disabled:opacity-50"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {currentWeeks.map((week, index) => (
          <Card key={index} className="flex flex-col md:flex-row md:items-center gap-6 py-4 hover:shadow-md transition-shadow border-l-4 border-l-indigo-500">
            <div className="flex-shrink-0 w-24 text-center border-r border-slate-100 pr-6">
              <span className="block text-xs text-slate-400 uppercase">Week</span>
              <span className="block text-3xl font-bold text-indigo-600">{week.week}</span>
            </div>
            
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-1 rounded bg-indigo-50 text-indigo-700 text-xs font-bold uppercase border border-indigo-100">
                  {week.focus}
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {week.tasks.map((task, tIdx) => (
                  <div key={tIdx} className="flex items-start gap-2 text-sm text-slate-700 bg-slate-50 p-2 rounded border border-slate-100">
                    <CheckSquare size={14} className="text-indigo-400 mt-0.5 flex-shrink-0" />
                    <span className="leading-tight">{task}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
