import { jsPDF } from 'jspdf';
import { PROFILE } from '@/data/profile';
export const generateResumePDF = () => {
  const doc = new jsPDF();
  const margin = 20;
  let y = margin;
  // Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text(PROFILE.name, margin, y);
  y += 8;
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text(`${PROFILE.role} | ${PROFILE.location}`, margin, y);
  y += 6;
  doc.text(`${PROFILE.email} | ${PROFILE.phone}`, margin, y);
  y += 6;
  doc.text(`GitHub: ${PROFILE.socials.github}`, margin, y);
  y += 12;
  // Summary
  doc.setFont('helvetica', 'bold');
  doc.text('PROFESSIONAL SUMMARY', margin, y);
  y += 6;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  const summaryLines = doc.splitTextToSize(PROFILE.summary, 170);
  doc.text(summaryLines, margin, y);
  y += (summaryLines.length * 5) + 5;
  // Experience
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('EXPERIENCE', margin, y);
  y += 8;
  PROFILE.experience.forEach(exp => {
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text(`${exp.role} - ${exp.company}`, margin, y);
    doc.setFont('helvetica', 'italic');
    doc.text(exp.period, 190, y, { align: 'right' });
    y += 6;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    const descLines = doc.splitTextToSize(exp.description || '', 170);
    doc.text(descLines, margin, y);
    y += (descLines.length * 5) + 2;
    if (exp.outcomes && Array.isArray(exp.outcomes)) {
      exp.outcomes.forEach(outcome => {
        const outcomeLines = doc.splitTextToSize(`• ${outcome}`, 165);
        doc.text(outcomeLines, margin + 5, y);
        y += (outcomeLines.length * 5);
      });
    }
    y += 5;
    if (y > 270) {
      doc.addPage();
      y = margin;
    }
  });
  // Projects
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('PROJECTS', margin, y);
  y += 8;
  PROFILE.projects.forEach(project => {
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text(project.title, margin, y);
    y += 5;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Tech: ${project.stack.join(', ')}`, margin, y);
    y += 5;
    const impactLines = doc.splitTextToSize(`Impact: ${project.impact}`, 170);
    doc.text(impactLines, margin, y);
    y += (impactLines.length * 5) + 4;
    if (y > 270) {
      doc.addPage();
      y = margin;
    }
  });
  // Skills
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('SKILLS', margin, y);
  y += 8;
  Object.entries(PROFILE.skills).forEach(([category, skills]) => {
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text(`${category}: `, margin, y);
    doc.setFont('helvetica', 'normal');
    const skillList = skills.join(', ');
    const skillLines = doc.splitTextToSize(skillList, 130);
    doc.text(skillLines, margin + 40, y);
    y += (skillLines.length * 5) + 2;
    if (y > 270) {
      doc.addPage();
      y = margin;
    }
  });
  // Education
  y += 5;
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('EDUCATION', margin, y);
  y += 8;
  PROFILE.education.forEach(edu => {
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text(edu.school, margin, y);
    y += 5;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`${edu.degree} | ${edu.period}`, margin, y);
    y += 7;
    if (y > 270) {
      doc.addPage();
      y = margin;
    }
  });
  doc.save(`${PROFILE.name.replace(/\s+/g, '_')}_Resume.pdf`);
};