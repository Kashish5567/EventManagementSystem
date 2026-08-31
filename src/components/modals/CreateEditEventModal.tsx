import React, { useState } from 'react';
import { X, Calendar, Clock, MapPin, Users, Award, ShieldCheck, Sparkles } from 'lucide-react';
import { ActivityEvent, OrganizationType, EventStatus } from '../../types';
import { useApp } from '../../context/AppContext';

interface CreateEditEventModalProps {
  isOpen: boolean;
  onClose: () => void;
  eventToEdit?: ActivityEvent | null;
}

export const CreateEditEventModal: React.FC<CreateEditEventModalProps> = ({
  isOpen,
  onClose,
  eventToEdit,
}) => {
  const { createEvent, updateEvent, currentUser, currentRole } = useApp();

  const isEditing = !!eventToEdit;

  const defaultOrg: OrganizationType =
    currentRole === 'NCC_COORDINATOR'
      ? 'NCC'
      : currentRole === 'NSS_COORDINATOR'
      ? 'NSS'
      : 'NSS';

  const [title, setTitle] = useState(eventToEdit?.title || '');
  const [organization, setOrganization] = useState<OrganizationType>(
    eventToEdit?.organization || defaultOrg
  );
  const [category, setCategory] = useState(
    eventToEdit?.category || 'Community Service & Welfare'
  );
  const [description, setDescription] = useState(eventToEdit?.description || '');
  const [venue, setVenue] = useState(eventToEdit?.venue || 'College Main Campus');
  const [startDate, setStartDate] = useState(eventToEdit?.startDate || '2026-09-18');
  const [endDate, setEndDate] = useState(eventToEdit?.endDate || '2026-09-18');
  const [startTime, setStartTime] = useState(eventToEdit?.startTime || '09:00 AM');
  const [endTime, setEndTime] = useState(eventToEdit?.endTime || '01:00 PM');
  const [registrationDeadline, setRegistrationDeadline] = useState(
    eventToEdit?.registrationDeadline || '2026-09-16'
  );
  const [maxCapacity, setMaxCapacity] = useState(eventToEdit?.maxCapacity || 80);
  const [volunteerHours, setVolunteerHours] = useState(eventToEdit?.volunteerHours || 4);
  const [eligibility, setEligibility] = useState(
    eventToEdit?.eligibility || 'Open to All Enrolled Students'
  );
  const [bannerImage, setBannerImage] = useState(
    eventToEdit?.bannerImage ||
      'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80'
  );
  const [certificateEnabled, setCertificateEnabled] = useState(
    eventToEdit?.certificateEnabled ?? true
  );
  const [status, setStatus] = useState<EventStatus>(eventToEdit?.status || 'Upcoming');
  const [highlightsText, setHighlightsText] = useState(
    eventToEdit?.highlights.join('\n') ||
      'Hands-on fieldwork and team activities\nOfficial attendance certificate provided\nRefreshments and volunteering kit included'
  );

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const highlightsArray = highlightsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    if (isEditing && eventToEdit) {
      updateEvent(eventToEdit.id, {
        title,
        organization,
        category,
        description,
        venue,
        startDate,
        endDate,
        startTime,
        endTime,
        registrationDeadline,
        maxCapacity: Number(maxCapacity),
        volunteerHours: Number(volunteerHours),
        eligibility,
        bannerImage,
        certificateEnabled,
        status,
        highlights: highlightsArray,
      });
    } else {
      createEvent({
        title,
        organization,
        category,
        description,
        venue,
        startDate,
        endDate,
        startTime,
        endTime,
        registrationDeadline,
        maxCapacity: Number(maxCapacity),
        volunteerHours: Number(volunteerHours),
        eligibility,
        bannerImage,
        certificateEnabled,
        status,
        highlights: highlightsArray,
        coordinator: {
          id: currentUser.id,
          name: currentUser.name,
          designation:
            currentRole === 'NCC_COORDINATOR'
              ? 'Associate NCC Officer (ANO)'
              : currentRole === 'NSS_COORDINATOR'
              ? 'NSS Program Officer'
              : 'Institutional Activity Director',
          unit: currentUser.unit || `${organization} Wing`,
          email: currentUser.email,
        },
      });
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden relative my-6">
        
        {/* Header */}
        <div className="bg-[#1E3A5F] p-6 text-white flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-blue-200 uppercase tracking-widest block">
              {currentRole === 'ADMIN' ? 'Admin Event Management' : 'Officer Event Workspace'}
            </span>
            <h3 className="font-display text-xl font-extrabold">
              {isEditing ? 'Edit Activity Details' : 'Create New NCC / NSS Activity'}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4 text-xs">
          
          {/* Title */}
          <div>
            <label className="block font-bold text-slate-700 mb-1">Activity Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Annual Blood Donation Camp & Awareness Drive"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:bg-white focus:ring-2 focus:ring-[#1E3A5F] text-sm"
            />
          </div>

          {/* Org & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Organization Wing *</label>
              <select
                value={organization}
                onChange={(e) => setOrganization(e.target.value as OrganizationType)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 font-semibold"
              >
                <option value="NSS">NSS (National Service Scheme)</option>
                <option value="NCC">NCC (National Cadet Corps)</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Event Category *</label>
              <input
                type="text"
                required
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="e.g. Health, Environment, Drill, Rescue"
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block font-bold text-slate-700 mb-1">Activity Description *</label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detailed brief describing the purpose, objectives, and schedule..."
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 leading-relaxed"
            ></textarea>
          </div>

          {/* Venue & Capacity */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block font-bold text-slate-700 mb-1">Venue / Location *</label>
              <input
                type="text"
                required
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                placeholder="Auditorium, Parade Grounds, etc."
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Max Capacity (Seats) *</label>
              <input
                type="number"
                required
                min={5}
                max={500}
                value={maxCapacity}
                onChange={(e) => setMaxCapacity(Number(e.target.value))}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900"
              />
            </div>
          </div>

          {/* Dates & Times */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Event Date</label>
              <input
                type="date"
                required
                value={startDate}
                onChange={(e) => {
                  setStartDate(e.target.value);
                  setEndDate(e.target.value);
                }}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-900"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Start Time</label>
              <input
                type="text"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                placeholder="09:00 AM"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-900"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Reg Deadline</label>
              <input
                type="date"
                value={registrationDeadline}
                onChange={(e) => setRegistrationDeadline(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-900"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Volunteer Hours</label>
              <input
                type="number"
                min={1}
                max={40}
                value={volunteerHours}
                onChange={(e) => setVolunteerHours(Number(e.target.value))}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 font-bold"
              />
            </div>
          </div>

          {/* Highlights */}
          <div>
            <label className="block font-bold text-slate-700 mb-1">
              Key Highlights (1 per line)
            </label>
            <textarea
              rows={2}
              value={highlightsText}
              onChange={(e) => setHighlightsText(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 font-mono text-xs"
            ></textarea>
          </div>

          {/* Banner URL & Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Banner Image URL</label>
              <input
                type="text"
                value={bannerImage}
                onChange={(e) => setBannerImage(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 truncate"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Publishing Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as EventStatus)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 font-bold"
              >
                <option value="Upcoming">Upcoming (Active for Registration)</option>
                <option value="Ongoing">Ongoing (Session Active)</option>
                <option value="Completed">Completed</option>
                <option value="Draft">Draft (Hidden)</option>
              </select>
            </div>
          </div>

          {/* Checkbox */}
          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="certEnabled"
              checked={certificateEnabled}
              onChange={(e) => setCertificateEnabled(e.target.checked)}
              className="w-4 h-4 text-[#1E3A5F] rounded border-slate-300 cursor-pointer"
            />
            <label htmlFor="certEnabled" className="font-semibold text-slate-700 cursor-pointer">
              Automatically generate verifiable e-Certificates upon verified QR attendance
            </label>
          </div>

          {/* Actions */}
          <div className="pt-4 flex gap-3 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex-1 py-3 text-xs font-bold text-white bg-[#1E3A5F] hover:bg-[#152a45] rounded-xl shadow-xs transition-colors cursor-pointer"
            >
              {isEditing ? 'Save Changes' : 'Publish Activity'}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
