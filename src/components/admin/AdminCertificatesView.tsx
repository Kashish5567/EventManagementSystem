import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Award,
  Search,
  Filter,
  ShieldCheck,
  AlertTriangle,
  FileSpreadsheet,
  Download,
  Trash2,
  RotateCcw,
} from 'lucide-react';
import { DigitalCertificate } from '../../types';
import { CertificateModal } from '../modals/CertificateModal';
import { RevokeCertificateModal } from '../modals/RevokeCertificateModal';

export const AdminCertificatesView: React.FC = () => {
  const { certificates, addToast } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'VALID' | 'REVOKED'>('ALL');
  const [selectedCert, setSelectedCert] = useState<DigitalCertificate | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isRevokeModalOpen, setIsRevokeModalOpen] = useState(false);

  const filteredCerts = certificates.filter((c) => {
    const matchesStatus = statusFilter === 'ALL' || c.status === statusFilter;
    const matchesSearch =
      c.certificateId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.studentEnrollment.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.eventTitle.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Central Certificate Authority
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Institutional cryptographic repository of all issued, verified, and revoked e-Certificates.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-purple-50 px-4 py-2 rounded-xl border border-purple-200 text-xs font-bold text-purple-900 self-start sm:self-auto">
          <Award className="w-4 h-4 text-purple-700" />
          <span>1,180 Total Issued to Date</span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search certificate ID, student name, roll no, event..."
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]"
          />
        </div>

        <div className="flex items-center gap-2 text-xs font-bold">
          {(['ALL', 'VALID', 'REVOKED'] as const).map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                statusFilter === st
                  ? 'bg-[#1E3A5F] text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200 text-[10px]">
              <tr>
                <th className="py-3 px-6">Certificate ID</th>
                <th className="py-3 px-4">Student &amp; Roll No</th>
                <th className="py-3 px-4">Event &amp; Wing</th>
                <th className="py-3 px-4">Issue Date</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredCerts.map((cert) => (
                <tr key={cert.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-6 font-mono font-bold text-[#1E3A5F]">
                    {cert.certificateId}
                  </td>

                  <td className="py-3.5 px-4">
                    <div className="font-bold text-slate-900">{cert.studentName}</div>
                    <div className="text-[11px] text-slate-500 font-mono">
                      {cert.studentEnrollment}
                    </div>
                  </td>

                  <td className="py-3.5 px-4">
                    <div className="font-semibold text-slate-800">{cert.eventTitle}</div>
                    <div className="text-[10px] text-slate-500">{cert.organization} Wing</div>
                  </td>

                  <td className="py-3.5 px-4 text-slate-600">{cert.issueDate}</td>

                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                        cert.status === 'VALID'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {cert.status}
                    </span>
                  </td>

                  <td className="py-3.5 px-6 text-right space-x-2">
                    <button
                      onClick={() => {
                        setSelectedCert(cert);
                        setIsViewModalOpen(true);
                      }}
                      className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg font-bold text-[11px] cursor-pointer"
                    >
                      View &amp; Print
                    </button>

                    {cert.status === 'VALID' && (
                      <button
                        onClick={() => {
                          setSelectedCert(cert);
                          setIsRevokeModalOpen(true);
                        }}
                        className="px-2.5 py-1 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-lg font-bold text-[11px] cursor-pointer"
                      >
                        Revoke
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modals */}
      <CertificateModal
        certificate={selectedCert}
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
      />

      <RevokeCertificateModal
        certificate={selectedCert}
        isOpen={isRevokeModalOpen}
        onClose={() => setIsRevokeModalOpen(false)}
      />

    </div>
  );
};
