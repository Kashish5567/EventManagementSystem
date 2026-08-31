import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Award,
  Download,
  Printer,
  ShieldCheck,
  Search,
  CheckCircle2,
  Plus,
  FileCheck,
  Users,
} from 'lucide-react';
import { DigitalCertificate } from '../../types';
import { CertificateModal } from '../modals/CertificateModal';

export const CoordinatorCertificatesView: React.FC = () => {
  const { certificates, currentRole, issueCertificate, addToast } = useApp();

  const isNcc = currentRole === 'NCC_COORDINATOR';
  const orgFilter = isNcc ? 'NCC' : currentRole === 'NSS_COORDINATOR' ? 'NSS' : 'ALL';

  const wingCertificates = certificates.filter((c) =>
    orgFilter === 'ALL' ? true : c.organization === orgFilter
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCert, setSelectedCert] = useState<DigitalCertificate | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleBulkIssue = () => {
    addToast(
      'success',
      'Batch Certificates Generated',
      `42 digital certificates have been sealed and distributed to attendees.`
    );
  };

  const filteredCerts = wingCertificates.filter(
    (c) =>
      c.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.studentEnrollment.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.eventTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.certificateId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {orgFilter} Certificates Registry
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Cryptographically sealed and signed e-certificates issued for {orgFilter} drives.
          </p>
        </div>

        <button
          onClick={handleBulkIssue}
          className="self-start sm:self-auto px-4 py-2.5 bg-[#1E3A5F] hover:bg-[#152a45] text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center gap-2"
        >
          <FileCheck className="w-4 h-4 text-amber-300" />
          <span>Batch Generate Attendee Certificates</span>
        </button>
      </div>

      {/* 1. REGISTRY TABLE */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        
        <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/50">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by student name, roll no, event, certificate ID..."
              className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]"
            />
          </div>

          <span className="text-xs font-semibold text-slate-500">
            Total {filteredCerts.length} Certificates
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200 text-[10px]">
              <tr>
                <th className="py-3 px-6">Certificate ID</th>
                <th className="py-3 px-4">Recipient Cadet</th>
                <th className="py-3 px-4">Event Title</th>
                <th className="py-3 px-4">Issue Date</th>
                <th className="py-3 px-4">Hours</th>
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

                  <td className="py-3.5 px-4 text-slate-700 font-medium">
                    {cert.eventTitle}
                  </td>

                  <td className="py-3.5 px-4 text-slate-600">{cert.issueDate}</td>

                  <td className="py-3.5 px-4 font-bold text-emerald-700">
                    +{cert.hoursAwarded} hrs
                  </td>

                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${
                        cert.status === 'VALID'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {cert.status}
                    </span>
                  </td>

                  <td className="py-3.5 px-6 text-right">
                    <button
                      onClick={() => {
                        setSelectedCert(cert);
                        setIsModalOpen(true);
                      }}
                      className="px-3 py-1 bg-slate-100 hover:bg-[#1E3A5F] hover:text-white rounded-lg text-slate-800 font-bold text-xs transition-colors cursor-pointer"
                    >
                      View &amp; Print
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

      {/* Modal */}
      <CertificateModal
        certificate={selectedCert}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

    </div>
  );
};
