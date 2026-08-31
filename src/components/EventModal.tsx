import React, { useState } from 'react';
import { 
  X, 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  Award, 
  CheckCircle2, 
  QrCode, 
  ShieldCheck, 
  UserCheck, 
  Download,
  AlertCircle,
  Share2
} from 'lucide-react';
import { ActivityEvent } from '../types';

interface EventModalProps {
  event: ActivityEvent | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirmRegistration: (event: ActivityEvent) => void;
}

export const EventModal: React.FC<EventModalProps> = ({
  event,
  isOpen,
  onClose,
  onConfirmRegistration,
}) => {
  const [registered, setRegistered] = useState(false);
  const [studentRoll, setStudentRoll] = useState('2023-CS-0412');
  const [studentName, setStudentName] = useState('Kashish Goyal');
  const [studentEmail, setStudentEmail] = useState('kashishgoyal652@gmail.com');
  const [dietaryOrMedical, setDietaryOrMedical] = useState('None');
  const [loading, setLoading] = useState(false);

  if (!isOpen || !event) return null;

  const isNss = event.organization === 'NSS';

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setRegistered(true);
      onConfirmRegistration(event);
    }, 500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/90 text-slate-600 hover:text-slate-900 hover:bg-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Top Banner */}
        <div className="relative h-48 w-full bg-slate-800">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/40 to-transparent"></div>
          
          <div className="absolute bottom-4 left-6 right-6 text-white">
            <div className="flex items-center gap-2 mb-1.5">
              <span
                className={`px-2.5 py-0.5 rounded text-xs font-bold uppercase tracking-wider ${
                  isNss ? 'bg-[#2E7D32]' : 'bg-[#1E3A5F]'
                }`}
              >
                {event.organization} Wing
              </span>
              <span className="text-xs bg-white/20 backdrop-blur-xs px-2 py-0.5 rounded text-slate-100 font-medium">
                {event.category}
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight">
              {event.title}
            </h2>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8 space-y-6">
          
          {registered ? (
            /* Registration Success View */
            <div className="text-center py-4 space-y-5 animate-in zoom-in-95 duration-200">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-[#2E7D32] mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <h3 className="font-display text-2xl font-extrabold text-slate-900">
                  Registration Confirmed!
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  You are officially enrolled for <strong>{event.title}</strong>.
                </p>
              </div>

              {/* Digital Pass Ticket Mockup */}
              <div className="p-5 bg-slate-50 border-2 border-dashed border-slate-300 rounded-xl max-w-md mx-auto text-left space-y-3">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Student Pass</span>
                    <span className="text-sm font-bold text-slate-900">{studentName} ({studentRoll})</span>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#1E3A5F] bg-blue-50 px-2 py-0.5 rounded">
                    PASS #2026-NSS-084
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div className="space-y-1 text-xs text-slate-600">
                    <p><strong>Date:</strong> {event.date}</p>
                    <p><strong>Time:</strong> {event.time}</p>
                    <p><strong>Venue:</strong> {event.venue}</p>
                    <p><strong>Coordinator:</strong> {event.coordinator.name}</p>
                  </div>

                  <div className="p-2 bg-white border border-slate-200 rounded shrink-0 text-center">
                    <QrCode className="w-14 h-14 text-slate-900 mx-auto" />
                    <span className="text-[9px] font-mono text-slate-400 block mt-0.5">Scan at Venue</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 text-sm font-bold text-white bg-[#1E3A5F] hover:bg-[#152a45] rounded-xl transition-colors cursor-pointer"
                >
                  Done & Return to Homepage
                </button>
              </div>
            </div>
          ) : (
            /* Normal Event Details & Registration Form */
            <div className="space-y-6">
              
              {/* Event Metadata Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                <div>
                  <span className="text-slate-400 block font-medium">Date & Schedule</span>
                  <span className="font-bold text-slate-900">{event.date}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-medium">Timing</span>
                  <span className="font-bold text-slate-900">{event.time}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-medium">Service Credits</span>
                  <span className="font-bold text-[#2E7D32]">{event.hoursCredited} Hours Credit</span>
                </div>
                <div className="col-span-2 sm:col-span-3 pt-2 border-t border-slate-200/80">
                  <span className="text-slate-400 block font-medium">Reporting Location</span>
                  <span className="font-bold text-slate-900">{event.venue}</span>
                </div>
              </div>

              {/* Description & Highlights */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                  About This Activity
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {event.description}
                </p>

                <div className="space-y-2 pt-2">
                  <span className="text-xs font-bold text-slate-700 block">Activity Highlights:</span>
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {event.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Coordinator Information */}
              <div className="p-3.5 bg-blue-50/60 border border-blue-100 rounded-xl flex items-center justify-between text-xs">
                <div>
                  <span className="text-blue-800 font-bold block">Officer in Charge:</span>
                  <span className="text-slate-900 font-semibold">{event.coordinator.name}</span>
                  <span className="text-slate-500 block">{event.coordinator.designation} • {event.coordinator.unit}</span>
                </div>
                <span className="text-[11px] font-semibold text-[#1E3A5F] bg-white px-2.5 py-1 rounded border border-blue-200">
                  Official Unit Event
                </span>
              </div>

              {/* Instant Registration Form */}
              <form onSubmit={handleRegisterSubmit} className="pt-4 border-t border-slate-200 space-y-4">
                <h4 className="text-sm font-bold text-slate-900">
                  Student Quick Registration
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="block text-slate-600 font-medium mb-1">Student Full Name</label>
                    <input
                      type="text"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      required
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-medium focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-600 font-medium mb-1">University Roll Number</label>
                    <input
                      type="text"
                      value={studentRoll}
                      onChange={(e) => setStudentRoll(e.target.value)}
                      required
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-mono focus:bg-white"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-slate-500">
                    Capacity: <strong>{event.registeredCount}/{event.maxCapacity}</strong> registered
                  </span>

                  <button
                    type="submit"
                    disabled={loading}
                    className={`px-6 py-3 text-sm font-bold text-white rounded-xl shadow-md transition-all cursor-pointer ${
                      isNss
                        ? 'bg-[#2E7D32] hover:bg-[#236327]'
                        : 'bg-[#1E3A5F] hover:bg-[#152a45]'
                    }`}
                  >
                    {loading ? 'Processing Registration...' : 'Confirm Registration & Generate QR'}
                  </button>
                </div>
              </form>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
