import React, { useState } from 'react';
import { CertificateItem } from '../../types';
import { Award, Eye, Download, Share2, X, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';

interface CertificatesSectionProps {
  userName: string;
  totalKg: number;
}

export const CertificatesSection: React.FC<CertificatesSectionProps> = ({
  userName,
  totalKg,
}) => {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const [copiedNotification, setCopiedNotification] = useState(false);

  const certificates: CertificateItem[] = [
    {
      id: 'cert-1',
      certificateId: 'KC-CERT-1024',
      title: 'Certificate of Responsible Recycling',
      recipientName: userName,
      achievementText: 'for actively diverting and responsibly channelising 50 kg of recyclable dry waste to certified circular economy recyclers.',
      wasteQuantityKg: 50,
      date: '11 September 2026',
      category: 'Municipal Dry Waste & Plastics',
      signatureName: 'Dr. Vivek Mehra',
      signatureTitle: 'Director, Smart India Hackathon Sustainability Initiative',
    },
    {
      id: 'cert-2',
      certificateId: 'KC-CERT-0915',
      title: 'E-Waste Stewardship Citation',
      recipientName: userName,
      achievementText: 'for safe segregation and formal disposal of hazardous electronics and circuit components.',
      wasteQuantityKg: 5.5,
      date: '28 August 2026',
      category: 'Certified Electronic Waste',
      signatureName: 'Dr. Vivek Mehra',
      signatureTitle: 'Director, KabadiConnect SIH Initiative',
    },
    {
      id: 'cert-3',
      certificateId: 'KC-CERT-0820',
      title: 'Zero-Waste Pioneer Milestone',
      recipientName: userName,
      achievementText: 'for completing 15+ verified doorstep scrap pickups with calibrated digital scales.',
      wasteQuantityKg: 25,
      date: '15 August 2026',
      category: 'Community Recycling Impact',
      signatureName: 'Er. Rajesh Soni',
      signatureTitle: 'Chief Verification Officer, KabadiConnect',
    },
  ];

  const handleDownload = (cert: CertificateItem) => {
    alert(`Downloading Official PDF: ${cert.certificateId}_${cert.title.replace(/\s+/g, '_')}.pdf\n\nVerified Digital Certificate signed with cryptographic SIH token.`);
  };

  const handleShare = (cert: CertificateItem) => {
    const text = `I just earned the "${cert.title}" on KabadiConnect for recycling ${cert.wasteQuantityKg} kg of waste! 🌱 Verify ID: ${cert.certificateId}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedNotification(true);
      setTimeout(() => setCopiedNotification(false), 3000);
    } else {
      alert(`Certificate Details Copied:\n${text}`);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/80 shadow-xs">
      <div className="flex items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center font-bold text-lg border border-teal-200">
            📜
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-black text-slate-900 font-['Outfit'] tracking-tight">
              My Certificates
            </h2>
            <p className="text-xs text-slate-500">
              Government-aligned verifiable environmental credentials
            </p>
          </div>
        </div>

        <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
          {certificates.length} Verified Credentials
        </span>
      </div>

      {copiedNotification && (
        <div className="mb-4 p-2.5 bg-emerald-50 text-emerald-800 text-xs font-bold rounded-xl border border-emerald-200 text-center animate-in fade-in duration-200">
          ✓ Certificate details copied to clipboard for Instagram / LinkedIn!
        </div>
      )}

      {/* List of Certificate Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {certificates.map((cert) => (
          <div
            key={cert.id}
            className="p-4 rounded-2xl border border-slate-200 hover:border-emerald-300 bg-gradient-to-b from-white to-slate-50/50 flex flex-col justify-between space-y-4 hover:shadow-md transition"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  {cert.certificateId}
                </span>
                <span className="text-[11px] text-slate-400 font-medium">
                  {cert.date}
                </span>
              </div>

              <h3 className="font-extrabold text-sm text-slate-900 leading-snug">
                {cert.title}
              </h3>
              <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                {cert.achievementText}
              </p>

              <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-600">
                <span>Milestone:</span>
                <span className="text-emerald-700 font-extrabold">{cert.wasteQuantityKg} kg Diverted</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-3 gap-1.5 pt-2 border-t border-slate-100">
              <button
                onClick={() => setSelectedCert(cert)}
                className="py-1.5 px-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center justify-center gap-1 transition"
                title="View Certificate"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>View</span>
              </button>

              <button
                onClick={() => handleShare(cert)}
                className="py-1.5 px-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center justify-center gap-1 transition"
                title="Share Certificate"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share</span>
              </button>

              <button
                onClick={() => handleDownload(cert)}
                className="py-1.5 px-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1 transition"
                title="Download Certificate"
              >
                <Download className="w-3.5 h-3.5" />
                <span>PDF</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Full Certificate Preview Modal */}
      {selectedCert && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full border-4 border-amber-200/90 shadow-2xl p-6 sm:p-10 relative my-8 animate-in fade-in zoom-in-95 duration-150">
            {/* Close button */}
            <button
              onClick={() => setSelectedCert(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 transition z-20"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Elegant Certificate Border Design */}
            <div className="border-2 border-dashed border-emerald-600/30 p-5 sm:p-8 rounded-2xl relative text-center space-y-4">
              {/* Watermark seal in background */}
              <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
                <ShieldCheck className="w-72 h-72 text-emerald-900" />
              </div>

              {/* Organization Heading */}
              <div className="flex items-center justify-center gap-2">
                <Award className="w-7 h-7 text-amber-500" />
                <span className="text-xs font-black tracking-widest text-emerald-800 uppercase">
                  KabadiConnect • Smart India Hackathon 2026
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit'] uppercase tracking-tight">
                {selectedCert.title}
              </h2>

              <p className="text-xs text-slate-500 uppercase tracking-widest">
                This is proudly conferred upon
              </p>

              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-700 font-serif italic border-b-2 border-slate-200 pb-2 inline-block px-8">
                {selectedCert.recipientName}
              </div>

              <p className="text-xs sm:text-sm text-slate-700 max-w-lg mx-auto leading-relaxed pt-2">
                {selectedCert.achievementText}
              </p>

              <div className="bg-emerald-50 rounded-xl p-3 max-w-md mx-auto border border-emerald-100 flex items-center justify-around text-xs">
                <div>
                  <span className="text-slate-400 block text-[10px]">VERIFIED VOLUME</span>
                  <strong className="text-emerald-800 text-sm">{selectedCert.wasteQuantityKg} kg Recycled</strong>
                </div>
                <div className="h-6 w-px bg-emerald-200" />
                <div>
                  <span className="text-slate-400 block text-[10px]">CERTIFICATE ID</span>
                  <strong className="font-mono text-slate-800">{selectedCert.certificateId}</strong>
                </div>
              </div>

              {/* Signatures & Seal */}
              <div className="pt-6 grid grid-cols-2 gap-6 text-left border-t border-slate-100">
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Date of Issue</p>
                  <p className="text-xs font-semibold text-slate-700">{selectedCert.date}</p>
                  <div className="flex items-center gap-1 text-[10px] text-emerald-600 font-bold mt-1">
                    <CheckCircle2 className="w-3 h-3" /> Digitally Verified
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-serif italic text-sm text-slate-800 font-bold">Vivek Mehra</p>
                  <p className="text-[10px] text-slate-500 font-semibold">{selectedCert.signatureTitle}</p>
                  <p className="text-[9px] text-slate-400">Authorized Signatory</p>
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-end gap-3 pt-2">
              <button
                onClick={() => handleShare(selectedCert)}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50 transition flex items-center justify-center gap-1.5"
              >
                <Share2 className="w-4 h-4" />
                <span>Share Credential</span>
              </button>

              <button
                onClick={() => handleDownload(selectedCert)}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-sm"
              >
                <Download className="w-4 h-4" />
                <span>Download Official Certificate</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
