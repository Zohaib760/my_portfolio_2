import type { jsPDF } from 'jspdf';
import {
  ABOUT_CONTENT,
  CONTACT_CONTENT,
  PORTFOLIO_CONTENT,
  PROFILE,
  RESUME_CONTENT,
  SKILLS_CONTENT,
} from '../data/portfolioData';

/**
 * Normalizes typographic Unicode punctuation into clean WinAnsi/ASCII equivalents
 * so jsPDF standard Type 1 fonts (Helvetica) render with zero encoding artifacts
 * across all PDF readers and Applicant Tracking Systems (ATS).
 */
function sanitizeAtsText(input: string): string {
  return input
    .replace(/\u2014/g, ' - ')
    .replace(/\u2013/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2022/g, '|')
    .replace(/\s+/g, ' ')
    .trim();
}

function formatRoleTitle(rawRole: string): string {
  return sanitizeAtsText(rawRole)
    .replace(/^a\s+/i, '')
    .replace(/\.$/, '')
    .trim();
}

export async function buildAtsCvDocument(portfolioUrl?: string): Promise<jsPDF> {
  const { jsPDF: JsPdfConstructor } = await import('jspdf');
  const doc = new JsPdfConstructor({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const fullName = sanitizeAtsText(PROFILE.fullName);
  const roleTitle = formatRoleTitle(PROFILE.roleTitle);

  doc.setProperties({
    title: `${fullName} - Curriculum Vitae`,
    author: fullName,
    subject: `${fullName} - ${roleTitle} Resume`,
    keywords: SKILLS_CONTENT.groups.flatMap((g) => g.skills).join(', '),
    creator: `${fullName} Portfolio Runtime CV Generator`,
  });

  const pageWidth = doc.internal.pageSize.getWidth(); // 210mm
  const pageHeight = doc.internal.pageSize.getHeight(); // 297mm
  const marginX = 14;
  const marginTop = 14;
  const marginBottom = 15;
  const contentWidth = pageWidth - marginX * 2; // 182mm
  const maxY = pageHeight - marginBottom;

  let cursorY = marginTop;

  const ensureSpace = (neededMm: number) => {
    if (cursorY + neededMm > maxY) {
      doc.addPage();
      cursorY = marginTop;
    }
  };

  const drawSectionHeading = (heading: string) => {
    ensureSpace(14);
    cursorY += 3.5;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(17, 24, 39);
    doc.text(sanitizeAtsText(heading).toUpperCase(), marginX, cursorY);
    cursorY += 1.6;
    doc.setDrawColor(55, 65, 81);
    doc.setLineWidth(0.35);
    doc.line(marginX, cursorY, pageWidth - marginX, cursorY);
    cursorY += 4.2;
  };

  const drawWrappedParagraph = (
    text: string,
    options?: {
      indentMm?: number;
      bullet?: boolean;
      fontSize?: number;
      lineHeightMm?: number;
      color?: [number, number, number];
    },
  ) => {
    const indent = options?.indentMm ?? 0;
    const bullet = options?.bullet ?? false;
    const fontSize = options?.fontSize ?? 9.5;
    const lineHeight = options?.lineHeightMm ?? 4.3;
    const color = options?.color ?? [31, 41, 55];

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(fontSize);
    doc.setTextColor(color[0], color[1], color[2]);

    const clean = sanitizeAtsText(text);
    const textStartX = marginX + indent + (bullet ? 3.5 : 0);
    const availWidth = contentWidth - indent - (bullet ? 3.5 : 0);
    const lines: string[] = doc.splitTextToSize(clean, availWidth);

    ensureSpace(lines.length * lineHeight + 1);

    if (bullet && lines.length > 0) {
      doc.text('-', marginX + indent, cursorY);
    }

    lines.forEach((line) => {
      ensureSpace(lineHeight + 0.5);
      doc.text(line, textStartX, cursorY);
      cursorY += lineHeight;
    });
  };

  // =========================================================================
  // 1. HEADER (Name, Role, Contact Info with Clickable Links)
  // =========================================================================
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(17, 24, 39);
  doc.text(fullName.toUpperCase(), marginX, cursorY + 4);
  cursorY += 9.5;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(55, 65, 81);
  doc.text(`${roleTitle}  |  Peshawar, Pakistan`, marginX, cursorY);
  cursorY += 5.2;

  // Build runtime contact items from CONTACT_CONTENT + live portfolio URL
  const contactItems: { text: string; href: string }[] = CONTACT_CONTENT.channels.map((ch) => ({
    text: `${sanitizeAtsText(ch.label)}: ${sanitizeAtsText(ch.value ?? ch.href.replace(/^mailto:/, ''))}`,
    href: ch.href,
  }));

  const resolvedSiteUrl =
    portfolioUrl && portfolioUrl.startsWith('http') && !portfolioUrl.includes('127.0.0.1') && !portfolioUrl.includes('localhost')
      ? portfolioUrl.replace(/\/$/, '')
      : 'https://my-portfolio-2-seven-delta.vercel.app';

  contactItems.push({
    text: `Portfolio: ${resolvedSiteUrl.replace(/^https?:\/\//, '')}`,
    href: resolvedSiteUrl,
  });

  // Render contact items cleanly across wrapped rows with clickable PDF link annotations
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(31, 41, 55);

  const separator = '   |   ';
  const sepWidth = doc.getTextWidth(separator);
  let lineX = marginX;

  contactItems.forEach((item, index) => {
    const itemWidth = doc.getTextWidth(item.text);
    if (index > 0 && lineX + sepWidth + itemWidth > pageWidth - marginX) {
      cursorY += 4.3;
      lineX = marginX;
    } else if (index > 0) {
      doc.setTextColor(107, 114, 128);
      doc.text(separator, lineX, cursorY);
      lineX += sepWidth;
    }

    doc.setTextColor(31, 41, 55);
    doc.text(item.text, lineX, cursorY);
    doc.link(lineX, cursorY - 3.2, itemWidth, 4.2, { url: item.href });
    lineX += itemWidth;
  });

  cursorY += 3.5;

  // =========================================================================
  // 2. PROFESSIONAL SUMMARY (Generated at runtime from ABOUT_CONTENT)
  // =========================================================================
  drawSectionHeading('Professional Summary');
  const summaryText = [
    ABOUT_CONTENT.leadParagraph,
    ABOUT_CONTENT.aiParagraph,
    ABOUT_CONTENT.devOpsParagraph,
  ]
    .map(sanitizeAtsText)
    .join(' ');

  drawWrappedParagraph(summaryText, { fontSize: 9.4, lineHeightMm: 4.3 });
  cursorY += 1;

  // =========================================================================
  // 3. TECHNICAL SKILLS (Generated at runtime from SKILLS_CONTENT)
  // =========================================================================
  drawSectionHeading('Technical Skills');
  SKILLS_CONTENT.groups.forEach((group) => {
    const label = `${sanitizeAtsText(group.title)}: `;
    const skillsList = group.skills.map(sanitizeAtsText).join(', ');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    const labelWidth = doc.getTextWidth(label);

    doc.setFont('helvetica', 'normal');
    const wrappedSkills: string[] = doc.splitTextToSize(skillsList, contentWidth - labelWidth);

    ensureSpace(wrappedSkills.length * 4.4 + 1);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(17, 24, 39);
    doc.text(label, marginX, cursorY);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(31, 41, 55);
    wrappedSkills.forEach((line, idx) => {
      doc.text(line, idx === 0 ? marginX + labelWidth : marginX, cursorY);
      cursorY += 4.4;
    });
  });
  cursorY += 0.8;

  // =========================================================================
  // 4. PROFESSIONAL EXPERIENCE (Generated at runtime from RESUME_CONTENT)
  // =========================================================================
  drawSectionHeading('Professional Experience');
  RESUME_CONTENT.entries.experience.forEach((exp, idx) => {
    ensureSpace(18);
    if (idx > 0) cursorY += 2.2;

    const titleOrg = `${sanitizeAtsText(exp.title)}  |  ${sanitizeAtsText(exp.organization)}`;
    const rightMeta = exp.badge
      ? `${sanitizeAtsText(exp.period)} (${sanitizeAtsText(exp.badge)})`
      : sanitizeAtsText(exp.period);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(17, 24, 39);
    doc.text(titleOrg, marginX, cursorY);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(55, 65, 81);
    doc.text(rightMeta, pageWidth - marginX, cursorY, { align: 'right' });
    cursorY += 4.5;

    drawWrappedParagraph(exp.description, { bullet: true, fontSize: 9.4, lineHeightMm: 4.2 });

    if (exp.credentialHref) {
      ensureSpace(4.5);
      const credLabel = `Verified Certificate: ${exp.credentialHref}`;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.8);
      doc.setTextColor(29, 78, 216);
      doc.text(credLabel, marginX + 3.5, cursorY);
      doc.link(marginX + 3.5, cursorY - 3, doc.getTextWidth(credLabel), 4, {
        url: exp.credentialHref,
      });
      cursorY += 4.3;
    }
  });
  cursorY += 0.8;

  // =========================================================================
  // 5. EDUCATION (Generated at runtime from RESUME_CONTENT)
  // =========================================================================
  drawSectionHeading('Education');
  RESUME_CONTENT.entries.education.forEach((edu) => {
    ensureSpace(15);
    const degreeOrg = `${sanitizeAtsText(edu.title)}  |  ${sanitizeAtsText(edu.organization)}`;
    const rightMeta = edu.badge
      ? `${sanitizeAtsText(edu.period)}  |  ${sanitizeAtsText(edu.badge)}`
      : sanitizeAtsText(edu.period);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(17, 24, 39);
    doc.text(degreeOrg, marginX, cursorY);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(55, 65, 81);
    doc.text(rightMeta, pageWidth - marginX, cursorY, { align: 'right' });
    cursorY += 4.5;

    drawWrappedParagraph(edu.description, { bullet: true, fontSize: 9.4, lineHeightMm: 4.2 });
  });
  cursorY += 0.8;

  // =========================================================================
  // 6. KEY PROJECTS (Generated at runtime from PORTFOLIO_CONTENT)
  // =========================================================================
  drawSectionHeading('Key Software Projects');
  PORTFOLIO_CONTENT.projects.forEach((project, idx) => {
    const cleanTitle = sanitizeAtsText(project.title);
    const stackText = project.tags.map(sanitizeAtsText).join(', ');
    const combinedBullet = `${sanitizeAtsText(project.description)} ${sanitizeAtsText(project.highlights)}`;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.2);
    const estLines = doc.splitTextToSize(combinedBullet, contentWidth - 3.5).length;
    const blockHeight = 5 + estLines * 4.1 + (project.liveHref ? 4.3 : 0);

    ensureSpace(blockHeight);
    if (idx > 0) cursorY += 2;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.8);
    doc.setTextColor(17, 24, 39);
    doc.text(cleanTitle, marginX, cursorY);

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8.8);
    doc.setTextColor(75, 85, 99);
    doc.text(stackText, pageWidth - marginX, cursorY, { align: 'right' });
    cursorY += 4.3;

    drawWrappedParagraph(combinedBullet, {
      bullet: true,
      fontSize: 9.2,
      lineHeightMm: 4.1,
    });

    if (project.liveHref) {
      ensureSpace(4.3);
      const linkPrefix = project.liveLabel === 'Google Play' ? 'Google Play: ' : 'Live URL: ';
      const linkLine = `${linkPrefix}${project.liveHref}`;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.7);
      doc.setTextColor(29, 78, 216);
      doc.text(linkLine, marginX + 3.5, cursorY);
      doc.link(marginX + 3.5, cursorY - 3, doc.getTextWidth(linkLine), 3.8, {
        url: project.liveHref,
      });
      cursorY += 4.1;
    }
  });
  cursorY += 0.8;

  // =========================================================================
  // 7. TRAINING & CERTIFICATIONS (Generated at runtime from RESUME_CONTENT)
  // =========================================================================
  drawSectionHeading('Training & Certifications');
  RESUME_CONTENT.entries.certifications.forEach((cert, idx) => {
    ensureSpace(14);
    if (idx > 0) cursorY += 1.8;

    const certHeader = `${sanitizeAtsText(cert.title)}  |  ${sanitizeAtsText(cert.organization)}`;
    const rightMeta = sanitizeAtsText(cert.badge ?? cert.period);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.6);
    doc.setTextColor(17, 24, 39);
    doc.text(certHeader, marginX, cursorY);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(75, 85, 99);
    doc.text(rightMeta, pageWidth - marginX, cursorY, { align: 'right' });
    cursorY += 4.2;

    drawWrappedParagraph(cert.description, { bullet: true, fontSize: 9.1, lineHeightMm: 4.0 });

    if (cert.credentialHref) {
      ensureSpace(4.2);
      const certUrlText = `Credential URL: ${cert.credentialHref}`;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.6);
      doc.setTextColor(29, 78, 216);
      doc.text(certUrlText, marginX + 3.5, cursorY);
      doc.link(marginX + 3.5, cursorY - 3, doc.getTextWidth(certUrlText), 3.8, {
        url: cert.credentialHref,
      });
      cursorY += 4.0;
    }
  });

  // =========================================================================
  // 8. SUBTLE PAGE FOOTER
  // =========================================================================
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(120, 130, 142);
    doc.text(
      `${fullName} - ATS Curriculum Vitae  |  Page ${p} of ${totalPages}`,
      pageWidth / 2,
      pageHeight - 7,
      { align: 'center' },
    );
  }

  return doc;
}

export async function downloadAtsCvPdf(): Promise<void> {
  const originUrl = typeof window !== 'undefined' ? window.location.origin : undefined;
  const doc = await buildAtsCvDocument(originUrl);
  doc.save(PROFILE.cvFileName);
}
