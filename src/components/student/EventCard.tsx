import React from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Award,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Clock3,
} from 'lucide-react';
import { ActivityEvent } from '../../types';
import { isRegistrationDeadlinePassed } from '../../services/eventService';

interface EventCardProps {
  event: ActivityEvent;
  onViewDetails: (event: ActivityEvent) => void;
  isRegistered?: boolean;
  registeredPassNo?: string;
  dynamicRegisteredCount?: number;
}

export const EventCard: React.FC<EventCardProps> = ({
  event,
  onViewDetails,
  isRegistered = false,
  registeredPassNo,
  dynamicRegisteredCount,
}) => {
  const isNss = event.organization === 'NSS';
  const totalCapacity = event.maxParticipants || event.maxCapacity || 100;
  const registeredCount = dynamicRegisteredCount !== undefined ? dynamicRegisteredCount : (event.registeredCount || 0);
  const availableSeats = Math.max(0, totalCapacity - registeredCount);
  const percentFilled = Math.min(100, Math.round((registeredCount / totalCapacity) * 100));
  const isFull = availableSeats === 0;

  // Determine registration status flag using robust deadline parser
  const isDeadlinePassed = isRegistrationDeadlinePassed(event.registrationDeadline);

  return (
    <div
      id={`event-card-${event.id}`}
      className="bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between overflow-hidden group"
    >
      {/* Banner & Badges */}
      <div className="relative h-44 w-full bg-slate-900 overflow-hidden">
        <img
          src={event.bannerImage}
          alt={event.title}
          className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-300"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5 z-10">
          <span
            className={`px-2.5 py-1 rounded-md text-[11px] font-black uppercase tracking-wider text-white shadow-xs ${
              isNss ? 'bg-[#2E7D32]' : 'bg-[#1E3A5F]'
            }`}
          >
            {event.organization}
          </span>
          <span className="px-2 py-1 rounded-md text-[11px] font-bold bg-white/95 text-slate-900 shadow-xs backdrop-blur-xs">
            +{event.volunteerHours}h Hours
          </span>
        </div>

        {/* Status Badge Top Right */}
        <div className="absolute top-3 right-3 z-10">
          {isRegistered ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold bg-emerald-500 text-white shadow-xs">
              <CheckCircle2 className="w-3 h-3" />
              <span>Registered</span>
            </span>
          ) : isFull ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold bg-amber-500 text-white shadow-xs">
              <span>Full</span>
            </span>
          ) : isDeadlinePassed ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold bg-slate-600 text-white shadow-xs">
              <span>Closed</span>
            </span>
          ) : (
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold shadow-xs ${
                event.status === 'Ongoing'
                  ? 'bg-emerald-600 text-white animate-pulse'
                  : event.status === 'Completed'
                  ? 'bg-slate-700 text-white'
                  : event.status === 'Cancelled'
                  ? 'bg-rose-600 text-white'
                  : 'bg-blue-600 text-white'
              }`}
            >
              {event.status}
            </span>
          )}
        </div>

        {/* Category at Bottom of Image */}
        <div className="absolute bottom-2.5 left-3 right-3 text-white">
          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
            {event.category}
          </span>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
        
        <div className="space-y-2">
          <h3 className="font-display font-bold text-base text-slate-900 line-clamp-1 group-hover:text-[#1E3A5F] transition-colors">
            {event.title}
          </h3>
          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
            {event.description}
          </p>
        </div>

        {/* Key Event Metadata */}
        <div className="space-y-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
          
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <Calendar className="w-3.5 h-3.5 text-[#1E3A5F] shrink-0" />
              <span className="font-medium text-slate-800 truncate">{event.startDate}</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-500 shrink-0">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>{event.startTime}</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#1E3A5F] shrink-0" />
            <span className="text-slate-600 truncate">{event.venue}</span>
          </div>

          {/* Registration Deadline */}
          <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
            <div className="flex items-center gap-1">
              <Clock3 className="w-3 h-3 text-amber-600" />
              <span>Deadline:</span>
              <span className="font-semibold text-slate-700">{event.registrationDeadline}</span>
            </div>
          </div>
        </div>

        {/* Capacity / Available Seats Progress Bar */}
        <div className="space-y-1.5 pt-1">
          <div className="flex items-center justify-between text-[11px] font-semibold">
            <div className="flex items-center gap-1 text-slate-600">
              <Users className="w-3.5 h-3.5 text-slate-400" />
              <span>
                {registeredCount} / {totalCapacity} Registered
              </span>
            </div>
            <span
              className={
                isFull
                  ? 'text-rose-600 font-bold'
                  : availableSeats <= 10
                  ? 'text-amber-600 font-bold'
                  : 'text-emerald-700 font-bold'
              }
            >
              {isFull ? 'FULL' : `${availableSeats} seats left`}
            </span>
          </div>

          <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
            <div
              className={`h-full transition-all rounded-full ${
                isFull
                  ? 'bg-rose-500'
                  : percentFilled >= 80
                  ? 'bg-amber-500'
                  : isNss
                  ? 'bg-[#2E7D32]'
                  : 'bg-[#1E3A5F]'
              }`}
              style={{ width: `${percentFilled}%` }}
            />
          </div>
        </div>

        {/* Registered pass notification if already enrolled */}
        {isRegistered && registeredPassNo && (
          <div className="p-2 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between text-[11px] text-emerald-900 font-semibold">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Pass #{registeredPassNo}</span>
            </div>
            <span className="text-[10px] bg-emerald-200 text-emerald-900 px-1.5 py-0.5 rounded font-bold">
              Enrolled
            </span>
          </div>
        )}

        {/* Action Button */}
        <div className="pt-2">
          <button
            id={`btn-view-details-${event.id}`}
            onClick={() => onViewDetails(event)}
            className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
              isRegistered
                ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200'
                : 'bg-[#1E3A5F] hover:bg-[#152a45] text-white shadow-xs'
            }`}
          >
            <span>{isRegistered ? 'View Registration Details' : 'View Details'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
};
