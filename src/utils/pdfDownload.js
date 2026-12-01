import { slugify } from './formatters';

function escapePdfText(text = '') {
  return String(text)
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

/**
 * Generates a real valid single-page PDF file Blob for simulated digital e-book downloads.
 */
export function buildSamplePdfBlob({ title, author, customerEmail, orderId, pages, language }) {
  const safeTitle = escapePdfText(title || 'Educational Downloadable Ebook');
  const safeAuthor = escapePdfText(author || 'Educational Downloadable Ebook');
  const safeEmail = escapePdfText(customerEmail || 'reader@educationalebook.in');
  const safeOrder = escapePdfText(orderId || 'DEMO-ORDER');
  const safeMeta = escapePdfText(`${language || 'English'} | ${pages || 240} Pages | Digital PDF Edition`);

  const streamContent = [
    'BT',
    '/F1 11 Tf',
    '56 760 Td',
    '(EDUCATIONAL DOWNLOADABLE EBOOK - LICENSED SAMPLE EDITION) Tj',
    '0 -42 Td',
    '/F2 22 Tf',
    `(${safeTitle}) Tj`,
    '0 -28 Td',
    '/F1 13 Tf',
    `(By ${safeAuthor}) Tj`,
    '0 -26 Td',
    '/F1 10 Tf',
    `(${safeMeta}) Tj`,
    '0 -38 Td',
    '(---------------------------------------------------------------------) Tj',
    '0 -28 Td',
    '/F2 12 Tf',
    '(Digital License Information) Tj',
    '0 -20 Td',
    '/F1 10 Tf',
    `(Licensed To: ${safeEmail}) Tj`,
    '0 -16 Td',
    `(Order Reference: ${safeOrder}) Tj`,
    '0 -34 Td',
    '/F2 12 Tf',
    '(Chapter 1: Getting Started) Tj',
    '0 -20 Td',
    '/F1 10 Tf',
    '(Thank you for purchasing from Educational Downloadable Ebook. This valid) Tj',
    '0 -16 Td',
    '(your frontend mock download pipeline. Full multi-chapter content delivery) Tj',
    '0 -16 Td',
    '(and signed CDN URLs will connect via your backend API in production.) Tj',
    'ET',
  ].join('\n');

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function triggerSampleBookDownload({ book, customerEmail, orderId }) {
  const blob = buildSamplePdfBlob({
    title: book.title,
    author: book.author,
    customerEmail,
    orderId,
    pages: book.pages,
    language: book.language,
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = book.pdfFileName || `${slugify(book.title)}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
