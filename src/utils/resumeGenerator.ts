import {
  EXPERIENCE_ITEMS,
  PERSONAL_INFO,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

function escapePdfText(value: string): string {
  return value
    .replace(/[^\x20-\x7E]/g, '-')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Generates a valid, clean single-page ATS-friendly PDF resume blob
 * directly from PERSONAL_INFO, SKILL_CATEGORIES, EXPERIENCE_ITEMS, and PROJECTS.
 */
function buildResumePdfBlob(): Blob {
  const ops: string[] = [];
  let y = 748;
  const left = 48;

  const drawText = (
    text: string,
    x: number,
    yPos: number,
    font: 'F1' | 'F2',
    size: number,
    rgb: [number, number, number] = [0.2, 0.2, 0.2]
  ) => {
    ops.push(
      `BT /${font} ${size} Tf ${rgb[0]} ${rgb[1]} ${rgb[2]} rg 1 0 0 1 ${x} ${yPos} Tm (${escapePdfText(text)}) Tj ET`
    );
  };

  const drawLine = (yPos: number, rgb: [number, number, number] = [0.77, 0.63, 0.35], width = 1) => {
    ops.push(`${rgb[0]} ${rgb[1]} ${rgb[2]} RG ${width} w ${left} ${yPos} m 564 ${yPos} l S`);
  };

  const drawSectionHeading = (title: string) => {
    y -= 10;
    drawText(title.toUpperCase(), left, y, 'F2', 10.5, [0.106, 0.212, 0.365]);
    y -= 5;
    drawLine(y, [0.77, 0.63, 0.35], 0.8);
    y -= 13;
  };

  // Header
  drawText(PERSONAL_INFO.name, left, y, 'F2', 20, [0.106, 0.212, 0.365]);
  y -= 16;
  drawText(`${PERSONAL_INFO.role} | ${PERSONAL_INFO.experience} Experience`, left, y, 'F2', 11, [0.77, 0.63, 0.35]);
  y -= 14;
  drawText(
    `${PERSONAL_INFO.location}  |  ${PERSONAL_INFO.email}  |  ${PERSONAL_INFO.phone}  |  ${PERSONAL_INFO.linkedinUrl}`,
    left,
    y,
    'F1',
    8.5,
    [0.35, 0.4, 0.47]
  );
  y -= 8;
  drawLine(y, [0.106, 0.212, 0.365], 1.4);
  y -= 12;

  // Summary
  drawSectionHeading('Professional Summary');
  for (const line of wrapText(PERSONAL_INFO.heroIntro, 94)) {
    drawText(line, left, y, 'F1', 9.2);
    y -= 12;
  }

  // Skills
  drawSectionHeading('Technical Skills');
  for (const cat of SKILL_CATEGORIES) {
    const skillNames = cat.skills.map((s) => s.name).join(', ');
    const fullLine = `${cat.title}: ${skillNames}`;
    const wrapped = wrapText(fullLine, 94);
    wrapped.forEach((line, idx) => {
      drawText(line, left, y, idx === 0 ? 'F2' : 'F1', 8.8);
      y -= 11.5;
    });
  }

  // Experience
  drawSectionHeading('Professional Experience');
  const exp = EXPERIENCE_ITEMS[0];
  if (exp) {
    drawText(`${exp.role} - ${exp.company}`, left, y, 'F2', 10, [0.106, 0.212, 0.365]);
    y -= 12;
    drawText(`${exp.location} | ${exp.duration}`, left, y, 'F1', 8.5, [0.4, 0.45, 0.5]);
    y -= 13;
    for (const item of exp.responsibilities.slice(0, 7)) {
      const wrapped = wrapText(`- ${item}`, 92);
      for (const line of wrapped) {
        drawText(line, left + 4, y, 'F1', 8.8);
        y -= 11.2;
      }
    }
  }

  // Projects
  drawSectionHeading('Key QA Projects');
  for (const project of PROJECTS) {
    if (y < 70) break;
    const summaryLine = `${project.name} (${project.subtitle}): ${project.modules.slice(0, 4).join(', ')}.`;
    const wrapped = wrapText(summaryLine, 94);
    wrapped.forEach((line, idx) => {
      drawText(line, left, y, idx === 0 ? 'F2' : 'F1', 8.7);
      y -= 11.2;
    });
  }

  const streamContent = ops.join('\n');
  const encoder = new TextEncoder();
  const streamBytes = encoder.encode(streamContent).length;

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamBytes} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(encoder.encode(pdf).length);
    pdf += obj;
  }

  const xrefStart = encoder.encode(pdf).length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  return new Blob([encoder.encode(pdf)], { type: 'application/pdf' });
}

export function triggerResumeDownload(): void {
  const filename = 'Dnyaneshwar_Rale_QA_Engineer_Resume.pdf';

  if (PERSONAL_INFO.resumeUrl.trim()) {
    const link = document.createElement('a');
    link.href = PERSONAL_INFO.resumeUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return;
  }

  const blob = buildResumePdfBlob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
