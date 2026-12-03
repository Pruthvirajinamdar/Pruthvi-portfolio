function escapePdfText(text: string): string {
  return text
    .replace(/[^\x20-\x7E]/g, '-')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

interface TextLine {
  x: number;
  y: number;
  size: number;
  font: 'F1' | 'F2';
  text: string;
  color?: [number, number, number];
}

function buildResumeContentStream(): string {
  const ops: string[] = [];

  const drawText = (line: TextLine) => {
    const [r, g, b] = line.color ?? [0.1, 0.12, 0.16];
    ops.push(`${r.toFixed(2)} ${g.toFixed(2)} ${b.toFixed(2)} rg`);
    ops.push(`BT /${line.font} ${line.size} Tf ${line.x} ${line.y} Td (${escapePdfText(line.text)}) Tj ET`);
  };

  const drawRule = (x: number, y: number, w: number, h = 0.8) => {
    ops.push('0.82 0.84 0.88 rg');
    ops.push(`${x} ${y} ${w} ${h} re f`);
  };

  // Header
  drawText({ x: 52, y: 742, size: 22, font: 'F2', text: 'PRUTHVI INAMDAR', color: [0.06, 0.08, 0.12] });
  drawText({
    x: 52,
    y: 722,
    size: 11,
    font: 'F1',
    text: 'B.Tech Computer Science & Engineering (AI & ML) | REVA University, Bengaluru',
    color: [0.15, 0.39, 0.92],
  });
  drawText({
    x: 52,
    y: 706,
    size: 9.5,
    font: 'F1',
    text: 'Email: pruthviinamdar0@gmail.com  |  GitHub: github.com/pruthviinamdar  |  LinkedIn: linkedin.com/in/pruthvi-inamdar',
    color: [0.35, 0.38, 0.44],
  });
  drawRule(52, 692, 508, 1);

  // Summary
  drawText({ x: 52, y: 672, size: 11, font: 'F2', text: 'PROFILE SUMMARY', color: [0.06, 0.08, 0.12] });
  drawText({
    x: 52,
    y: 655,
    size: 9.8,
    font: 'F1',
    text: 'Computer Science and Engineering (AI & ML) undergraduate focused on building practical full-stack web',
  });
  drawText({
    x: 52,
    y: 642,
    size: 9.8,
    font: 'F1',
    text: 'applications, normalized relational database systems, and clean user interfaces using React, Python, Java, and MySQL.',
  });

  // Education
  drawRule(52, 624, 508, 0.6);
  drawText({ x: 52, y: 605, size: 11, font: 'F2', text: 'EDUCATION', color: [0.06, 0.08, 0.12] });
  drawText({
    x: 52,
    y: 588,
    size: 10.5,
    font: 'F2',
    text: 'REVA University, Bengaluru',
  });
  drawText({
    x: 52,
    y: 574,
    size: 9.8,
    font: 'F1',
    text: 'Bachelor of Technology in Computer Science and Engineering (Artificial Intelligence & Machine Learning)',
    color: [0.25, 0.28, 0.33],
  });
  drawText({
    x: 52,
    y: 560,
    size: 9.2,
    font: 'F1',
    text: 'Core Coursework: Data Structures & Algorithms, Machine Learning, Database Management Systems, OOP, Web Technologies',
    color: [0.38, 0.42, 0.48],
  });

  // Technical Skills
  drawRule(52, 542, 508, 0.6);
  drawText({ x: 52, y: 523, size: 11, font: 'F2', text: 'TECHNICAL SKILLS', color: [0.06, 0.08, 0.12] });
  drawText({ x: 52, y: 506, size: 9.8, font: 'F2', text: 'Programming Languages:' });
  drawText({ x: 185, y: 506, size: 9.8, font: 'F1', text: 'C, Python, Java, JavaScript' });
  drawText({ x: 52, y: 491, size: 9.8, font: 'F2', text: 'Web Technologies:' });
  drawText({ x: 185, y: 491, size: 9.8, font: 'F1', text: 'HTML5, CSS3, React' });
  drawText({ x: 52, y: 476, size: 9.8, font: 'F2', text: 'Database & Tools:' });
  drawText({ x: 185, y: 476, size: 9.8, font: 'F1', text: 'MySQL, Git, GitHub' });

  // Projects
  drawRule(52, 458, 508, 0.6);
  drawText({ x: 52, y: 439, size: 11, font: 'F2', text: 'ENGINEERING PROJECTS', color: [0.06, 0.08, 0.12] });

  const projects: Array<{ title: string; tech: string; line1: string; line2: string }> = [
    {
      title: '1. SmartWeb PG',
      tech: 'React | JavaScript | MySQL | CSS',
      line1: 'Built a paying guest accommodation and tenant management platform with room occupancy tracking,',
      line2: 'monthly rent ledger workflows, resident onboarding, and structured maintenance ticket resolution.',
    },
    {
      title: '2. Donation Management System',
      tech: 'Python | MySQL | HTML | CSS | JavaScript',
      line1: 'Engineered a transparent donation and relief logistics platform connecting donors and organizers,',
      line2: 'featuring normalized MySQL audit trails, campaign progress tracking, and digital receipt generation.',
    },
    {
      title: '3. Movie Booking Website',
      tech: 'React | JavaScript | HTML | CSS',
      line1: 'Created an interactive cinema ticket reservation web app with showtime filtering, visual multi-tier',
      line2: 'seat selection maps, live fare calculation, and instant digital ticket confirmation summaries.',
    },
    {
      title: '4. Gym Membership Management',
      tech: 'Java | MySQL | HTML | CSS | Git',
      line1: 'Developed a fitness center management application handling member enrollment, subscription renewal',
      line2: 'tracking, trainer scheduling, and attendance logging backed by relational MySQL tables.',
    },
  ];

  let currentY = 418;
  for (const proj of projects) {
    drawText({ x: 52, y: currentY, size: 10.5, font: 'F2', text: proj.title });
    drawText({ x: 320, y: currentY, size: 9, font: 'F1', text: proj.tech, color: [0.15, 0.39, 0.92] });
    drawText({ x: 64, y: currentY - 14, size: 9.5, font: 'F1', text: proj.line1, color: [0.22, 0.25, 0.3] });
    drawText({ x: 64, y: currentY - 27, size: 9.5, font: 'F1', text: proj.line2, color: [0.22, 0.25, 0.3] });
    currentY -= 54;
  }

  // Interests & Focus
  drawRule(52, 192, 508, 0.6);
  drawText({ x: 52, y: 173, size: 11, font: 'F2', text: 'AREAS OF INTEREST', color: [0.06, 0.08, 0.12] });
  drawText({
    x: 52,
    y: 156,
    size: 9.8,
    font: 'F1',
    text: '- Applied Artificial Intelligence & Machine Learning workflows in Python',
  });
  drawText({
    x: 52,
    y: 141,
    size: 9.8,
    font: 'F1',
    text: '- Modern Frontend Engineering with React & accessible component design',
  });
  drawText({
    x: 52,
    y: 126,
    size: 9.8,
    font: 'F1',
    text: '- Relational Database Systems & scalable backend software architecture',
  });

  return ops.join('\n');
}

export function generateResumePdfBlob(): Blob {
  const contentStream = buildResumeContentStream();

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [];

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (const offset of offsets) {
    pdf += `${String(offset).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function downloadResumePdf(): void {
  const blob = generateResumePdfBlob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Pruthvi_Inamdar_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
