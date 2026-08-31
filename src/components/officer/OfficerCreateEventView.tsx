import React, { useState } from 'react';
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
  Sparkles,
  Save,
  Send,
  X,
  Lock,
  Eye,
  EyeOff,
  HelpCircle,
} from 'lucide-react';
import { EventType, EventEligibility, OrganizationType } from '../../types';
import { EventLivePreviewCard } from './EventLivePreviewCard';

export const OfficerCreateEventView: React.FC = () => {
  const {
    currentRole,
    currentUser,
    createEvent,
    navigateToOfficerEventsList,
    addToast,
  } = useApp();

  const isNcc = currentRole === 'NCC_OFFICER';
  const orgCode: OrganizationType = isNcc ? 'NCC' : 'NSS';
  const orgName = isNcc ? 'National Cadet Corps' : 'National Service Scheme';

  // Dates helpers
  const todayStr = new Date().toISOString().split('T')[0];
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];

  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [eventType, setEventType] = useState<EventType>(isNcc ? 'TRAINING' : 'COMMUNITY_SERVICE');
  const [venue, setVenue] = useState(isNcc ? 'University Parade Ground & Armory' : 'University Campus Quad & Community Center');
  const [category, setCategory] = useState(isNcc ? 'National Defense & Military Drills' : 'Social Welfare & Community Service');
  const [bannerImage, setBannerImage] = useState(
    isNcc
      ? 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1200&q=80'
      : 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80'
  );

  // Date & Time State
  const [startDate, setStartDate] = useState(tomorrowStr);
  const [startTime, setStartTime] = useState('08:00');
  const [endDate, setEndDate] = useState(tomorrowStr);
  const [endTime, setEndTime] = useState('16:00');
  const [registrationDeadline, setRegistrationDeadline] = useState(tomorrowStr);

  // Participation & Credits State (Section 14)
  const [maxParticipants, setMaxParticipants] = useState<number>(100);
  const [eligibility, setEligibility] = useState<EventEligibility>(isNcc ? 'NCC_ONLY' : 'ALL_STUDENTS');
  const [volunteerHours, setVolunteerHours] = useState<number>(8);
  const [certificateEnabled, setCertificateEnabled] = useState<boolean>(true);

  // Live preview toggle (Section 15)
  const [showLivePreview, setShowLivePreview] = useState<boolean>(true);

  // Confirmation Modal state for publishing (Section 18)
  const [showPublishModal, setShowPublishModal] = useState<boolean>(false);

  // Highlights state
  const [highlights, setHighlights] = useState<string[]>([
    `Official ${orgCode} institutional credit of 8 hours`,
    'Attendance marked via dynamic QR Code Scanner',
    'Institutional digital participation certificate upon verified completion',
  ]);
  const [newHighlight, setNewHighlight] = useState('');

  // Errors state
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Preset Banners
  const presetBanners = isNcc
    ? [
        { label: 'Parade Drill', url: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1200&q=80' },
        { label: 'Obstacle Course', url: 'https://images.unsplash.com/photo-1508873696983-2df5293cb32f?auto=format&fit=crop&w=1200&q=80' },
        { label: 'Shooting & Cadets', url: 'https://images.unsplash.com/photo-1579208575657-c595a053b977?auto=format&fit=crop&w=1200&q=80' },
        { label: 'Trekking & Camp', url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80' },
      ]
    : [
        { label: 'Community Service', url: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80' },
        { label: 'Tree Plantation', url: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1200&q=80' },
        { label: 'Blood Donation', url: 'https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=1200&q=80' },
        { label: 'Health & Awareness', url: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80' },
      ];

  const handleAddHighlight = () => {
    if (newHighlight.trim()) {
      setHighlights([...highlights, newHighlight.trim()]);
      setNewHighlight('');
    }
  };

  const handleRemoveHighlight = (index: number) => {
    setHighlights(highlights.filter((_, i) => i !== index));
  };

  // Complete validation required before publishing (Section 17)
  const validateForm = (): boolean => {
    const errs: Record<string, string> = {};

    // 1. Title
    if (!title.trim() || title.trim().length < 5) {
      errs.title = 'Event title is required (minimum 5 characters).';
    }

    // 2. Description
    if (!description.trim() || description.trim().length < 20) {
      errs.description = 'Description is required (minimum 20 characters).';
    }

    // 3. Event Type
    if (!eventType) {
      errs.eventType = 'Event type is required.';
    }

    // 4. Venue
    if (!venue.trim()) {
      errs.venue = 'Event venue is required.';
    }

    // 5. Start Date
    if (!startDate) {
      errs.startDate = 'Start date is required.';
    } else if (startDate < todayStr) {
      errs.startDate = 'Start date cannot be in the past.';
    }

    // 6. Start Time
    if (!startTime) {
      errs.startTime = 'Start time is required.';
    }

    // 7. End Date
    if (!endDate) {
      errs.endDate = 'End date is required.';
    } else if (endDate < startDate) {
      errs.endDate = 'End date cannot be before start date.';
    }

    // 8. End Time
    if (!endTime) {
      errs.endTime = 'End time is required.';
    } else if (startDate === endDate && startTime && endTime && endTime <= startTime) {
      errs.endTime = 'End time must be after start time on the same date.';
    }

    // 9. Registration Deadline
    if (!registrationDeadline) {
      errs.registrationDeadline = 'Registration deadline is required.';
    } else if (registrationDeadline > startDate) {
      errs.registrationDeadline = 'Registration deadline cannot be after event start date.';
    }

    // 10. Maximum Participants
    if (!maxParticipants || maxParticipants <= 0) {
      errs.maxParticipants = 'Maximum participants is required and must be at least 1.';
    }

    // 11. Eligibility
    if (!eligibility) {
      errs.eligibility = 'Eligibility selection is required.';
    }

    // 12. Volunteer Hours
    if (!volunteerHours || volunteerHours <= 0) {
      errs.volunteerHours = 'Volunteer hours is required and must be greater than 0.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Handle Save Draft (Section 16)
  const handleSaveDraft = () => {
    // Validate basic required fields for draft
    if (!title.trim()) {
      setErrors({ title: 'Please provide at least an event title to save a draft.' });
      addToast('error', 'Title Required', 'Please provide an event title to save this as a draft.');
      return;
    }

    setIsSubmitting(true);

    const coordinatorInfo = {
      id: currentUser.id || `coord-${orgCode.toLowerCase()}-01`,
      name: currentUser.name || (isNcc ? 'Lt. Col. Rajesh Sharma' : 'Dr. Sunita Deshmukh'),
      designation: currentUser.officerProfile?.designation || (isNcc ? 'Associate NCC Officer (ANO)' : 'NSS Programme Officer'),
      unit: currentUser.officerProfile?.wing_unit || (isNcc ? '1 MAH BN NCC' : 'Unit-01 College Cell'),
      email: currentUser.email || `${orgCode.toLowerCase()}.officer@college.edu.in`,
    };

    try {
      createEvent({
        title: title.trim(),
        description: description.trim() || 'Draft event description pending officer completion.',
        organization: orgCode, // Locked to officer org
        eventType,
        venue: venue.trim() || 'Campus Venue (TBD)',
        category: category.trim() || (isNcc ? 'Military Drills' : 'Social Welfare'),
        bannerImage: bannerImage.trim(),
        startDate: startDate || todayStr,
        startTime: startTime || '08:00',
        endDate: endDate || startDate || todayStr,
        endTime: endTime || '16:00',
        registrationDeadline: registrationDeadline || startDate || todayStr,
        maxParticipants: Number(maxParticipants) || 100,
        maxCapacity: Number(maxParticipants) || 100,
        eligibility,
        volunteerHours: Number(volunteerHours) || 8,
        certificateEnabled,
        status: 'DRAFT',
        highlights: highlights.length > 0 ? highlights : ['Verified institutional credit'],
        coordinator: coordinatorInfo,
      });

      // Show user-requested message: "Event saved as draft."
      addToast('success', 'Draft Saved', 'Event saved as draft.');
      // Navigate to /officer/ncc/events or /officer/nss/events
      navigateToOfficerEventsList(orgCode);
    } catch (err) {
      console.error('Failed to save draft:', err);
      addToast('error', 'Save Failed', 'An unexpected error occurred while saving the draft.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Trigger Publish Check -> opens confirmation modal if valid (Section 17 & 18)
  const handlePublishClick = () => {
    if (!validateForm()) {
      addToast('error', 'Validation Failed', 'Please fix all required fields before publishing.');
      return;
    }
    setShowPublishModal(true);
  };

  // Confirm Publish (Section 17 & 18)
  const handleConfirmPublish = () => {
    setIsSubmitting(true);
    setShowPublishModal(false);

    const now = new Date().toISOString();
    const coordinatorInfo = {
      id: currentUser.id || `coord-${orgCode.toLowerCase()}-01`,
      name: currentUser.name || (isNcc ? 'Lt. Col. Rajesh Sharma' : 'Dr. Sunita Deshmukh'),
      designation: currentUser.officerProfile?.designation || (isNcc ? 'Associate NCC Officer (ANO)' : 'NSS Programme Officer'),
      unit: currentUser.officerProfile?.wing_unit || (isNcc ? '1 MAH BN NCC' : 'Unit-01 College Cell'),
      email: currentUser.email || `${orgCode.toLowerCase()}.officer@college.edu.in`,
    };

    try {
      createEvent({
        title: title.trim(),
        description: description.trim(),
        organization: orgCode, // Locked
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
        publishedAt: now,
        updatedAt: now,
        highlights: highlights.length > 0 ? highlights : ['Verified institutional credit'],
        coordinator: coordinatorInfo,
      });

      // Show user-requested message: "Event published successfully."
      addToast('success', 'Event Published', 'Event published successfully.');
      // Navigate to Officer Events page
      navigateToOfficerEventsList(orgCode);
    } catch (err) {
      console.error('Failed to publish event:', err);
      addToast('error', 'Publish Failed', 'An error occurred while publishing the event.');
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
          onClick={() => navigateToOfficerEventsList(orgCode)}
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to {isNcc ? 'NCC Events' : 'NSS Events'}</span>
        </button>

        <div className="flex items-center gap-3">
          {/* Live Preview Toggle Button */}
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

          {/* Locked Org Indicator */}
          <div className="flex items-center gap-1.5 text-xs">
            <span
              className={`px-3 py-1 rounded-full font-black text-white text-[11px] shadow-xs ${
                isNcc ? 'bg-[#1E3A5F]' : 'bg-[#2E7D32]'
              }`}
            >
              {orgCode} Wing
            </span>
          </div>
        </div>
      </div>

      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs">
        <div className="flex items-start gap-4">
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-md ${
              isNcc ? 'bg-[#1E3A5F]' : 'bg-[#2E7D32]'
            }`}
          >
            {isNcc ? <Shield className="w-6 h-6" /> : <HeartHandshake className="w-6 h-6" />}
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold mb-1">
              <Sparkles className="w-3 h-3 text-amber-500" />
              <span>Institutional Activity Authoring</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {isNcc ? 'Create NCC Event' : 'Create NSS Event'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">
              Author a new official {isNcc ? 'battalion drill, annual camp, or cadre exercise' : 'community welfare drive, camp, or social program'}.
            </p>
          </div>
        </div>
      </div>

      {/* Main Layout: Form + Optional Live Preview */}
      <div className={`grid grid-cols-1 ${showLivePreview ? 'lg:grid-cols-12' : ''} gap-8 items-start`}>
        {/* Left / Main Column: The Event Form */}
        <div className={`${showLivePreview ? 'lg:col-span-7' : 'max-w-4xl mx-auto w-full'} space-y-6`}>
          <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
            
            {/* LOCKED ORGANIZATION BLOCK */}
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-xs ${
                    isNcc ? 'bg-[#1E3A5F]' : 'bg-[#2E7D32]'
                  }`}
                >
                  <Lock className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Host Organization (Non-Editable)
                  </div>
                  <div className="text-sm font-black text-slate-900 mt-0.5">
                    {orgCode} — {orgName}
                  </div>
                </div>
              </div>
              <div className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-200 text-slate-700 shrink-0">
                Locked to Profile
              </div>
            </div>

            {/* SECTION 1: Event Information */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
              <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
                <FileText className="w-5 h-5 text-slate-700" />
                <h2 className="font-display font-extrabold text-lg text-slate-900">
                  1. Event Information
                </h2>
              </div>

              <div className="space-y-4">
                {/* Event Title */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Event Title <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="input-create-event-title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder={
                      isNcc
                        ? 'e.g., Annual Training Camp'
                        : 'e.g., University Cleanliness & Riverbank Restoration Drive'
                    }
                    className={`w-full px-4 py-3 bg-slate-50 border rounded-2xl text-sm text-slate-900 font-semibold placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-[#1E3A5F] ${
                      errors.title ? 'border-rose-300 bg-rose-50/50' : 'border-slate-200'
                    }`}
                  />
                  {errors.title && (
                    <p className="text-xs text-rose-600 mt-1 font-semibold flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.title}
                    </p>
                  )}
                </div>

                {/* Event Type & Focus Area */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Event Type <span className="text-rose-500">*</span>
                    </label>
                    <select
                      id="select-create-event-type"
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
                    {errors.eventType && (
                      <p className="text-xs text-rose-600 mt-1 font-semibold">{errors.eventType}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Focus Area / Category
                    </label>
                    <input
                      type="text"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      placeholder="e.g., Disaster Management, Social Welfare"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-900 font-medium focus:outline-hidden focus:ring-2 focus:ring-[#1E3A5F]"
                    />
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Description &amp; Objectives <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    rows={4}
                    id="input-create-event-description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Provide comprehensive details about the activity, schedule, requirements, gear/uniform, and learning outcomes..."
                    className={`w-full px-4 py-3 bg-slate-50 border rounded-2xl text-sm text-slate-900 font-medium placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-[#1E3A5F] ${
                      errors.description ? 'border-rose-300 bg-rose-50/50' : 'border-slate-200'
                    }`}
                  />
                  <div className="flex justify-between items-center text-[11px] text-slate-400 mt-1">
                    <span>Minimum 20 characters</span>
                    <span>{description.length} characters</span>
                  </div>
                  {errors.description && (
                    <p className="text-xs text-rose-600 mt-1 font-semibold flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.description}
                    </p>
                  )}
                </div>

                {/* Venue */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Event Venue / Assembly Location <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      id="input-create-event-venue"
                      value={venue}
                      onChange={(e) => setVenue(e.target.value)}
                      placeholder="e.g., University Ground"
                      className={`w-full pl-10 pr-4 py-3 bg-slate-50 border rounded-2xl text-sm text-slate-900 font-semibold focus:outline-hidden focus:ring-2 focus:ring-[#1E3A5F] ${
                        errors.venue ? 'border-rose-300 bg-rose-50/50' : 'border-slate-200'
                      }`}
                    />
                  </div>
                  {errors.venue && (
                    <p className="text-xs text-rose-600 mt-1 font-semibold flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.venue}
                    </p>
                  )}
                </div>

                {/* Preset Banner Graphic Picker */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Event Banner Graphic
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-2.5">
                    {presetBanners.map((preset, idx) => (
                      <div
                        key={idx}
                        onClick={() => setBannerImage(preset.url)}
                        className={`relative rounded-xl overflow-hidden cursor-pointer border-2 transition-all aspect-video ${
                          bannerImage === preset.url
                            ? 'border-[#1E3A5F] ring-2 ring-[#1E3A5F]/20'
                            : 'border-slate-200 opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={preset.url}
                          alt={preset.label}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-slate-900/70 p-1 text-[10px] font-bold text-white text-center truncate">
                          {preset.label}
                        </div>
                      </div>
                    ))}
                  </div>
                  <input
                    type="url"
                    value={bannerImage}
                    onChange={(e) => setBannerImage(e.target.value)}
                    placeholder="Or paste custom banner image URL..."
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden"
                  />
                </div>
              </div>
            </div>

            {/* SECTION 2: Date & Timing */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
              <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
                <Calendar className="w-5 h-5 text-slate-700" />
                <h2 className="font-display font-extrabold text-lg text-slate-900">
                  2. Date, Schedule &amp; Deadlines
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Start Date */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Start Date <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="date"
                    id="input-create-event-startdate"
                    value={startDate}
                    min={todayStr}
                    onChange={(e) => setStartDate(e.target.value)}
                    className={`w-full px-4 py-3 bg-slate-50 border rounded-2xl text-sm text-slate-900 font-semibold focus:outline-hidden focus:ring-2 focus:ring-[#1E3A5F] ${
                      errors.startDate ? 'border-rose-300 bg-rose-50' : 'border-slate-200'
                    }`}
                  />
                  {errors.startDate && (
                    <p className="text-xs text-rose-600 mt-1 font-semibold">{errors.startDate}</p>
                  )}
                </div>

                {/* Start Time */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Start Time <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="time"
                    id="input-create-event-starttime"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className={`w-full px-4 py-3 bg-slate-50 border rounded-2xl text-sm text-slate-900 font-semibold focus:outline-hidden focus:ring-2 focus:ring-[#1E3A5F] ${
                      errors.startTime ? 'border-rose-300 bg-rose-50' : 'border-slate-200'
                    }`}
                  />
                  {errors.startTime && (
                    <p className="text-xs text-rose-600 mt-1 font-semibold">{errors.startTime}</p>
                  )}
                </div>

                {/* End Date */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    End Date <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="date"
                    id="input-create-event-enddate"
                    value={endDate}
                    min={startDate || todayStr}
                    onChange={(e) => setEndDate(e.target.value)}
                    className={`w-full px-4 py-3 bg-slate-50 border rounded-2xl text-sm text-slate-900 font-semibold focus:outline-hidden focus:ring-2 focus:ring-[#1E3A5F] ${
                      errors.endDate ? 'border-rose-300 bg-rose-50' : 'border-slate-200'
                    }`}
                  />
                  {errors.endDate && (
                    <p className="text-xs text-rose-600 mt-1 font-semibold">{errors.endDate}</p>
                  )}
                </div>

                {/* End Time */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    End Time <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="time"
                    id="input-create-event-endtime"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className={`w-full px-4 py-3 bg-slate-50 border rounded-2xl text-sm text-slate-900 font-semibold focus:outline-hidden focus:ring-2 focus:ring-[#1E3A5F] ${
                      errors.endTime ? 'border-rose-300 bg-rose-50' : 'border-slate-200'
                    }`}
                  />
                  {errors.endTime && (
                    <p className="text-xs text-rose-600 mt-1 font-semibold">{errors.endTime}</p>
                  )}
                </div>
              </div>

              {/* Registration Deadline */}
              <div className="pt-3 border-t border-slate-100">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Registration Deadline <span className="text-rose-500">*</span>
                </label>
                <input
                  type="date"
                  id="input-create-event-deadline"
                  value={registrationDeadline}
                  max={startDate}
                  onChange={(e) => setRegistrationDeadline(e.target.value)}
                  className={`w-full max-w-sm px-4 py-3 bg-slate-50 border rounded-2xl text-sm text-slate-900 font-semibold focus:outline-hidden focus:ring-2 focus:ring-[#1E3A5F] ${
                    errors.registrationDeadline ? 'border-rose-300 bg-rose-50' : 'border-slate-200'
                  }`}
                />
                <p className="text-[11px] text-slate-500 mt-1">
                  Registrations will automatically close after this date. Must be on or before the event start date.
                </p>
                {errors.registrationDeadline && (
                  <p className="text-xs text-rose-600 mt-1 font-semibold">{errors.registrationDeadline}</p>
                )}
              </div>
            </div>

            {/* SECTION 3: PARTICIPATION SECTION (Section 14) */}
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
                  <div className="relative">
                    <Users className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="number"
                      id="input-create-max-participants"
                      min={1}
                      max={2000}
                      value={maxParticipants}
                      onChange={(e) => setMaxParticipants(parseInt(e.target.value) || 0)}
                      className={`w-full pl-10 pr-4 py-3 bg-slate-50 border rounded-2xl text-sm text-slate-900 font-bold focus:outline-hidden focus:ring-2 focus:ring-[#1E3A5F] ${
                        errors.maxParticipants ? 'border-rose-300 bg-rose-50' : 'border-slate-200'
                      }`}
                    />
                  </div>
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
                    id="select-create-eligibility"
                    value={eligibility}
                    onChange={(e) => setEligibility(e.target.value as EventEligibility)}
                    className={`w-full px-4 py-3 bg-slate-50 border rounded-2xl text-sm text-slate-900 font-semibold focus:outline-hidden focus:ring-2 focus:ring-[#1E3A5F] ${
                      errors.eligibility ? 'border-rose-300 bg-rose-50' : 'border-slate-200'
                    }`}
                  >
                    <option value="ALL_STUDENTS">All Students</option>
                    <option value="NCC_ONLY">NCC Only</option>
                    <option value="NSS_ONLY">NSS Only</option>
                  </select>
                  {errors.eligibility && (
                    <p className="text-xs text-rose-600 mt-1 font-semibold">{errors.eligibility}</p>
                  )}
                </div>

                {/* Volunteer Hours * */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Volunteer Hours <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Award className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="number"
                      id="input-create-volunteer-hours"
                      min={1}
                      max={120}
                      value={volunteerHours}
                      onChange={(e) => setVolunteerHours(parseInt(e.target.value) || 0)}
                      className={`w-full pl-10 pr-4 py-3 bg-slate-50 border rounded-2xl text-sm text-slate-900 font-bold focus:outline-hidden focus:ring-2 focus:ring-[#1E3A5F] ${
                        errors.volunteerHours ? 'border-rose-300 bg-rose-50' : 'border-slate-200'
                      }`}
                    />
                  </div>
                  {errors.volunteerHours && (
                    <p className="text-xs text-rose-600 mt-1 font-semibold">{errors.volunteerHours}</p>
                  )}
                </div>
              </div>

              {/* Certificate Available? Yes / No (Section 14) */}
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

              {/* Activity Highlights */}
              <div className="space-y-3 pt-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Activity Highlights &amp; Student Inclusions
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
                    placeholder="Add highlight (e.g. Refreshments provided, Certificate signed by ANO)..."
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

            {/* Action Buttons: [ Save Draft ] and [ Publish Event ] (Section 16 & 17) */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => navigateToOfficerEventsList(orgCode)}
                className="w-full sm:w-auto px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-all cursor-pointer"
              >
                Discard &amp; Return
              </button>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                {/* [ Save Draft ] Button (Section 16) */}
                <button
                  type="button"
                  id="btn-save-draft"
                  disabled={isSubmitting}
                  onClick={handleSaveDraft}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-3 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs rounded-xl transition-all cursor-pointer disabled:opacity-50"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Draft</span>
                </button>

                {/* [ Publish Event ] Button (Section 17) */}
                <button
                  type="button"
                  id="btn-publish-event"
                  disabled={isSubmitting}
                  onClick={handlePublishClick}
                  className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3 font-bold text-xs text-white rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer disabled:opacity-50 ${
                    isNcc ? 'bg-[#1E3A5F] hover:bg-[#152a45]' : 'bg-[#2E7D32] hover:bg-[#205723]'
                  }`}
                >
                  <Send className="w-4 h-4" />
                  <span>Publish Event</span>
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Right Column: Live Form Preview Panel (Section 15) */}
        {showLivePreview && (
          <div className="lg:col-span-5 sticky top-6 space-y-4">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                Live Dynamic Card Preview
              </span>
              <span className="text-[11px] text-slate-400">Updates as you type</span>
            </div>

            <EventLivePreviewCard
              organization={orgCode}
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
              status="DRAFT PREVIEW"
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

            <div className="bg-slate-50 rounded-2xl p-4 text-xs space-y-1.5 border border-slate-100">
              <div className="font-bold text-slate-900 truncate">
                {title.trim()}
              </div>
              <div className="text-slate-500 flex items-center gap-2">
                <span>{startDate}</span>
                <span>•</span>
                <span>{maxParticipants} seats</span>
                <span>•</span>
                <span>{volunteerHours} hours</span>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                id="btn-cancel-publish-modal"
                onClick={() => setShowPublishModal(false)}
                className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                id="btn-confirm-publish-modal"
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
    </div>
  );
};
