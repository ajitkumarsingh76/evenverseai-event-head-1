import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Card } from '../components/ui/Card';
import { Search, Filter, Users, Calendar, Tag, MapPin, Building2, Info, ChevronLeft, ChevronRight, Briefcase, Globe, Shield, Truck, LayoutGrid, List } from 'lucide-react';
import { cn } from '../lib/utils';

export const EventPortfolio = () => {
  const { data } = useData();
  
  if (!data.sections.marketAnalysis) return <div>Loading Portfolio...</div>;
  
  const { eventCatalog } = data.sections.marketAnalysis;
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  
  // Filters
  const [filterVertical, setFilterVertical] = useState('All');
  const [filterLocation, setFilterLocation] = useState('All');
  const [filterType, setFilterType] = useState('All');
  const [filterOrganizerType, setFilterOrganizerType] = useState('All');

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = viewMode === 'grid' ? 9 : 20; // Show more items in table view

  // Derived Lists for Dropdowns
  const verticals = ['All', ...new Set(eventCatalog.map(e => e.vertical))].sort();
  const locations = ['All', ...new Set(eventCatalog.map(e => e.location))].sort();
  const types = ['All', ...new Set(eventCatalog.map(e => e.type))].sort();
  const organizerTypes = ['All', ...new Set(eventCatalog.map(e => e.organizerType || 'Other'))].sort();

  const filteredEvents = eventCatalog.filter(e => {
    const matchesSearch = e.name.toLowerCase().includes(search.toLowerCase()) || 
                          e.owner.toLowerCase().includes(search.toLowerCase()) ||
                          (e.vendors && e.vendors.toLowerCase().includes(search.toLowerCase())) ||
                          (e.ecosystem && e.ecosystem.toLowerCase().includes(search.toLowerCase()));
    const matchesVertical = filterVertical === 'All' || e.vertical === filterVertical;
    const matchesLocation = filterLocation === 'All' || e.location.includes(filterLocation);
    const matchesType = filterType === 'All' || e.type === filterType;
    const matchesOrgType = filterOrganizerType === 'All' || (e.organizerType || 'Other') === filterOrganizerType;
    
    return matchesSearch && matchesVertical && matchesLocation && matchesType && matchesOrgType;
  });

  // Pagination Logic
  const totalPages = Math.ceil(filteredEvents.length / itemsPerPage);
  const paginatedEvents = filteredEvents.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Reset pagination when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [search, filterVertical, filterLocation, filterType, filterOrganizerType, viewMode]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Global Event Catalog</h1>
          <p className="text-slate-500 mt-2">Intelligence database of <span className="font-bold text-indigo-600">{filteredEvents.length}</span> major events with vendor & ecosystem mapping.</p>
        </div>
        
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search events, vendors, ecosystem..." 
              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex bg-white rounded-lg border border-slate-200 p-1 shadow-sm">
            <button
              onClick={() => setViewMode('grid')}
              className={cn(
                "p-2 rounded transition-colors",
                viewMode === 'grid' ? "bg-indigo-50 text-indigo-600" : "text-slate-400 hover:text-slate-600"
              )}
              title="Grid View"
            >
              <LayoutGrid size={20} />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={cn(
                "p-2 rounded transition-colors",
                viewMode === 'table' ? "bg-indigo-50 text-indigo-600" : "text-slate-400 hover:text-slate-600"
              )}
              title="Table View"
            >
              <List size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar Filters */}
        <div className="w-full lg:w-64 space-y-6 flex-shrink-0">
          <Card className="p-4 sticky top-6 max-h-[calc(100vh-2rem)] overflow-y-auto">
            <div className="flex items-center gap-2 mb-4 font-bold text-slate-800">
              <Filter size={18} /> Filters
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase mb-1 block">Segment / Vertical</label>
                <select 
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  value={filterVertical}
                  onChange={(e) => setFilterVertical(e.target.value)}
                >
                  {verticals.map(v => <option key={v} value={v}>{v}</option>)}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase mb-1 block">Location</label>
                <select 
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  value={filterLocation}
                  onChange={(e) => setFilterLocation(e.target.value)}
                >
                  {locations.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase mb-1 block">Event Type</label>
                <select 
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                >
                  {types.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase mb-1 block">Organizer Type</label>
                <select 
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  value={filterOrganizerType}
                  onChange={(e) => setFilterOrganizerType(e.target.value)}
                >
                  {organizerTypes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              <button 
                onClick={() => {
                  setFilterVertical('All');
                  setFilterLocation('All');
                  setFilterType('All');
                  setFilterOrganizerType('All');
                  setSearch('');
                }}
                className="w-full py-2 text-sm text-slate-500 hover:text-indigo-600 border border-dashed border-slate-300 rounded hover:border-indigo-300 transition-colors"
              >
                Reset Filters
              </button>
            </div>
          </Card>
        </div>

        {/* Results Area */}
        <div className="flex-1 overflow-hidden">
          {viewMode === 'grid' ? (
            // GRID VIEW
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {paginatedEvents.map((event, idx) => (
                <Card key={idx} className="hover:shadow-xl transition-all group flex flex-col h-full border-t-4 border-t-transparent hover:border-t-indigo-500">
                  {/* Header Tags */}
                  <div className="flex justify-between items-start mb-3">
                    <span className={cn(
                      "px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wide truncate max-w-[70%]",
                      event.vertical === "Technology" ? "bg-blue-50 text-blue-600" :
                      event.vertical === "Healthcare" ? "bg-green-50 text-green-600" :
                      event.vertical === "Finance" ? "bg-emerald-50 text-emerald-600" :
                      "bg-slate-100 text-slate-600"
                    )}>
                      {event.vertical}
                    </span>
                    {event.month && (
                      <span className="text-xs text-slate-500 font-medium bg-white px-2 py-1 rounded border border-slate-200 flex items-center gap-1 flex-shrink-0">
                        <Calendar size={10} /> {event.month}
                      </span>
                    )}
                  </div>
                  
                  {/* Title & Type */}
                  <h3 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-indigo-600 transition-colors leading-tight line-clamp-2 min-h-[3rem]">{event.name}</h3>
                  <p className="text-sm text-slate-500 mb-4 font-medium flex items-center gap-2">
                    <Tag size={12} /> {event.type}
                  </p>
                  
                  {/* Rich Metadata Section */}
                  <div className="space-y-3 mb-4 flex-grow">
                    {event.vendors && (
                      <div className="bg-slate-50 p-2 rounded border border-slate-100">
                        <p className="text-[10px] font-bold text-slate-400 uppercase mb-1 flex items-center gap-1">
                          <Truck size={10} /> Vendors & Logistics
                        </p>
                        <p className="text-xs text-slate-600 line-clamp-2 leading-snug" title={event.vendors}>
                          {event.vendors}
                        </p>
                      </div>
                    )}
                    
                    {event.ecosystem && (
                      <div className="bg-indigo-50/50 p-2 rounded border border-indigo-100">
                        <p className="text-[10px] font-bold text-indigo-400 uppercase mb-1 flex items-center gap-1">
                          <Globe size={10} /> Ecosystem
                        </p>
                        <p className="text-xs text-indigo-900 line-clamp-2 leading-snug" title={event.ecosystem}>
                          {event.ecosystem}
                        </p>
                      </div>
                    )}
                  </div>
                  
                  {/* Footer Info */}
                  <div className="space-y-2 text-sm border-t border-slate-100 pt-4 mt-auto">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-slate-700 font-medium">
                        <Building2 size={14} className="text-slate-400" />
                        <span className="truncate max-w-[120px]" title={event.owner}>{event.owner}</span>
                      </div>
                      {event.organizerType && (
                        <span className="text-[10px] px-1.5 py-0.5 bg-slate-50 text-slate-400 rounded border border-slate-100 truncate max-w-[80px]">
                          {event.organizerType}
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-2 text-slate-600">
                      <MapPin size={14} className="text-slate-400" />
                      <span className="truncate">{event.location}</span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            // TABLE VIEW
            <Card className="overflow-hidden p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
                    <tr>
                      <th className="px-4 py-3 whitespace-nowrap">Event Name</th>
                      <th className="px-4 py-3 whitespace-nowrap">Location</th>
                      <th className="px-4 py-3 whitespace-nowrap">Month</th>
                      <th className="px-4 py-3 whitespace-nowrap">Organizer Type</th>
                      <th className="px-4 py-3 whitespace-nowrap">Event Type</th>
                      <th className="px-4 py-3 min-w-[200px]">Vendors / Logistics</th>
                      <th className="px-4 py-3 min-w-[200px]">Ecosystem Players</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {paginatedEvents.map((event, idx) => (
                      <tr key={idx} className="hover:bg-slate-50 transition-colors">
                        <td className="px-4 py-3 font-medium text-slate-900">
                          {event.name}
                          <div className="text-xs text-slate-400 font-normal mt-0.5">{event.vertical}</div>
                        </td>
                        <td className="px-4 py-3 text-slate-600">{event.location}</td>
                        <td className="px-4 py-3 text-slate-600">{event.month}</td>
                        <td className="px-4 py-3">
                          <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-full whitespace-nowrap">
                            {event.organizerType}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-slate-600">{event.type}</td>
                        <td className="px-4 py-3 text-xs text-slate-500 leading-snug">{event.vendors}</td>
                        <td className="px-4 py-3 text-xs text-indigo-600 leading-snug">{event.ecosystem}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}
            
          {filteredEvents.length === 0 && (
            <div className="col-span-full py-12 text-center text-slate-500 bg-slate-50 rounded-lg border border-dashed border-slate-300">
              <Info className="mx-auto mb-2 text-slate-400" size={32} />
              <p>No events match your filters.</p>
              <button 
                onClick={() => {
                  setFilterVertical('All');
                  setFilterLocation('All');
                  setFilterType('All');
                  setFilterOrganizerType('All');
                  setSearch('');
                }}
                className="text-indigo-600 font-medium mt-2 hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={20} />
              </button>
              <span className="text-sm font-medium text-slate-600">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
