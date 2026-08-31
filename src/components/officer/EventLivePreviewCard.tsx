import React from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Award,
  ShieldCheck,
  Sparkles,
  Eye,
} from 'lucide-react';
import { OrganizationType, EventType, EventEligibility } from '../../types';

interface EventLivePreviewCardProps {
  organization: OrganizationType;
  title: string;
  startDate: string;
  startTime: string;
  endDate?: string;
  endTime?: string;
  venue: string;
  maxParticipants: number;
  volunteerHours: number;
  certificateEnabled: boolean;
  eligibility?: EventEligibility | string;
  eventType?: EventType | string;
  category?: string;
  bannerImage?: string;
  status?: string;
}

// Format date into '2 September 2026' style
export function formatDisplayDate(dateStr?: string): string {
  if (!dateStr) return '2 September 2026';
  try {
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      const year = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10) - 1;
      const day = parseInt(parts[2], 10);
      const d = new Date(year, month, day);
      if (!isNaN(d.getTime())) {
        const monthNames = [
          'January', 'February', 'March', 'April', 'May', 'June',
          'July', 'August', 'September', 'October', 'November', 'December',
        ];
        return `${day} ${monthNames[month]} ${year}`;
      }
    }
    const d = new Date(dateStr);
    if (!isNaN(d.getTime())) {
      return d.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
    }
  } catch {
    // fallback
  }
  return dateStr;
}

// Format 24h time into '8:00 AM'
export function formatDisplayTime(timeStr?: string): string {
  if (!timeStr) return '';
  try {
    const [hStr, mStr] = timeStr.split(':');
    const hour = parseInt(hStr, 10);
    const minute = mStr || '00';
    if (isNaN(hour)) return timeStr;
    const period = hour >= 12 ? 'PM' : 'AM';
    const h12 = hour % 12 || 12;
    return `${h12}:${minute} ${period}`;
  } catch {
    return timeStr;
  }
}

export function formatTimeRange(start?: string, end?: string): string {
  const s = formatDisplayTime(start) || '8:00 AM';
  const e = formatDisplayTime(end) || '4:00 PM';
  return `${s} – ${e}`;
}

export const EventLivePreviewCard: React.FC<EventLivePreviewCardProps> = ({
  organization,
  title,
  startDate,
  startTime,
  endDate,
  endTime,
  venue,
  maxParticipants,
  volunteerHours,
  certificateEnabled,
  eligibility = 'ALL_STUDENTS',
  eventType = 'CAMP',
  category,
  bannerImage,
  status = 'DRAFT',
}) => {
  const isNcc = organization === 'NCC';
  const displayTitle = title.trim() || 'Annual Training Camp';
  const displayDate = formatDisplayDate(startDate);
  const displayTime = formatTimeRange(startTime, endTime);
  const displayVenue = venue.trim() || 'University Ground';
  const displayCapacity = maxParticipants > 0 ? maxParticipants : 100;
  const displayHours = volunteerHours > 0 ? volunteerHours : 8;

  const eligibilityLabel =
    eligibility === 'NCC_ONLY'
      ? 'NCC Only'
      : eligibility === 'NSS_ONLY'
      ? 'NSS Only'
      : 'All Students';

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden transition-all">
      {/* Live Preview Bar Header */}
      <div className="bg-slate-900 px-4 py-2.5 flex items-center justify-between text-white text-xs">
        <div className="flex items-center gap-2">
          <Eye className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-bold tracking-wide uppercase text-[11px] text-slate-200">
            Live Preview
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] font-mono text-emerald-300">Live Updating</span>
        </div>
      </div>

      {/* Banner Graphic if available */}
      {bannerImage && (
        <div className="relative h-36 w-full bg-slate-900 overflow-hidden">
          <img
            src={bannerImage}
            alt={displayTitle}
            className="w-full h-full object-cover opacity-85"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
          {category && (
            <span className="absolute bottom-2 left-4 text-[10px] font-bold text-amber-300 uppercase tracking-wider">
              {category}
            </span>
          )}
        </div>
      )}

      {/* Event Card Content Body (Matches Prompt Example) */}
      <div className="p-6 space-y-4">
        {/* Badge: 🎖 NCC or 🎖 NSS */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-black tracking-wide text-white shadow-xs ${
                isNcc ? 'bg-[#1E3A5F]' : 'bg-[#2E7D32]'
              }`}
            >
              <span>🎖</span>
              <span>{organization}</span>
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700">
              {eligibilityLabel}
            </span>
          </div>

          <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
            {status}
          </span>
        </div>

        {/* Title */}
        <div>
          <h3 className="font-display font-black text-xl text-slate-900 leading-tight">
            {displayTitle}
          </h3>
        </div>

        {/* Date & Time */}
        <div className="space-y-1.5 pt-1 text-xs text-slate-700">
          <div className="flex items-center gap-2 font-bold text-slate-900">
            <Calendar className="w-4 h-4 text-slate-500 shrink-0" />
            <span>{displayDate}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600 font-medium">
            <Clock className="w-4 h-4 text-slate-400 shrink-0" />
            <span>{displayTime}</span>
          </div>
        </div>

        {/* Venue */}
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 pt-1">
          <span className="text-base shrink-0">📍</span>
          <span className="truncate">{displayVenue}</span>
        </div>

        {/* Capacity / Participants */}
        <div className="flex items-center gap-2 text-xs font-bold text-slate-800 pt-1">
          <Users className="w-4 h-4 text-slate-500 shrink-0" />
          <span>{displayCapacity} Participants</span>
        </div>

        {/* Key Metrics Grid: Volunteer Hours & Certificate */}
        <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-xs">
          <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/80">
            <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              Volunteer Hours:
            </div>
            <div className="font-display font-black text-sm text-slate-900 mt-0.5 flex items-center gap-1">
              <Award className="w-4 h-4 text-amber-600" />
              <span>{displayHours} hours</span>
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/80">
            <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              Certificate:
            </div>
            <div
              className={`font-display font-black text-sm mt-0.5 flex items-center gap-1 ${
                certificateEnabled ? 'text-emerald-700' : 'text-slate-500'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{certificateEnabled ? 'Available' : 'Not Available'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
