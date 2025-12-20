import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export interface CompetitorData {
  name: string;
  website: string;
  description: string;
  funding: string;
  employees: string;
  founded: string;
  score: number;
  strengths: string[];
  weaknesses: string[];
  strategy: string;
  trend: string;
}

export const generateCompetitorPDF = (competitor: CompetitorData) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  
  // Colors
  const primaryColor = [81, 0, 253]; // #5100fd
  const textColor = [23, 23, 23];
  const secondaryTextColor = [115, 115, 115];

  // Header
  doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.rect(0, 0, pageWidth, 40, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text('RAPPORT D\'INTELLIGENCE', 20, 20);
  doc.setFontSize(12);
  doc.text(`Analyse détaillée : ${competitor.name}`, 20, 30);

  // Score Circle (Simulated)
  doc.setFillColor(255, 255, 255);
  doc.circle(pageWidth - 40, 20, 15, 'F');
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.setFontSize(14);
  doc.text(competitor.score.toString(), pageWidth - 43, 22);

  // Content Start
  let y = 55;

  // General Info Table
  autoTable(doc, {
    startY: y,
    head: [['Dimension', 'Informations']],
    body: [
      ['Site Web', competitor.website],
      ['Fondé en', competitor.founded],
      ['Effectifs', competitor.employees],
      ['Financement', competitor.funding],
      ['Tendance', competitor.trend.toUpperCase()]
    ],
    theme: 'striped',
    headStyles: { fillColor: primaryColor as [number, number, number], textColor: 255 },
    margin: { left: 20, right: 20 }
  });

  y = (doc as any).lastAutoTable.finalY + 15;

  // Description
  doc.setTextColor(textColor[0], textColor[1], textColor[2]);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('Proposition de Valeur', 20, y);
  y += 10;
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  const descLines = doc.splitTextToSize(competitor.description, pageWidth - 40);
  doc.text(descLines, 20, y);
  y += descLines.length * 6 + 10;

  // Strategy
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('Stratégie de Surperformance', 20, y);
  y += 10;
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  const stratLines = doc.splitTextToSize(competitor.strategy, pageWidth - 40);
  doc.text(stratLines, 20, y);
  y += stratLines.length * 6 + 15;

  // SWOT - Forces
  doc.setTextColor(16, 185, 129); // emerald-500
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('FORCES CLÉS', 20, y);
  y += 8;
  doc.setTextColor(textColor[0], textColor[1], textColor[2]);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  competitor.strengths.forEach(s => {
    const lines = doc.splitTextToSize(`• ${s}`, pageWidth - 40);
    if (y + lines.length * 5 > 280) {
      doc.addPage();
      y = 20;
    }
    doc.text(lines, 20, y);
    y += lines.length * 5 + 2;
  });

  y += 10;

  // SWOT - Faiblesses
  doc.setTextColor(239, 68, 68); // red-500
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('FAIBLESSES À EXPLOITER', 20, y);
  y += 8;
  doc.setTextColor(textColor[0], textColor[1], textColor[2]);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  competitor.weaknesses.forEach(w => {
    const lines = doc.splitTextToSize(`• ${w}`, pageWidth - 40);
    if (y + lines.length * 5 > 280) {
      doc.addPage();
      y = 20;
    }
    doc.text(lines, 20, y);
    y += lines.length * 5 + 2;
  });

  // Footer
  const pageCount = (doc as any).internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(10);
    doc.setTextColor(secondaryTextColor[0], secondaryTextColor[1], secondaryTextColor[2]);
    doc.text(`Validate AI - Rapport d'Analyse Stratégique - Page ${i} sur ${pageCount}`, pageWidth / 2, 290, { align: 'center' });
  }

  doc.save(`Rapport_${competitor.name.replace(/\s+/g, '_')}.pdf`);
};
