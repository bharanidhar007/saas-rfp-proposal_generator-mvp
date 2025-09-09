const { Document, Packer, Paragraph, HeadingLevel } = require('docx');
const PDFDocument = require('pdfkit');

async function generateDocxFromJson(json) {
  const doc = new Document();
  const pushSection = (title, body) => {
    doc.addSection({
      children: [
        new Paragraph({text: title, heading: HeadingLevel.HEADING_2}),
        ...String(body || '').split('\n').map(line => new Paragraph(line))
      ]
    });
  };

  pushSection('Executive Summary', json.executive_summary || '');
  pushSection('Scope', json.scope || '');
  pushSection('Solution Overview', json.solution_overview || '');
  pushSection('Technical Approach', json.technical_approach || '');
  pushSection('Security', json.security || '');
  pushSection('Timeline', json.timeline || '');
  pushSection('Pricing Summary', json.pricing_summary || '');
  pushSection('Assumptions', json.assumptions || '');
  pushSection('Next Steps', json.next_steps || '');

  const buffer = await Packer.toBuffer(doc);
  return buffer;
}

function generatePdfFromJson(json) {
  const doc = new PDFDocument();
  const buffers = [];
  doc.on('data', buffers.push.bind(buffers));
  const writeSection = (title, body) => {
    doc.fontSize(14).text(title, {underline:true});
    doc.moveDown(0.2);
    doc.fontSize(11).text(body || '');
    doc.moveDown(0.8);
  };

  writeSection('Executive Summary', json.executive_summary || '');
  writeSection('Scope', json.scope || '');
  writeSection('Solution Overview', json.solution_overview || '');
  writeSection('Technical Approach', json.technical_approach || '');
  writeSection('Security', json.security || '');
  writeSection('Timeline', json.timeline || '');
  writeSection('Pricing Summary', json.pricing_summary || '');
  writeSection('Assumptions', json.assumptions || '');
  writeSection('Next Steps', json.next_steps || '');

  doc.end();
  return new Promise(resolve => {
    doc.on('end', () => resolve(Buffer.concat(buffers)));
  });
}

module.exports = { generateDocxFromJson, generatePdfFromJson };
