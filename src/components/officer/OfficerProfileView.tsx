import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  User,
  Mail,
  Phone,
  Building,
  Shield,
  HeartHandshake,
  CheckCircle2,
  Award,
  Lock,
  Save,
  Key,
  ShieldCheck,
  Camera,
  AlertCircle,
  FileText,
} from 'lucide-react';

export const OfficerProfileView: React.FC = () => {
  const {
    currentUser,
    currentRole,
    updateActiveOfficerProfile,
    addToast,
  } = useApp();

  const isNcc = currentRole === 'NCC_OFFICER';
  const officerProfile = currentUser.officerProfile;

  const [fullName, setFullName] = useState(currentUser.name || '');
  const [mobile, setMobile] = useState(currentUser.phone || '');
  const [designation, setDesignation] = useState(officerProfile?.designation || (isNcc ? 'Associate NCC Officer (ANO)' : 'NSS Programme Officer'));
  const [department, setDepartment] = useState(officerProfile?.department || (isNcc ? 'Physical Education & Sports' : 'Humanities & Social Sciences'));
  const [profilePhoto, setProfilePhoto] = useState(
    currentUser.avatar ||
    (isNcc
      ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'
      : 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80')
  );

  const [isSaved, setIsSaved] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateActiveOfficerProfile({
      full_name: fullName,
      mobile: mobile,
      designation: designation,
      department: department,
      profile_photo: profilePhoto,
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const photoPresets = [
    {
      label: 'Officer 1',
      url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    },
    {
      label: 'Officer 2',
      url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    },
    {
      label: 'Officer 3',
      url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    },
    {
      label: 'Officer 4',
      url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Profile Header Card */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center gap-6">
        <div className="relative group shrink-0">
          <img
            src={profilePhoto}
            alt={fullName}
            className="w-24 h-24 rounded-3xl object-cover border-2 border-slate-200 shadow-sm"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-2 -right-2 p-1.5 rounded-xl bg-[#1E3A5F] text-white shadow-md">
            {isNcc ? <Shield className="w-4 h-4 text-amber-300" /> : <HeartHandshake className="w-4 h-4 text-emerald-300" />}
          </div>
        </div>

        <div className="space-y-1 text-center sm:text-left flex-1 min-w-0">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <h1 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 truncate">
              {fullName}
            </h1>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                isNcc
                  ? 'bg-amber-100 text-amber-900 border border-amber-300'
                  : 'bg-emerald-100 text-emerald-900 border border-emerald-300'
              }`}
            >
              {isNcc ? 'NCC In-Charge (ANO)' : 'NSS Programme Officer'}
            </span>
          </div>

          <p className="text-xs text-slate-500 font-medium">
            {designation} • {department}
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-slate-600">
            <span className="flex items-center gap-1 font-mono text-[11px] bg-slate-100 px-2 py-1 rounded-lg">
              <Key className="w-3.5 h-3.5 text-slate-400" />
              <span>EMP ID: {officerProfile?.employee_id || (isNcc ? 'NCC-EMP-001' : 'NSS-EMP-002')}</span>
            </span>
            <span className="flex items-center gap-1 text-emerald-700 font-bold">
              <CheckCircle2 className="w-4 h-4" />
              <span>Commission Verified</span>
            </span>
          </div>
        </div>
      </div>

      {/* Edit Profile Form */}
      <form onSubmit={handleSaveProfile} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h2 className="font-display text-base font-extrabold text-slate-900">
              Officer Credentials &amp; Contact Details
            </h2>
            <p className="text-xs text-slate-500">
              Maintain your official details displayed on event circulars and digital certificates
            </p>
          </div>
          {isSaved && (
            <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full flex items-center gap-1 animate-in fade-in">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Saved Successfully</span>
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Full Name */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Officer Full Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]"
              />
            </div>
          </div>

          {/* Official Email (Read only) */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Official Email Address <span className="text-[10px] text-slate-400 font-normal">(System Locked)</span>
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                disabled
                value={currentUser.email}
                className="w-full pl-9 pr-3 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-500 cursor-not-allowed font-mono"
              />
            </div>
          </div>

          {/* Mobile Phone */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Official Contact Number
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="tel"
                required
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="10-digit mobile number"
                className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]"
              />
            </div>
          </div>

          {/* Employee ID (Read only) */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              College Employee ID <span className="text-[10px] text-slate-400 font-normal">(System Assigned)</span>
            </label>
            <div className="relative">
              <FileText className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                disabled
                value={officerProfile?.employee_id || (isNcc ? 'NCC-EMP-001' : 'NSS-EMP-002')}
                className="w-full pl-9 pr-3 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-500 cursor-not-allowed font-mono"
              />
            </div>
          </div>

          {/* Designation */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Official Designation
            </label>
            <input
              type="text"
              required
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]"
            />
          </div>

          {/* Department */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Academic Department
            </label>
            <div className="relative">
              <Building className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]"
              />
            </div>
          </div>
        </div>

        {/* Profile Photo Selector */}
        <div className="space-y-2 pt-2 border-t border-slate-100">
          <label className="block text-xs font-bold text-slate-700">
            Profile Photo Avatar
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {photoPresets.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => setProfilePhoto(preset.url)}
                className={`p-2 rounded-2xl border text-left flex items-center gap-2.5 transition-all cursor-pointer ${
                  profilePhoto === preset.url
                    ? 'border-[#1E3A5F] bg-blue-50/60 ring-2 ring-[#1E3A5F]/20'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <img
                  src={preset.url}
                  alt={preset.label}
                  className="w-10 h-10 rounded-xl object-cover shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="text-xs font-bold text-slate-700">{preset.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Save Button */}
        <div className="pt-4 flex justify-end">
          <button
            type="submit"
            className="px-6 py-3 bg-[#1E3A5F] hover:bg-[#152a45] text-white font-bold rounded-xl shadow-sm transition-all flex items-center gap-2 text-xs sm:text-sm cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save Profile Updates</span>
          </button>
        </div>
      </form>

      {/* Security & Authentication Info */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-600" />
          <h3 className="font-display text-sm font-extrabold text-slate-900">
            Officer Security &amp; Access Controls
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-1">
            <span className="text-slate-500 font-semibold block">Two-Step Verification (OTP)</span>
            <span className="font-bold text-emerald-700 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Active on every login</span>
            </span>
          </div>

          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-1">
            <span className="text-slate-500 font-semibold block">Organization Isolation</span>
            <span className="font-bold text-blue-700 flex items-center gap-1">
              <Shield className="w-3.5 h-3.5" />
              <span>Strict {isNcc ? 'NCC Battalion' : 'NSS Cell'} Realm</span>
            </span>
          </div>

          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-1">
            <span className="text-slate-500 font-semibold block">Digital Certificate Authority</span>
            <span className="font-bold text-purple-700 flex items-center gap-1">
              <Award className="w-3.5 h-3.5" />
              <span>Authorized Signatory</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
