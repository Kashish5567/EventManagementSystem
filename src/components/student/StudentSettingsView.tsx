import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Settings,
  User,
  Shield,
  Bell,
  Key,
  CheckCircle2,
  Lock,
  Smartphone,
  Mail,
  Building2,
  Layers,
  Save,
} from 'lucide-react';

export const StudentSettingsView: React.FC = () => {
  const { authenticatedStudent, currentUser, addToast } = useApp();

  const student = authenticatedStudent || {
    id: currentUser.id || 'usr-student-001',
    full_name: currentUser.name || 'Kashish Goyal',
    email: currentUser.email || 'kashish.goyal@college.edu.in',
    mobile: currentUser.phone || '9876543210',
    enrollment_number: currentUser.enrollmentNo || 'ITM2023CS0501',
    course: 'B.Tech',
    branch: currentUser.branch || 'Computer Science & Engineering',
    year: currentUser.year || '3rd Year',
    semester: '6th Semester',
    section: currentUser.section || 'CS-A',
    organization: (currentUser.organization as any) || 'NSS',
  };

  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsReminders, setSmsReminders] = useState(true);
  const [eventAlerts, setEventAlerts] = useState(true);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('success', 'Preferences Saved', 'Your account notification and privacy settings were updated.');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Header */}
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight">
          Account Settings
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Manage your student profile preferences, notifications, and security protocols.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Form Options */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* 1. Notifications Preferences */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
              <Bell className="w-5 h-5 text-[#1E3A5F]" />
              <div>
                <h3 className="font-display font-bold text-sm text-slate-900">
                  Notification Channels
                </h3>
                <p className="text-xs text-slate-500">
                  Choose how you want to be notified of event approvals and certificate issuances.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <label className="flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer">
                <div>
                  <p className="text-xs font-bold text-slate-900">Email Notifications</p>
                  <p className="text-[11px] text-slate-500">Receive digital passes and certificate download links via college email.</p>
                </div>
                <input
                  type="checkbox"
                  checked={emailNotifications}
                  onChange={(e) => setEmailNotifications(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer">
                <div>
                  <p className="text-xs font-bold text-slate-900">SMS / OTP Reminders</p>
                  <p className="text-[11px] text-slate-500">Receive urgent event venue changes or reporting time updates.</p>
                </div>
                <input
                  type="checkbox"
                  checked={smsReminders}
                  onChange={(e) => setSmsReminders(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer">
                <div>
                  <p className="text-xs font-bold text-slate-900">New Activity Announcements</p>
                  <p className="text-[11px] text-slate-500">Get notified when new NCC or NSS service drives open for enrollment.</p>
                </div>
                <input
                  type="checkbox"
                  checked={eventAlerts}
                  onChange={(e) => setEventAlerts(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded cursor-pointer"
                />
              </label>
            </div>
          </div>

          {/* 2. Security & Two-Factor Authentication */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
              <Shield className="w-5 h-5 text-emerald-600" />
              <div>
                <h3 className="font-display font-bold text-sm text-slate-900">
                  Account Security
                </h3>
                <p className="text-xs text-slate-500">
                  Two-factor authentication (2FA) and cryptographic password integrity.
                </p>
              </div>
            </div>

            <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="text-xs">
                <p className="font-bold text-emerald-950">Email Two-Factor Authentication (2FA) is Active</p>
                <p className="text-emerald-800 mt-0.5 leading-relaxed">
                  Every login attempt triggers a 6-digit one-time passcode dispatched to your verified institutional email address ({student.email}).
                </p>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end">
            <button
              onClick={handleSaveSettings}
              className="px-6 py-2.5 bg-[#1E3A5F] hover:bg-[#152a45] text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>Save Preferences</span>
            </button>
          </div>

        </div>

        {/* Right 1 Col: Institutional Info */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
            <h4 className="font-display font-bold text-xs text-slate-900 uppercase tracking-wider">
              Institutional Affiliation
            </h4>

            <div className="space-y-2 text-xs">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">University / College</span>
                <span className="font-bold text-slate-800">Institute of Technology &amp; Management</span>
              </div>

              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Enrolled Wing</span>
                <span className="font-bold text-[#1E3A5F]">
                  {student.organization === 'NCC'
                    ? 'National Cadet Corps (NCC)'
                    : student.organization === 'NSS'
                    ? 'National Service Scheme (NSS)'
                    : 'General University Volunteer'}
                </span>
              </div>

              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Enrollment Number</span>
                <span className="font-bold font-mono text-slate-800">{student.enrollment_number}</span>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
