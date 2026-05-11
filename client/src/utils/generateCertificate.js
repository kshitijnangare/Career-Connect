import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

/**
 * generateCertificate – Generates a Certificate of Hire PDF using jsPDF.
 * @param {Object} data - { candidateName, companyName, jobTitle, date, serialNumber }
 * @returns void (triggers browser download)
 */
export function generateCertificate({ candidateName, companyName, jobTitle, date, serialNumber }) {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });

  const W = 297;
  const H = 210;

  // ── Background ────────────────────────────────────────────
  doc.setFillColor(10, 10, 30); // deep navy
  doc.rect(0, 0, W, H, 'F');

  // ── Border ────────────────────────────────────────────────
  doc.setDrawColor(99, 102, 241); // indigo-500
  doc.setLineWidth(2);
  doc.rect(8, 8, W - 16, H - 16, 'S');

  doc.setDrawColor(79, 70, 229);
  doc.setLineWidth(0.5);
  doc.rect(11, 11, W - 22, H - 22, 'S');

  // ── Top gradient bar (simulated) ─────────────────────────
  doc.setFillColor(79, 70, 229); // primary-600
  doc.rect(0, 0, W, 18, 'F');

  // ── CareerConnect logo area ────────────────────────────────
  doc.setFontSize(10);
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.text('CC  CareerConnect', 15, 12);

  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.text('India\'s #1 Career Platform', W - 15, 12, { align: 'right' });

  // ── Certificate title ─────────────────────────────────────
  doc.setFontSize(28);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('CERTIFICATE OF HIRE', W / 2, 42, { align: 'center' });

  // ── Subtitle line ─────────────────────────────────────────
  doc.setFontSize(11);
  doc.setTextColor(161, 161, 170); // gray-400
  doc.setFont('helvetica', 'italic');
  doc.text('This is to certify that the following candidate has been successfully hired through the CareerConnect platform', W / 2, 52, { align: 'center' });

  // ── Divider ───────────────────────────────────────────────
  doc.setDrawColor(99, 102, 241);
  doc.setLineWidth(0.8);
  doc.line(30, 57, W - 30, 57);

  // ── Candidate name ────────────────────────────────────────
  doc.setFontSize(36);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(129, 140, 248); // indigo-400
  doc.text(candidateName, W / 2, 80, { align: 'center' });

  // ── Body text ─────────────────────────────────────────────
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(212, 212, 216); // gray-300
  doc.text('has been selected and hired for the position of', W / 2, 94, { align: 'center' });

  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(52, 211, 153); // emerald-400 (accent)
  doc.text(jobTitle, W / 2, 107, { align: 'center' });

  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(212, 212, 216);
  doc.text('at', W / 2, 118, { align: 'center' });

  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text(companyName, W / 2, 130, { align: 'center' });

  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(161, 161, 170);
  doc.text(`Date of Hire: ${date}`, W / 2, 142, { align: 'center' });

  // ── Second divider ────────────────────────────────────────
  doc.setDrawColor(99, 102, 241);
  doc.setLineWidth(0.5);
  doc.line(30, 150, W - 30, 150);

  // ── Signatures ────────────────────────────────────────────
  const sigY = 170;
  const col1 = 60, col2 = W / 2, col3 = W - 60;

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(161, 161, 170);

  // Employer signature
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(13);
  doc.setTextColor(99, 102, 241);
  doc.text('S. Kumar', col1, sigY - 5, { align: 'center' });
  doc.setLineWidth(0.4);
  doc.setDrawColor(161, 161, 170);
  doc.line(col1 - 30, sigY, col1 + 30, sigY);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(161, 161, 170);
  doc.text('HR Manager', col1, sigY + 5, { align: 'center' });
  doc.text(companyName, col1, sigY + 10, { align: 'center' });

  // CareerConnect signature
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(13);
  doc.setTextColor(52, 211, 153);
  doc.text('CareerConnect', col2, sigY - 5, { align: 'center' });
  doc.setLineWidth(0.4);
  doc.setDrawColor(161, 161, 170);
  doc.line(col2 - 40, sigY, col2 + 40, sigY);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(161, 161, 170);
  doc.text('Platform Authority', col2, sigY + 5, { align: 'center' });
  doc.text('CareerConnect Technologies Pvt. Ltd.', col2, sigY + 10, { align: 'center' });

  // QR placeholder
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(col3 - 18, sigY - 18, 36, 36, 3, 3, 'F');
  doc.setFontSize(6);
  doc.setTextColor(50, 50, 50);
  doc.text('VERIFY QR', col3, sigY + 12, { align: 'center' });
  doc.setFontSize(7);
  doc.setTextColor(128, 128, 128);
  doc.text('[QR Code]', col3, sigY - 2, { align: 'center' });

  // ── Bottom bar ────────────────────────────────────────────
  doc.setFillColor(79, 70, 229);
  doc.rect(0, H - 14, W, 14, 'F');

  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(200, 200, 255);
  doc.text(`Certificate ID: CC-HIRE-${serialNumber}  |  Verify at: careerconnect.io/verify/${serialNumber}  |  Issued on ${date}`, W / 2, H - 6, { align: 'center' });

  // ── Download ──────────────────────────────────────────────
  doc.save(`CareerConnect_Certificate_${candidateName.replace(/\s/g, '_')}.pdf`);
}
