import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Card } from '../components/ui/Card';
import { FileText, ChevronRight, Download, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils'; // Fixed: Added missing import

export const Sops = () => {
  const { data } = useData();
  const { sops } = data.sections;
  const [activeCategory, setActiveCategory] = useState(sops[0].category);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">SOP Framework</h1>
        <p className="text-slate-500 mt-2">Standard Operating Procedures for end-to-end event lifecycle management.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar for SOP Categories */}
        <div className="w-full lg:w-72 space-y-1 h-fit lg:sticky lg:top-8">
          {sops.map((category) => (
            <button
              key={category.category}
              onClick={() => setActiveCategory(category.category)}
              className={cn(
                "w-full text-left px-4 py-3 rounded-lg font-medium transition-all flex items-center justify-between text-sm",
                activeCategory === category.category
                  ? "bg-indigo-600 text-white shadow-md"
                  : "bg-white text-slate-600 hover:bg-slate-50 border border-transparent hover:border-slate-200"
              )}
            >
              {category.category}
              {activeCategory === category.category && <ChevronRight size={16} />}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 min-h-[600px]">
          <Card title={`${activeCategory} Procedures`} subtitle="Detailed checklists, compliance requirements, and workflows">
            <div className="space-y-3">
              {sops.find(s => s.category === activeCategory)?.items.map((item, idx) => (
                <div key={idx} className="group flex items-start justify-between p-4 border border-slate-200 rounded-lg hover:border-indigo-300 hover:bg-indigo-50/30 transition-all cursor-pointer">
                  <div className="flex items-start gap-4">
                    <div className="mt-1 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-colors flex-shrink-0">
                      <FileText size={16} />
                    </div>
                    <div>
                      <h4 className="font-medium text-slate-900 group-hover:text-indigo-700 leading-snug">{item}</h4>
                      <div className="flex items-center gap-3 mt-2">
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          <CheckCircle2 size={12} className="text-green-500"/> Mandatory
                        </span>
                        <span className="text-xs text-slate-400">Ver 2.4</span>
                      </div>
                    </div>
                  </div>
                  <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-white rounded-full transition-colors">
                    <Download size={18} />
                  </button>
                </div>
              ))}
            </div>
            <div className="mt-8 p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <h4 className="text-sm font-bold text-slate-700 mb-2">Compliance Note</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Adherence to these SOPs is mandatory for all EventverseAI events globally. Deviations require written approval from the Head of Operations and Legal Compliance. Audit trails must be maintained in the central EMS.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
