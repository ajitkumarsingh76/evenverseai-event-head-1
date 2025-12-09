import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Card } from '../components/ui/Card';
import { Database, Search, Users, MapPin, Tag } from 'lucide-react';

export const EventUniverse = () => {
  const { data } = useData();
  const { eventUniverse, eventTypes } = data.sections;
  const [search, setSearch] = useState('');

  const filteredEvents = eventUniverse.filter(e => 
    e.name.toLowerCase().includes(search.toLowerCase()) || 
    e.vertical.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Global Event Universe</h1>
          <p className="text-slate-500 mt-2">Database of major CXO, Corporate, and Industry summits.</p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search events, verticals..." 
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Event Types Legend */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {eventTypes.map((type, i) => (
          <div key={i} className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm hover:border-indigo-300 transition-colors">
            <h4 className="font-bold text-xs text-indigo-600 uppercase mb-1">{type.type}</h4>
            <p className="text-xs text-slate-500">{type.purpose}</p>
          </div>
        ))}
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvents.map((event, i) => (
          <Card key={i} className="hover:shadow-lg transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-slate-100 rounded-lg group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                <Database size={20} />
              </div>
              <span className="px-2 py-1 bg-slate-900 text-white text-xs font-bold rounded">
                {event.type}
              </span>
            </div>
            
            <h3 className="text-xl font-bold text-slate-900 mb-2">{event.name}</h3>
            
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Tag size={16} className="text-slate-400" />
                <span>{event.vertical}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <MapPin size={16} className="text-slate-400" />
                <span>Organizer: {event.organizer}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Users size={16} className="text-slate-400" />
                <span>{event.attendees} Attendees</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
