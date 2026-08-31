import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Award,
  Shield,
  HeartHandshake,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  FileText,
  Save,
  Send,
  X,
  Lock,
  Eye,
  EyeOff,
  XCircle,
  Sparkles,
} from 'lucide-react';
import { EventType, EventEligibility, OrganizationType, EventStatus } from '../../types';
import { normalizeStatus } from '../../services/eventService';
import { EventLivePreviewCard } from './EventLivePreviewCard';

export const OfficerEditEventView: React.FC = () => {
  const {
    currentRole,
    currentUser,
    events,
    selectedEventId,
    updateEvent,
    cancelEvent,
    navigateToOfficerEventsList,
    navigateToOfficerEventDetail,
    addToast,
  } = useApp();

  const isNcc = currentRole === 'NCC_OFFICER';
  const orgCode: OrganizationType = isNcc ? 'NCC' : 'NSS';

  // Find target event
  const event = events.find((e) => e.id === selectedEventId);

  // Form State
  const [title, setTitle] = useState(event?.title || '');
  const [description, setDescription] = useState(event?.description || '');
  const [eventType, setEventType] = useState<EventType>(event?.eventType || (isNcc ? 'TRAINING' : 'COMMUNITY_SERVICE'));
  const [venue, setVenue] = useState(event?.venue || '');
  const [category, setCategory] = useState(event?.category || '');
  const [bannerImage, setBannerImage] = useState(event?.bannerImage || '');

  // Date & Time
  const [startDate, setStartDate] = useState(event?.startDate || '');
  const [startTime, setStartTime] = useState(event?.startTime || '08:00');
  const [endDate, setEndDate] = useState(event?.endDate || event?.startDate || '');
  const [endTime, setEndTime] = useState(event?.endTime || '16:00');
  const [registrationDeadline, setRegistrationDeadline] = useState(event?.registrationDeadline || event?.startDate || '');

  // Participation & Credits State (Section 14)
  const [maxParticipants, setMaxParticipants] = useState<number>(event?.maxParticipants || event?.maxCapacity || 100);
  const [eligibility, setEligibility] = useState<EventEligibility>(event?.eligibility || 'ALL_STUDENTS');
  const [volunteerHours, setVolunteerHours] = useState<number>(event?.volunteerHours || 8);
  const [certificateEnabled, setCertificateEnabled] = useState<boolean>(event?.certificateEnabled ?? true);
  const [status, setStatus] = useState<EventStatus>(event?.status || 'DRAFT');

  // Highlights
  const [highlights, setHighlights] = useState<string[]>(event?.highlights || [
    'Official activity credit',
    'Dynamic QR attendance',
  ]);
  const [newHighlight, setNewHighlight] = useState('');

  // Live preview & modals
  const [showLivePreview, setShowLivePreview] = useState<boolean>(true);
  const [showPublishModal, setShowPublishModal] = useState<boolean>(false);
  const [showCancelModal, setShowCancelModal] = useState<boolean>(false);

  // Errors state
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (event) {
      setTitle(event.title || '');
      setDescription(event.description || '');
      setEventType(event.eventType || (isNcc ? 'TRAINING' : 'COMMUNITY_SERVICE'));
      setVenue(event.venue || '');
      setCategory(event.category || '');
      setBannerImage(event.bannerImage || '');
      setStartDate(event.startDate || '');
      setStartTime(event.startTime || '08:00');
      setEndDate(event.endDate || event.startDate || '');
      setEndTime(event.endTime || '16:00');
      setRegistrationDeadline(event.registrationDeadline || event.startDate || '');
      setMaxParticipants(event.maxParticipants || event.maxCapacity || 100);
      setEligibility(event.eligibility || 'ALL_STUDENTS');
      setVolunteerHours(event.volunteerHours || 8);
      setCertificateEnabled(event.certificateEnabled ?? true);
      setStatus(event.status || 'DRAFT');
      setHighlights(event.highlights || ['Official activity credit', 'Dynamic QR attendance']);
    }
  }, [event, isNcc]);

  if (!event) {
    return (
      <div className="bg-white rounded-3xl p-8 border border-slate-200 text-center space-y-4 max-w-lg mx-auto">
        <AlertCircle className="w-12 h-12 text-slate-400 mx-auto" />
        <h3 className="font-display font-bold text-lg text-slate-800">Event Not Found</h3>
        <p className="text-xs text-slate-500">The event you wish to edit could not be found.</p>
        <button
          type="button"
          onClick={() => navigateToOfficerEventsList(orgCode)}
          className="px-5 py-2.5 bg-[#1E3A5F] text-white text-xs font-bold rounded-xl cursor-pointer"
        >
          Return to Events
        </button>
      </div>
    );
  }

  // Check organization match (Section 19: Officer can edit their own organization's events)
  if (event.organization !== orgCode) {
    return (
      <div className="bg-white rounded-3xl p-8 border border-slate-200 text-center space-y-4 max-w-lg mx-auto">
        <Shield className="w-12 h-12 text-rose-500 mx-auto" />
        <h3 className="font-display font-bold text-lg text-slate-900">Access Restricted</h3>
        <p className="text-xs text-slate-500">
          You can only edit events created by the {orgCode} Wing. This event belongs to {event.organization}.
        </p>
        <button
          type="button"
          onClick={() => navigateToOfficerEventsList(orgCode)}
          className="px-5 py-2.5 bg-[#1E3A5F] text-white text-xs font-bold rounded-xl cursor-pointer"
        >
          Back to My Events
        </button>
      </div>
    );
  }

  const normStatus = normalizeStatus(event.status);
  const isDraft = normStatus === 'DRAFT';
  const isCancelled = normStatus === 'CANCELLED';
  const isCompleted = normStatus === 'COMPLETED';

  // Section 19: "If event has already started or is completed: Do not allow normal editing. Show: 'This event can no longer be edited.'"
  const hasStarted = (() => {
    if (!event.startDate) return false;
    try {
      const startDateTime = new Date(`${event.startDate}T${event.startTime || '00:00'}`).getTime();
      return !isNaN(startDateTime) && Date.now() >= startDateTime;
    } catch {
      return false;
    }
  })();

  const isLockedFromEditing = isCompleted || hasStarted || isCancelled;

  const handleAddHighlight = () => {
    if (newHighlight.trim()) {
      setHighlights([...highlights, newHighlight.trim()]);
      setNewHighlight('');
    }
  };

  const handleRemoveHighlight = (index: number) => {
    setHighlights(highlights.filter((_, i) => i !== index));
  };

  // Complete validation before publishing / saving
  const validateForm = (): boolean => {
    const errs: Record<string, string> = {};

    if (!title.trim() || title.trim().length < 5) {
      errs.title = 'Event title is required (minimum 5 characters).';
    }

    if (!description.trim() || description.trim().length < 20) {
      errs.description = 'Description is required (minimum 20 characters).';
    }

    if (!eventType) {
      errs.eventType = 'Event type is required.';
    }

    if (!venue.trim()) {
      errs.venue = 'Please specify the event venue.';
    }

    if (!startDate) {
      errs.startDate = 'Start date is required.';
    }

    if (!startTime) {
      errs.startTime = 'Start time is required.';
    }

    if (!endDate) {
      errs.endDate = 'End date is required.';
    } else if (endDate < startDate) {
      errs.endDate = 'End date cannot be before start date.';
    }

    if (startDate === endDate && startTime && endTime && endTime <= startTime) {
      errs.endTime = 'End time must be after start time on the same date.';
    }

    if (!registrationDeadline) {
      errs.registrationDeadline = 'Registration deadline is required.';
    } else if (registrationDeadline > startDate) {
      errs.registrationDeadline = 'Registration deadline cannot be after start date.';
    }

    if (!maxParticipants || maxParticipants <= 0) {
      errs.maxParticipants = 'Maximum participants is required and must be at least 1.';
    }

    if (!eligibility) {
      errs.eligibility = 'Eligibility selection is required.';
    }

    if (!volunteerHours || volunteerHours <= 0) {
      errs.volunteerHours = 'Volunteer hours is required and must be greater than 0.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Save changes (or save draft)
  const handleSave = (targetStatus?: EventStatus) => {
    if (targetStatus === 'PUBLISHED') {
      if (!validateForm()) {
        addToast('error', 'Validation Error', 'Please correct all highlighted fields before publishing.');
        return;
      }
      setShowPublishModal(true);
      return;
    }

    // If saving Draft or saving updates to Published event
    if (!title.trim()) {
      setErrors({ title: 'Event title is required.' });
      return;
    }

    setIsSubmitting(true);
    const nextStatus = targetStatus || status;

    try {
      // Notice: id, organization, createdBy, createdAt are preserved and NOT allowed to change
      updateEvent(event.id, {
        title: title.trim(),
        description: description.trim(),
        eventType,
        venue: venue.trim(),
        category: category.trim(),
        bannerImage: bannerImage.trim(),
        startDate,
        startTime,
        endDate: endDate || startDate,
        endTime,
        registrationDeadline: registrationDeadline || startDate,
        maxParticipants: Number(maxParticipants) || 100,
        maxCapacity: Number(maxParticipants) || 100,
        eligibility,
        volunteerHours: Number(volunteerHours) || 8,
        certificateEnabled,
        status: nextStatus,
        highlights: highlights.length > 0 ? highlights : ['Verified institutional activity'],
      });

      if (isDraft) {
        addToast('success', 'Draft Saved', 'Event saved as draft.');
      } else {
        addToast('success', 'Event Updated', 'Changes have been saved successfully.');
      }

      navigateToOfficerEventDetail(event.id, orgCode);
    } catch (err) {
      console.error('Failed to update event:', err);
      addToast('error', 'Update Failed', 'An error occurred while updating the event.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Confirm publish from draft
  const handleConfirmPublish = () => {
    setIsSubmitting(true);
    setShowPublishModal(false);

    try {
      updateEvent(event.id, {
        title: title.trim(),
        description: description.trim(),
        eventType,
        venue: venue.trim(),
        category: category.trim(),
        bannerImage: bannerImage.trim(),
        startDate,
        startTime,
        endDate: endDate || startDate,
        endTime,
        registrationDeadline: registrationDeadline || startDate,
        maxParticipants: Number(maxParticipants),
        maxCapacity: Number(maxParticipants),
        eligibility,
        volunteerHours: Number(volunteerHours),
        certificateEnabled,
        status: 'PUBLISHED',
        publishedAt: new Date().toISOString(),
        highlights: highlights.length > 0 ? highlights : ['Verified institutional activity'],
      });

      addToast('success', 'Event Published', 'Event published successfully.');
      navigateToOfficerEventsList(orgCode);
    } catch (err) {
      console.error('Failed to publish event:', err);
      addToast('error', 'Publish Failed', 'An error occurred while publishing the event.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Confirm cancel event (Section 20)
  const handleConfirmCancel = () => {
    setIsSubmitting(true);
    setShowCancelModal(false);

    try {
      cancelEvent(event.id);
      addToast('warning', 'Event Cancelled', 'This event has been marked as cancelled.');
      navigateToOfficerEventDetail(event.id, orgCode);
    } catch (err) {
      console.error('Failed to cancel event:', err);
      addToast('error', 'Cancellation Failed', 'An error occurred while cancelling the event.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-20 animate-in fade-in duration-200">
      {/* Top Breadcrumb & Live Preview Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => navigateToOfficerEventDetail(event.id, orgCode)}
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Event Details</span>
        </button>

        <div className="flex items-center gap-3">
          {!isLockedFromEditing && (
            <button
              type="button"
              onClick={() => setShowLivePreview(!showLivePreview)}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                showLivePreview
                  ? 'bg-amber-50 text-amber-900 border-amber-300 shadow-xs'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {showLivePreview ? <Eye className="w-3.5 h-3.5 text-amber-600" /> : <EyeOff className="w-3.5 h-3.5" />}
              <span>{showLivePreview ? 'Live Preview Enabled' : 'Show Live Preview'}</span>
            </button>
          )}

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold bg-slate-100 text-slate-700 px-3 py-1 rounded-full border border-slate-200">
              {event.id}
            </span>
          </div>
        </div>
      </div>

      {/* LOCKED FROM EDITING NOTICE (Section 19) */}
      {isLockedFromEditing && (
        <div className="bg-amber-50 border-2 border-amber-300 rounded-3xl p-6 sm:p-8 space-y-3">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-md">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-black text-amber-950">
                This event can no longer be edited.
              </h2>
              <p className="text-xs sm:text-sm text-amber-900 mt-1 leading-relaxed">
                {isCompleted
                  ? 'This event has been marked as Completed. Attendance rosters, certificates, and student credit hours are permanently archived.'
                  : hasStarted
                  ? `This event has already commenced (scheduled for ${event.startDate} at ${event.startTime}). Active or concluded activities cannot be modified.`
                  : 'This event has been cancelled and is locked against modifications.'}
              </p>
              <div className="pt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigateToOfficerEventDetail(event.id, orgCode)}
                  className="px-5 py-2.5 bg-amber-900 text-white text-xs font-bold rounded-xl hover:bg-amber-950 transition-colors cursor-pointer"
                >
                  Return to Event Details
                </button>
                <button
                  type="button"
                  onClick={() => navigateToOfficerEventsList(orgCode)}
                  className="px-5 py-2.5 bg-white text-amber-950 border border-amber-300 text-xs font-bold rounded-xl hover:bg-amber-100 transition-colors cursor-pointer"
                >
                  Back to Events List
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold mb-1">
              <Sparkles className="w-3 h-3 text-amber-500" />
              <span>Institutional Activity Editor</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Edit {event.organization} Event
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              {isDraft
                ? 'All fields are editable for this draft event before publishing.'
                : 'Update operational venue, schedule, or eligibility limits.'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`px-3 py-1 rounded-full text-xs font-black uppercase text-white shadow-xs ${
                normStatus === 'PUBLISHED'
                  ? 'bg-emerald-600'
                  : normStatus === 'DRAFT'
                  ? 'bg-slate-600'
                  : normStatus === 'CANCELLED'
                  ? 'bg-rose-600'
                  : 'bg-blue-600'
              }`}
            >
              {normStatus}
            </span>
          </div>
        </div>
      </div>

      {/* Non-Editable Protected Attributes Banner (Section 19: id, organization, createdBy, createdAt) */}
      <div className="bg-slate-50 border border-slate-200 rounded-3xl p-5 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
        <div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Event ID (Locked)
          </span>
          <span className="font-mono font-bold text-slate-800 truncate block mt-0.5">{event.id}</span>
        </div>
        <div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Organization (Locked)
          </span>
          <span className="font-bold text-slate-800 block mt-0.5">{event.organization} Wing</span>
        </div>
        <div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Created By (Locked)
          </span>
          <span className="font-medium text-slate-700 truncate block mt-0.5">{event.createdBy || 'Institutional Officer'}</span>
        </div>
        <div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Created Date (Locked)
          </span>
          <span className="font-medium text-slate-700 block mt-0.5">
            {event.createdAt ? new Date(event.createdAt).toLocaleDateString() : 'Initial Record'}
          </span>
        </div>
      </div>

      {/* Main Layout: Form + Optional Live Preview */}
      <div className={`grid grid-cols-1 ${showLivePreview && !isLockedFromEditing ? 'lg:grid-cols-12' : ''} gap-8 items-start`}>
        {/* Form Column */}
        <div className={`${showLivePreview && !isLockedFromEditing ? 'lg:col-span-7' : 'max-w-4xl mx-auto w-full'} space-y-6`}>
          <fieldset disabled={isLockedFromEditing} className="space-y-6">
            {/* 1. Event Information */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
              <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
                <FileText className="w-5 h-5 text-slate-700" />
                <h2 className="font-display font-extrabold text-lg text-slate-900">
                  1. Event Details
                </h2>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Event Title <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className={`w-full px-4 py-3 bg-slate-50 border rounded-2xl text-sm text-slate-900 font-semibold focus:outline-hidden focus:ring-2 focus:ring-[#1E3A5F] ${
                      errors.title ? 'border-rose-300 bg-rose-50' : 'border-slate-200'
                    }`}
                  />
                  {errors.title && <p className="text-xs text-rose-600 mt-1 font-semibold">{errors.title}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Event Type <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value as EventType)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-900 font-semibold focus:outline-hidden focus:ring-2 focus:ring-[#1E3A5F]"
                    >
                      <option value="CAMP">Special Camp (CATC / Annual Camp)</option>
                      <option value="TRAINING">Training / Military Drill</option>
                      <option value="AWARENESS">Awareness Drive / Rally</option>
                      <option value="COMMUNITY_SERVICE">Community Service / Cleanliness</option>
                      <option value="WORKSHOP">Workshop / Skill Development</option>
                      <option value="OTHER">Other Institutional Activity</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Category / Focus Area
                    </label>
                    <input
                      type="text"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-900 font-semibold focus:outline-hidden"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Description <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className={`w-full px-4 py-3 bg-slate-50 border rounded-2xl text-sm text-slate-900 font-medium focus:outline-hidden focus:ring-2 focus:ring-[#1E3A5F] ${
                      errors.description ? 'border-rose-300 bg-rose-50' : 'border-slate-200'
                    }`}
                  />
                  {errors.description && (
                    <p className="text-xs text-rose-600 mt-1 font-semibold">{errors.description}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Venue <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={venue}
                      onChange={(e) => setVenue(e.target.value)}
                      className={`w-full pl-10 pr-4 py-3 bg-slate-50 border rounded-2xl text-sm text-slate-900 font-semibold focus:outline-hidden focus:ring-2 focus:ring-[#1E3A5F] ${
                        errors.venue ? 'border-rose-300 bg-rose-50' : 'border-slate-200'
                      }`}
                    />
                  </div>
                  {errors.venue && <p className="text-xs text-rose-600 mt-1 font-semibold">{errors.venue}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Banner Graphic URL
                  </label>
                  <input
                    type="url"
                    value={bannerImage}
                    onChange={(e) => setBannerImage(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-hidden"
                  />
                </div>
              </div>
            </div>

            {/* 2. Date & Schedule */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
              <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
                <Calendar className="w-5 h-5 text-slate-700" />
                <h2 className="font-display font-extrabold text-lg text-slate-900">
                  2. Date &amp; Schedule
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Start Date <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-900 font-semibold focus:outline-hidden focus:ring-2 focus:ring-[#1E3A5F]"
                  />
                  {errors.startDate && <p className="text-xs text-rose-600 mt-1 font-semibold">{errors.startDate}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Start Time <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-900 font-semibold focus:outline-hidden"
                  />
                  {errors.startTime && <p className="text-xs text-rose-600 mt-1 font-semibold">{errors.startTime}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    End Date <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={endDate}
                    min={startDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-900 font-semibold focus:outline-hidden focus:ring-2 focus:ring-[#1E3A5F]"
                  />
                  {errors.endDate && <p className="text-xs text-rose-600 mt-1 font-semibold">{errors.endDate}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    End Time <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-900 font-semibold focus:outline-hidden"
                  />
                  {errors.endTime && <p className="text-xs text-rose-600 mt-1 font-semibold">{errors.endTime}</p>}
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Registration Deadline <span className="text-rose-500">*</span>
                </label>
                <input
                  type="date"
                  value={registrationDeadline}
                  max={startDate}
                  onChange={(e) => setRegistrationDeadline(e.target.value)}
                  className="w-full max-w-sm px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-900 font-semibold focus:outline-hidden focus:ring-2 focus:ring-[#1E3A5F]"
                />
                {errors.registrationDeadline && (
                  <p className="text-xs text-rose-600 mt-1 font-semibold">{errors.registrationDeadline}</p>
                )}
              </div>
            </div>

            {/* 3. PARTICIPATION SECTION (Section 14) */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
              <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
                <Award className="w-5 h-5 text-slate-700" />
                <h2 className="font-display font-extrabold text-lg text-slate-900">
                  3. Participation, Eligibility &amp; Credits
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Maximum Participants * */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Maximum Participants <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={maxParticipants}
                    onChange={(e) => setMaxParticipants(parseInt(e.target.value) || 0)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-900 font-bold focus:outline-hidden"
                  />
                  {errors.maxParticipants && (
                    <p className="text-xs text-rose-600 mt-1 font-semibold">{errors.maxParticipants}</p>
                  )}
                </div>

                {/* Eligibility * (Options: All Students, NCC Only, NSS Only) */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Eligibility <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={eligibility}
                    onChange={(e) => setEligibility(e.target.value as EventEligibility)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-900 font-semibold focus:outline-hidden"
                  >
                    <option value="ALL_STUDENTS">All Students</option>
                    <option value="NCC_ONLY">NCC Only</option>
                    <option value="NSS_ONLY">NSS Only</option>
                  </select>
                </div>

                {/* Volunteer Hours * */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Volunteer Hours <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={volunteerHours}
                    onChange={(e) => setVolunteerHours(parseInt(e.target.value) || 0)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-900 font-bold focus:outline-hidden"
                  />
                  {errors.volunteerHours && (
                    <p className="text-xs text-rose-600 mt-1 font-semibold">{errors.volunteerHours}</p>
                  )}
                </div>
              </div>

              {/* Certificate Available? Yes / No */}
              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-slate-50 rounded-2xl">
                <div>
                  <div className="text-sm font-bold text-slate-900">
                    Certificate Available?
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    Issue verifiable digital completion certificates upon verified attendance.
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCertificateEnabled(true)}
                    className={`px-5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      certificateEnabled
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    onClick={() => setCertificateEnabled(false)}
                    className={`px-5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      !certificateEnabled
                        ? 'bg-slate-700 text-white shadow-sm'
                        : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    No
                  </button>
                </div>
              </div>

              {/* Highlights */}
              <div className="space-y-3 pt-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Highlights
                </label>
                <div className="space-y-2">
                  {highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-xl text-xs text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span className="flex-1">{h}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveHighlight(i)}
                        className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newHighlight}
                    onChange={(e) => setNewHighlight(e.target.value)}
                    placeholder="Add highlight..."
                    className="flex-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden"
                  />
                  <button
                    type="button"
                    onClick={handleAddHighlight}
                    className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs rounded-xl cursor-pointer"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>

            {/* Footer Action Buttons */}
            {!isLockedFromEditing && (
              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => navigateToOfficerEventDetail(event.id, orgCode)}
                  className="w-full sm:w-auto px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-all cursor-pointer"
                >
                  Cancel &amp; Discard
                </button>

                <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                  {/* Cancel Event Button (Section 20) for published/ongoing events */}
                  {!isDraft && !isCancelled && (
                    <button
                      type="button"
                      onClick={() => setShowCancelModal(true)}
                      className="inline-flex items-center gap-2 px-4 py-3 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs rounded-xl transition-all cursor-pointer"
                    >
                      <XCircle className="w-4 h-4 text-rose-500" />
                      <span>Cancel Event</span>
                    </button>
                  )}

                  {/* Save Draft Button (if event is draft) */}
                  {isDraft && (
                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={() => handleSave('DRAFT')}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs rounded-xl transition-all cursor-pointer disabled:opacity-50"
                    >
                      <Save className="w-4 h-4" />
                      <span>Save Draft</span>
                    </button>
                  )}

                  {/* Publish Event Button (if event is draft) */}
                  {isDraft && (
                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={() => handleSave('PUBLISHED')}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Publish Event</span>
                    </button>
                  )}

                  {/* Save Changes Button (if published) */}
                  {!isDraft && (
                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={() => handleSave()}
                      className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3 font-bold text-xs text-white rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer ${
                        isNcc ? 'bg-[#1E3A5F] hover:bg-[#152a45]' : 'bg-[#2E7D32] hover:bg-[#205723]'
                      }`}
                    >
                      <Save className="w-4 h-4" />
                      <span>Save Changes</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </fieldset>
        </div>

        {/* Right Column: Live Preview Panel */}
        {showLivePreview && !isLockedFromEditing && (
          <div className="lg:col-span-5 sticky top-6 space-y-4">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                Live Card Preview
              </span>
              <span className="text-[11px] text-slate-400">Updates live</span>
            </div>

            <EventLivePreviewCard
              organization={event.organization}
              title={title}
              startDate={startDate}
              startTime={startTime}
              endDate={endDate}
              endTime={endTime}
              venue={venue}
              maxParticipants={maxParticipants}
              volunteerHours={volunteerHours}
              certificateEnabled={certificateEnabled}
              eligibility={eligibility}
              eventType={eventType}
              category={category}
              bannerImage={bannerImage}
              status={isDraft ? 'DRAFT' : 'PUBLISHED'}
            />
          </div>
        )}
      </div>

      {/* CONFIRMATION MODAL: PUBLISH EVENT (Section 18) */}
      {showPublishModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl space-y-5 animate-in zoom-in-95 duration-150">
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white mx-auto shadow-md ${
                isNcc ? 'bg-[#1E3A5F]' : 'bg-[#2E7D32]'
              }`}
            >
              <Send className="w-6 h-6" />
            </div>

            <div className="text-center space-y-2">
              <h3 className="font-display text-xl font-black text-slate-900">
                Publish this event?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Once published, students will be able to view and register for this activity.
              </p>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowPublishModal(false)}
                className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleConfirmPublish}
                className={`flex-1 py-3 font-bold text-xs text-white rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer ${
                  isNcc ? 'bg-[#1E3A5F] hover:bg-[#152a45]' : 'bg-[#2E7D32] hover:bg-[#205723]'
                }`}
              >
                Publish Event
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CONFIRMATION MODAL: CANCEL EVENT (Section 20) */}
      {showCancelModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl space-y-5 animate-in zoom-in-95 duration-150">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto shadow-xs">
              <XCircle className="w-6 h-6" />
            </div>

            <div className="text-center space-y-2">
              <h3 className="font-display text-xl font-black text-slate-900">
                Cancel this event?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                This will mark the event as cancelled and students will no longer be able to register.
              </p>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowCancelModal(false)}
                className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleConfirmCancel}
                className="flex-1 py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                Cancel Event
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
