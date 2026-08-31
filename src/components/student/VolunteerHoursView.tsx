import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Clock,
  Award,
  Calendar,
  CheckCircle2,
  TrendingUp,
  ShieldAlert,
  BarChart3,
  Layers,
  Sparkles,
} from 'lucide-react';

export const VolunteerHoursView: React.FC = () => {
  const { currentUser, attendanceRecords } = useApp();

  const presentRecords = attendanceRecords.filter((a) => a.status === 'Present');
  const totalHours = presentRecords.reduce((s, a) => s + (a.hoursAwarded || 0), 0);
  const nssHours = presentRecords
    .filter((a) => a.organization === 'NSS')
    .reduce((s, a) => s + (a.hoursAwarded || 0), 0);
  const nccHours = presentRecords
    .filter((a) => a.organization === 'NCC')
    .reduce((s, a) => s + (a.hoursAwarded || 0), 0);

  // Monthly stats for chart
  const monthlyData = [
    { month: 'Jan', ncc: 8, nss: 6 },
    { month: 'Feb', ncc: 6, nss: 10 },
    { month: 'Mar', ncc: 4, nss: 8 },
    { month: 'Apr', ncc: 0, nss: 12 },
    { month: 'May', ncc: 6, nss: 4 },
    { month: 'Jun', ncc: 0, nss: 0 },
    { month: 'Jul', ncc: 4, nss: 6 },
    { month: 'Aug', ncc: 4, nss: 6 },
  ];

  const maxMonthHours = 16;

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Volunteer Hours Ledger
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Verified institutional community and cadet service records for academic credits.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-200 text-xs font-bold text-emerald-800 self-start sm:self-auto">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Degree Requirement: 60h Completed</span>
        </div>
      </div>

      {/* 1. TOP METRIC CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
            Total Service Hours
          </span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-display text-3xl font-black text-slate-900">{totalHours}</span>
            <span className="text-xs font-bold text-slate-400">Hours</span>
          </div>
          <span className="text-[11px] text-emerald-600 font-semibold mt-1 block">
            140% of target met
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider block">
            NSS Community Hours
          </span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-display text-3xl font-black text-[#2E7D32]">{nssHours}</span>
            <span className="text-xs font-bold text-slate-400">Hours</span>
          </div>
          <span className="text-[11px] text-slate-500 mt-1 block">Health, ecology &amp; literacy</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-xs font-bold text-blue-800 uppercase tracking-wider block">
            NCC Cadet Hours
          </span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-display text-3xl font-black text-[#1E3A5F]">{nccHours}</span>
            <span className="text-xs font-bold text-slate-400">Hours</span>
          </div>
          <span className="text-[11px] text-slate-500 mt-1 block">Drills, camps &amp; leadership</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-xs font-bold text-purple-700 uppercase tracking-wider block">
            Completed Drives
          </span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-display text-3xl font-black text-purple-900">
              {presentRecords.length}
            </span>
            <span className="text-xs font-bold text-slate-400">Drives</span>
          </div>
          <span className="text-[11px] text-purple-600 font-semibold mt-1 block">
            All attendance verified
          </span>
        </div>

      </div>

      {/* 2. MONTHLY ACCRUAL CHART & SPLIT RATIO */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Visual Monthly Progress Chart */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-base font-bold text-slate-900">
                Monthly Service Hours Accrual (2026)
              </h3>
              <p className="text-xs text-slate-500">
                Visual accumulation of service hours logged per semester term.
              </p>
            </div>
            
            <div className="flex items-center gap-3 text-xs font-semibold">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-[#2E7D32]"></span>
                <span>NSS</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-[#1E3A5F]"></span>
                <span>NCC</span>
              </div>
            </div>
          </div>

          {/* SVG Bar Chart Visualization */}
          <div className="pt-6 pb-2">
            <div className="grid grid-cols-8 gap-2 sm:gap-4 items-end h-48 border-b border-slate-200 px-2">
              {monthlyData.map((d, i) => {
                const totalH = d.ncc + d.nss;
                const nssHeight = (d.nss / maxMonthHours) * 100;
                const nccHeight = (d.ncc / maxMonthHours) * 100;

                return (
                  <div key={i} className="flex flex-col items-center gap-2 h-full justify-end group">
                    <span className="text-[10px] font-bold text-slate-500 group-hover:text-slate-900 transition-colors">
                      {totalH > 0 ? `${totalH}h` : '—'}
                    </span>
                    <div className="w-full max-w-[28px] bg-slate-100 rounded-t-lg overflow-hidden flex flex-col justify-end h-36">
                      <div
                        className="w-full bg-[#1E3A5F] transition-all duration-500"
                        style={{ height: `${nccHeight}%` }}
                        title={`NCC: ${d.ncc}h`}
                      ></div>
                      <div
                        className="w-full bg-[#2E7D32] transition-all duration-500"
                        style={{ height: `${nssHeight}%` }}
                        title={`NSS: ${d.nss}h`}
                      ></div>
                    </div>
                    <span className="text-[11px] font-bold text-slate-600">{d.month}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Hour Breakdown & Verification Stamp */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-5 flex flex-col justify-between">
          <div>
            <h3 className="font-display text-base font-bold text-slate-900">
              Institutional Credit Split
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Breakdown by registered volunteer wing.
            </p>

            <div className="mt-5 space-y-3 text-xs">
              <div>
                <div className="flex justify-between font-bold text-slate-700 mb-1">
                  <span>NSS Community Service</span>
                  <span>{nssHours} hrs (62%)</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-[#2E7D32] rounded-full" style={{ width: '62%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between font-bold text-slate-700 mb-1">
                  <span>NCC Cadet Drill &amp; Training</span>
                  <span>{nccHours} hrs (38%)</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-[#1E3A5F] rounded-full" style={{ width: '38%' }}></div>
                </div>
              </div>
            </div>

            <div className="mt-6 p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80 text-xs text-slate-600 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-slate-800">
                <ShieldAlert className="w-4 h-4 text-[#1E3A5F]" />
                <span>Academic Integrity Policy</span>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Volunteer hours are cryptographically sealed upon verified attendance. No manual adjustments are permitted without Program Officer authorization.
              </p>
            </div>
          </div>

          <div className="text-[11px] text-slate-400 text-center font-mono">
            Ledger Hash: CS-VOL-84-ITM2023CS0412
          </div>
        </div>

      </div>

      {/* 3. DETAILED ACTIVITY HOURS LEDGER TABLE */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-200 bg-slate-50/50">
          <h3 className="font-display text-base font-bold text-slate-900">
            Verified Service Ledger History
          </h3>
          <p className="text-xs text-slate-500">
            Itemized record of completed activities contributing to your service transcripts.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200 text-[10px]">
              <tr>
                <th className="py-3 px-6">Event Title</th>
                <th className="py-3 px-4">Wing</th>
                <th className="py-3 px-4">Date Completed</th>
                <th className="py-3 px-4">Check-in Timestamp</th>
                <th className="py-3 px-6 text-right">Awarded Hours</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {presentRecords.map((rec) => (
                <tr key={rec.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-6 font-bold text-slate-900">{rec.eventTitle}</td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${
                        rec.organization === 'NSS'
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-blue-50 text-[#1E3A5F] border border-blue-200'
                      }`}
                    >
                      {rec.organization}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">{rec.date}</td>
                  <td className="py-3.5 px-4 text-slate-500 font-mono">{rec.checkInTime}</td>
                  <td className="py-3.5 px-6 text-right font-black text-emerald-700">
                    +{rec.hoursAwarded} hrs
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
