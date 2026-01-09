import { jsPDF } from 'jspdf';
import { PROFILE } from '@/data/profile';
export const generateResumePDF = () => {
  try {
    const doc = new jsPDF();
    const margin = 20;
    const pageWidth = 210;
    const contentWidth = pageWidth - (margin * 2);
    let y = margin;
    const checkPageBreak = (needed: number) => {
      if (y + needed > 280) {
        doc.addPage();
        y = margin;
        return true;
      }
      return false;
    };
    const LINE_HEIGHT = 5;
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
    doc.setTextColor(71, 85, 105); // Slate 600 for print clarity
    const contactInfo = [PROFILE.location, PROFILE.email, PROFILE.phone].filter(Boolean).join(' | ');
    doc.text(contactInfo, margin, y);
    y += 5;
    const socialInfo = [
      PROFILE.socials.github ? `GitHub: ${PROFILE.socials.github}` : null,
      PROFILE.socials.linkedin ? `LinkedIn: ${PROFILE.socials.linkedin}` : null
    ].filter(Boolean).join(' | ');
    if (socialInfo) {
      doc.text(socialInfo, margin, y);
      y += 12;
    } else {
      y += 7;
    }
    // Professional Summary
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(2, 6, 23);
    doc.text('PROFESSIONAL SUMMARY', margin, y);
    y += 6;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    const summaryLines = doc.splitTextToSize(PROFILE.summary || '', contentWidth);
    doc.text(summaryLines, margin, y);
    y += (summaryLines.length * LINE_HEIGHT) + 10;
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
      const roleText = exp.role;
      const companyText = ` @ ${exp.company}`;
      doc.text(roleText, margin, y);
      const roleWidth = doc.getTextWidth(roleText);
      doc.setFont('helvetica', 'normal');
      doc.text(companyText, margin + roleWidth, y);
      doc.setFont('helvetica', 'italic');
      doc.text(exp.period, pageWidth - margin, y, { align: 'right' });
      y += 6;
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(71, 85, 105);
      const descLines = doc.splitTextToSize(exp.description || '', contentWidth);
      doc.text(descLines, margin, y);
      y += (descLines.length * LINE_HEIGHT) + 3;
      doc.setTextColor(2, 6, 23);
      exp.outcomes.forEach(outcome => {
        const outcomeLines = doc.splitTextToSize(`• ${outcome}`, contentWidth - 5);
        checkPageBreak(outcomeLines.length * LINE_HEIGHT + 2);
        doc.text(outcomeLines, margin + 5, y);
        y += (outcomeLines.length * LINE_HEIGHT);
      });
      y += 8;
    });
    // Key Projects
    checkPageBreak(40);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(2, 6, 23);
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
      const stackLines = doc.splitTextToSize(stackText, contentWidth);
      doc.text(stackLines, margin, y);
      y += (stackLines.length * LINE_HEIGHT);
      doc.setTextColor(2, 6, 23);
      const impactText = `Impact: ${project.impact}`;
      const impactLines = doc.splitTextToSize(impactText, contentWidth);
      doc.text(impactLines, margin, y);
      y += (impactLines.length * LINE_HEIGHT) + 6;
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
      y += Math.max(7, (skillLines.length * LINE_HEIGHT) + 2);
    });
    // Education
    y += 6;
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
      doc.text(`${edu.degree}${edu.location ? ` | ${edu.location}` : ''}`, margin, y);
      y += 10;
    });
    const pdfBlob = doc.output('blob');
    const url = URL.createObjectURL(pdfBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${PROFILE.name.replace(/\s+/g, '_')}_Resume.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error('PDF generation error:', error);
  }
};