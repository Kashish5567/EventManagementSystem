import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  ArrowRight, 
  Check, 
  Filter, 
  Sparkles,
  ExternalLink,
  Award
} from 'lucide-react';
import { ActivityEvent, OrganizationType } from '../types';

interface UpcomingEventsProps {
  events: ActivityEvent[];
  selectedCategory: 'ALL' | OrganizationType;
  onSelectCategory: (cat: 'ALL' | OrganizationType) => void;
  onOpenEventDetails: (event: ActivityEvent) => void;
  onRegisterEvent: (event: ActivityEvent) => void;
}

export const UpcomingEvents: React.FC<UpcomingEventsProps> = ({
  events,
  selectedCategory,
  onSelectCategory,
  onOpenEventDetails,
  onRegisterEvent,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEvents = events.filter((ev) => {
    const matchesCategory = selectedCategory === 'ALL' || ev.organization === selectedCategory;
    const matchesSearch = ev.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ev.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ev.venue.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="events" className="py-16 md:py-24 bg-white border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-[#1E3A5F] text-xs font-semibold uppercase tracking-wider">
              <span>Event Catalog & Registration</span>
            </div>
            
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight">
              Upcoming Activities
            </h2>
            
            <p className="text-base sm:text-lg text-[#6B7280]">
              Find opportunities to participate, contribute and make an impact.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-xl self-start md:self-auto border border-slate-200">
            {(['ALL', 'NSS', 'NCC'] as const).map((tab) => (
              <button
                key={tab}
                id={`filter-tab-${tab.toLowerCase()}`}
                onClick={() => onSelectCategory(tab)}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-150 cursor-pointer ${
                  selectedCategory === tab
                    ? 'bg-white text-[#111827] shadow-xs'
                    : 'text-[#6B7280] hover:text-[#111827] hover:bg-slate-200/60'
                }`}
              >
                {tab === 'ALL' ? 'All Activities' : `${tab} Only`}
              </button>
            ))}
          </div>
        </div>

        {/* Event Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredEvents.map((event) => {
            const isNss = event.organization === 'NSS';
            const percentFilled = Math.round((event.registeredCount / event.maxCapacity) * 100);

            return (
              <div
                key={event.id}
                id={`event-card-${event.id}`}
                className="group bg-white rounded-2xl border border-slate-200/90 hover:border-slate-300 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between overflow-hidden"
              >
                {/* Event Image Banner */}
                <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>

                  {/* Badges Overlay */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span
                      className={`px-2.5 py-1 rounded-md text-xs font-extrabold uppercase tracking-wide shadow-xs ${
                        isNss
                          ? 'bg-[#2E7D32] text-white'
                          : 'bg-[#1E3A5F] text-white'
                      }`}
                    >
                      {event.organization}
                    </span>
                    <span className="bg-white/90 backdrop-blur-xs text-slate-800 text-[11px] font-semibold px-2 py-0.5 rounded shadow-xs">
                      {event.hoursCredited} Credits / Hrs
                    </span>
                  </div>

                  {/* Status badge */}
                  <div className="absolute bottom-3 left-3 text-white text-xs font-semibold">
                    <span className="text-emerald-300">●</span> {event.status}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    {/* Category Label */}
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                      {event.category}
                    </span>

                    {/* Title */}
                    <h3 className="font-display text-xl font-bold text-[#111827] group-hover:text-[#1E3A5F] transition-colors line-clamp-1">
                      {event.title}
                    </h3>

                    {/* Metadata List */}
                    <div className="mt-4 space-y-2 text-xs sm:text-sm text-[#4B5563]">
                      <div className="flex items-center gap-2.5">
                        <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
                        <span className="font-medium text-slate-900">{event.date}</span>
                      </div>
                      
                      <div className="flex items-center gap-2.5">
                        <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                        <span>{event.time}</span>
                      </div>
                      
                      <div className="flex items-center gap-2.5">
                        <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                        <span className="line-clamp-1">{event.venue}</span>
                      </div>
                    </div>
                  </div>

                  {/* Capacity Progress Bar */}
                  <div className="pt-3 border-t border-slate-100">
                    <div className="flex items-center justify-between text-xs font-medium mb-1.5">
                      <span className="text-slate-500">Participation Capacity</span>
                      <span className="text-slate-900 font-bold">
                        {event.registeredCount}/{event.maxCapacity} ({percentFilled}%)
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          isNss ? 'bg-[#2E7D32]' : 'bg-[#1E3A5F]'
                        }`}
                        style={{ width: `${percentFilled}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-2 grid grid-cols-2 gap-2.5">
                    <button
                      id={`btn-view-details-${event.id}`}
                      onClick={() => onOpenEventDetails(event)}
                      className="px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#1E3A5F] bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl transition-colors cursor-pointer text-center"
                    >
                      View Details
                    </button>

                    <button
                      id={`btn-register-${event.id}`}
                      onClick={() => onRegisterEvent(event)}
                      className={`px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-white rounded-xl transition-all duration-150 shadow-xs cursor-pointer text-center ${
                        isNss
                          ? 'bg-[#2E7D32] hover:bg-[#236327]'
                          : 'bg-[#1E3A5F] hover:bg-[#152a45]'
                      }`}
                    >
                      Register Now
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* View All Events Footer Link */}
        <div className="mt-12 text-center">
          <button
            id="btn-view-all-events-bottom"
            onClick={() => onSelectCategory('ALL')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-sm font-semibold text-[#1E3A5F] transition-colors cursor-pointer"
          >
            <span>View All Events & Activity Archives</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
