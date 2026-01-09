import { jsPDF } from 'jspdf';
import { PROFILE } from '@/data/profile';
export const generateResumePDF = () => {
  const doc = new jsPDF();
  const margin = 20;
  const pageWidth = 210;
  const contentWidth = pageWidth - (margin * 2);
  let y = margin;
  const checkPageBreak = (needed: number) => {
    if (y + needed > 275) {
      doc.addPage();
      y = margin;
      return true;
    }
    return false;
  };
  // Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(26);
  doc.setTextColor(2, 6, 23); // Navy 950
  doc.text(PROFILE.name.toUpperCase(), margin, y);
  y += 10;
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(56, 189, 248); // Primary blue
  doc.text(PROFILE.role, margin, y);
  y += 7;
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 116, 139); // Muted
  doc.text(`${PROFILE.location} | ${PROFILE.email} | ${PROFILE.phone}`, margin, y);
  y += 5;
  doc.text(`GitHub: ${PROFILE.socials.github} | LinkedIn: ${PROFILE.socials.linkedin}`, margin, y);
  y += 12;
  // Professional Summary
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(2, 6, 23);
  doc.text('PROFESSIONAL SUMMARY', margin, y);
  y += 6;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  const summaryLines = doc.splitTextToSize(PROFILE.summary, contentWidth);
  doc.text(summaryLines, margin, y);
  y += (summaryLines.length * 5) + 10;
  // Experience
  checkPageBreak(30);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text('EXPERIENCE', margin, y);
  y += 8;
  PROFILE.experience.forEach(exp => {
    checkPageBreak(35);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text(exp.role, margin, y);
    doc.setFont('helvetica', 'normal');
    const companyText = ` @ ${exp.company}`;
    doc.text(companyText, margin + doc.getTextWidth(exp.role), y);
    doc.setFont('helvetica', 'italic');
    doc.text(exp.period, pageWidth - margin, y, { align: 'right' });
    y += 6;
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(71, 85, 105);
    const descLines = doc.splitTextToSize(exp.description, contentWidth);
    doc.text(descLines, margin, y);
    y += (descLines.length * 5) + 3;
    doc.setTextColor(2, 6, 23);
    exp.outcomes.forEach(outcome => {
      const outcomeLines = doc.splitTextToSize(`• ${outcome}`, contentWidth - 5);
      checkPageBreak(outcomeLines.length * 5);
      doc.text(outcomeLines, margin + 5, y);
      y += (outcomeLines.length * 5);
    });
    y += 8;
  });
  // Key Projects
  checkPageBreak(40);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text('KEY PROJECTS', margin, y);
  y += 8;
  PROFILE.projects.forEach(project => {
    checkPageBreak(30);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text(project.title, margin, y);
    y += 5;
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(56, 189, 248);
    const stackText = `Tech Stack: ${project.stack.join(', ')}`;
    doc.text(stackText, margin, y);
    y += 5;
    doc.setTextColor(2, 6, 23);
    const impactText = `Impact: ${project.impact}`;
    const impactLines = doc.splitTextToSize(impactText, contentWidth);
    doc.text(impactLines, margin, y);
    y += (impactLines.length * 5) + 6;
  });
  // Technical Skills
  checkPageBreak(35);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text('TECHNICAL SKILLS', margin, y);
  y += 8;
  Object.entries(PROFILE.skills).forEach(([category, skills]) => {
    checkPageBreak(12);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    const catLabel = `${category}: `;
    doc.text(catLabel, margin, y);
    doc.setFont('helvetica', 'normal');
    const skillList = skills.join(', ');
    const skillLines = doc.splitTextToSize(skillList, contentWidth - 45);
    doc.text(skillLines, margin + 45, y);
    y += Math.max(7, (skillLines.length * 5) + 2);
  });
  // Education
  y += 8;
  checkPageBreak(35);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text('EDUCATION', margin, y);
  y += 8;
  PROFILE.education.forEach(edu => {
    checkPageBreak(18);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text(edu.school, margin, y);
    doc.setFont('helvetica', 'normal');
    doc.text(edu.period, pageWidth - margin, y, { align: 'right' });
    y += 5;
    doc.text(`${edu.degree} ${edu.location ? `| ${edu.location}` : ''}`, margin, y);
    y += 10;
  });
  doc.save(`${PROFILE.name.replace(/\s+/g, '_')}_Resume.pdf`);
};