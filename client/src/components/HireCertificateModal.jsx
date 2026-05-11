import { useState } from 'react';
import { generateCertificate } from '../utils/generateCertificate.js';
import toast from 'react-hot-toast';

export default function HireCertificateModal({ candidate, job, onClose, onHireComplete }) {
  const [done, setDone] = useState(false);
  const [certId] = useState(() => Math.random().toString(36).slice(2, 10).toUpperCase());

  const date = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

  const handleHire = () => {
    setDone(true);
    onHireComplete?.();
    toast.success(`${candidate.name} has been hired! Job closed.`);
  };

  const handleDownloadCert = () => {
    generateCertificate({
      candidateName: candidate.name,
      companyName: job.company,
      jobTitle: job.title,
      date,
      serialNumber: certId,
    });
    toast.success('Certificate downloaded!');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-md card border border-white/20 shadow-2xl">

        {!done ? (
          <>
            <div className="text-center mb-5">
              <div className="text-4xl mb-2">🎯</div>
              <h2 className="text-xl font-bold text-white">Confirm Hire</h2>
              <p className="text-gray-400 text-sm mt-1">This action will close the job listing and notify the candidate.</p>
            </div>

            <div className="p-4 bg-white/5 rounded-xl mb-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Candidate</span>
                <span className="text-white font-semibold">{candidate.name}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Position</span>
                <span className="text-white font-semibold">{job.title}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Company</span>
                <span className="text-white font-semibold">{job.company}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Date</span>
                <span className="text-white font-semibold">{date}</span>
              </div>
            </div>

            <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl mb-4 text-sm text-amber-300">
              <p className="font-semibold mb-1">✅ On Hire Confirmation:</p>
              <ul className="text-xs space-y-0.5 text-amber-200">
                <li>• Job status changes to "Closed"</li>
                <li>• Candidate application marked "Hired"</li>
                <li>• CareerConnect Certificate generated for candidate</li>
                <li>• 5% transaction fee recorded as platform revenue</li>
                <li>• Company hire count incremented</li>
              </ul>
            </div>

            <div className="flex gap-3">
              <button onClick={handleHire} className="btn-accent flex-1 justify-center" id="confirm-hire-btn">
                ✅ Confirm Hire
              </button>
              <button onClick={onClose} className="btn-secondary">Cancel</button>
            </div>
          </>
        ) : (
          /* Success state */
          <div className="text-center">
            <div className="text-5xl mb-3 animate-bounce">🎉</div>
            <h2 className="text-2xl font-bold text-white mb-1">Hire Confirmed!</h2>
            <p className="text-gray-400 text-sm mb-4">{candidate.name} has been successfully hired as <strong className="text-white">{job.title}</strong> at {job.company}.</p>

            <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl mb-4 space-y-2 text-sm text-left">
              <div className="flex justify-between">
                <span className="text-gray-400">Job Status</span>
                <span className="badge badge-red">Closed</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Candidate Status</span>
                <span className="badge badge-green">Hired ✓</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Certificate ID</span>
                <span className="text-white font-mono text-xs">CC-HIRE-{certId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Transaction Fee (5%)</span>
                <span className="text-accent-400 font-semibold">
                  ₹{((job.salary || job.stipend * 12 || 300000) * 0.05).toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <div className="flex gap-3">
              <button onClick={handleDownloadCert} className="btn-primary flex-1 justify-center" id="download-cert-btn">
                📄 Download Certificate PDF
              </button>
              <button onClick={onClose} className="btn-secondary">Close</button>
            </div>
            <p className="text-gray-500 text-xs mt-2">Certificate also sent to candidate's registered email (mock)</p>
          </div>
        )}
      </div>
    </div>
  );
}
