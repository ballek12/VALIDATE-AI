// Générateur de rapports PDF côté client
import { AnalysisSection } from './ai-service';

export interface ReportData {
  title: string;
  subtitle?: string;
  date: string;
  score?: number;
  sections: AnalysisSection[];
  metadata?: {
    industry?: string;
    targetAudience?: string;
    competitors?: string;
  };
}

// Génère le HTML du rapport pour impression/PDF
export function generateReportHTML(data: ReportData): string {
  const scoreColor = data.score 
    ? data.score >= 80 ? '#10b981' 
    : data.score >= 60 ? '#f59e0b' 
    : '#ef4444'
    : '#6b7280';

  return `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <title>${data.title}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Segoe UI', system-ui, sans-serif;
      line-height: 1.6;
      color: #1f2937;
      background: white;
      padding: 40px;
      max-width: 800px;
      margin: 0 auto;
    }
    .header {
      border-bottom: 3px solid #5100fd;
      padding-bottom: 24px;
      margin-bottom: 32px;
    }
    .logo {
      font-size: 24px;
      font-weight: 700;
      color: #5100fd;
      margin-bottom: 16px;
    }
    h1 {
      font-size: 28px;
      font-weight: 600;
      color: #111827;
      margin-bottom: 8px;
    }
    .subtitle {
      font-size: 16px;
      color: #6b7280;
    }
    .meta {
      display: flex;
      gap: 24px;
      margin-top: 16px;
      font-size: 14px;
      color: #6b7280;
    }
    .score-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 16px;
      background: ${scoreColor}15;
      color: ${scoreColor};
      border-radius: 8px;
      font-weight: 600;
      font-size: 18px;
    }
    .section {
      margin-bottom: 32px;
      page-break-inside: avoid;
    }
    .section-title {
      font-size: 20px;
      font-weight: 600;
      color: #5100fd;
      margin-bottom: 16px;
      padding-bottom: 8px;
      border-bottom: 1px solid #e5e7eb;
    }
    .section-content {
      font-size: 14px;
      color: #374151;
    }
    .section-content p { margin-bottom: 12px; }
    .section-content ul {
      margin-left: 20px;
      margin-bottom: 12px;
    }
    .section-content li { margin-bottom: 6px; }
    .subsection {
      margin-top: 20px;
      padding-left: 16px;
      border-left: 2px solid #e5e7eb;
    }
    .subsection-title {
      font-size: 16px;
      font-weight: 600;
      color: #374151;
      margin-bottom: 8px;
    }
    .metadata-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
      margin-bottom: 32px;
      padding: 20px;
      background: #f9fafb;
      border-radius: 12px;
    }
    .metadata-item label {
      font-size: 12px;
      color: #6b7280;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .metadata-item p {
      font-size: 14px;
      font-weight: 500;
      color: #111827;
      margin-top: 4px;
    }
    .footer {
      margin-top: 48px;
      padding-top: 24px;
      border-top: 1px solid #e5e7eb;
      text-align: center;
      font-size: 12px;
      color: #9ca3af;
    }
    @media print {
      body { padding: 20px; }
      .section { page-break-inside: avoid; }
    }
  </style>
</head>
<body>
  <div class="header">
    <div class="logo">WebRenew</div>
    <h1>${data.title}</h1>
    ${data.subtitle ? `<p class="subtitle">${data.subtitle}</p>` : ''}
    <div class="meta">
      <span>📅 ${data.date}</span>
      ${data.score ? `<span class="score-badge">Score: ${data.score}%</span>` : ''}
    </div>
  </div>

  ${data.metadata ? `
  <div class="metadata-grid">
    ${data.metadata.industry ? `
    <div class="metadata-item">
      <label>Secteur</label>
      <p>${data.metadata.industry}</p>
    </div>` : ''}
    ${data.metadata.targetAudience ? `
    <div class="metadata-item">
      <label>Cible</label>
      <p>${data.metadata.targetAudience}</p>
    </div>` : ''}
    ${data.metadata.competitors ? `
    <div class="metadata-item">
      <label>Concurrents</label>
      <p>${data.metadata.competitors}</p>
    </div>` : ''}
  </div>` : ''}

  ${data.sections.map(section => `
  <div class="section">
    <h2 class="section-title">${section.title}</h2>
    <div class="section-content">
      ${formatContent(section.content)}
      ${section.subsections?.map(sub => `
      <div class="subsection">
        <h3 class="subsection-title">${sub.title}</h3>
        ${formatContent(sub.content)}
      </div>`).join('') || ''}
    </div>
  </div>`).join('')}

  <div class="footer">
    <p>Rapport généré par WebRenew • ${data.date}</p>
    <p>Ce rapport est basé sur une analyse IA et doit être complété par une étude approfondie.</p>
  </div>
</body>
</html>`;
}

function formatContent(content: string): string {
  return content
    .split('\n')
    .map(line => {
      line = line.trim();
      if (!line) return '';
      if (line.startsWith('- ') || line.startsWith('* ')) {
        return `<li>${line.substring(2)}</li>`;
      }
      if (line.startsWith('**') && line.endsWith('**')) {
        return `<p><strong>${line.slice(2, -2)}</strong></p>`;
      }
      return `<p>${line}</p>`;
    })
    .join('')
    .replace(/<li>/g, '<ul><li>')
    .replace(/<\/li>(?!<li>)/g, '</li></ul>')
    .replace(/<\/ul><ul>/g, '');
}

// Fonction pour télécharger le PDF via window.print()
export function downloadReportAsPDF(data: ReportData): void {
  const html = generateReportHTML(data);
  const printWindow = window.open('', '_blank');
  
  if (printWindow) {
    printWindow.document.write(html);
    printWindow.document.close();
    
    printWindow.onload = () => {
      setTimeout(() => {
        printWindow.print();
      }, 250);
    };
  }
}

// Export en téléchargement HTML
export function downloadReportAsHTML(data: ReportData, filename: string): void {
  const html = generateReportHTML(data);
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${filename}.html`;
  a.click();
  URL.revokeObjectURL(url);
}
