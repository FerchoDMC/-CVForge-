import type { CertificationExtractionResult } from '../../models/ai';

export function parseCertificateTextHeuristic(text: string): CertificationExtractionResult {
  const normalized = text.replace(/\r\n/g, '\n').trim();
  const lines = normalized.split('\n').map((l) => l.trim()).filter(Boolean);

  let title: string | null = null;
  let issuer: string | null = null;
  let recipient: string | null = null;
  let issueDate: string | null = null;
  const expirationDate: string | null = null;
  let duration: string | null = null;
  let credentialId: string | null = null;
  let verificationUrl: string | null = null;

  // 1. Recipient extraction ("Awarded to", "This is to certify that", "Otorgado a", "Certifica a")
  const recipientMatch = normalized.match(
    /(?:awarded\s+to|certify\s+that|conferred\s+upon|otorgado\s+a|certifica\s+a|presented\s+to)\s+([A-ZÁÉÍÓÚÑa-z\s]{3,40})/i
  );
  if (recipientMatch && recipientMatch[1]) {
    recipient = recipientMatch[1].trim();
  }

  // 2. Issuer extraction (Cisco, Coursera, Udemy, edX, LinkedIn Learning, Google, AWS, Microsoft, Oracle, University)
  const issuerKeywords = [
    'Cisco Networking Academy',
    'Cisco',
    'Coursera',
    'Udemy',
    'edX',
    'LinkedIn Learning',
    'Platzi',
    'Google',
    'Amazon Web Services',
    'AWS',
    'Microsoft',
    'Oracle',
    'Stanford University',
    'MIT',
    'Universidad Nacional',
  ];

  for (const kw of issuerKeywords) {
    if (new RegExp(kw, 'i').test(normalized)) {
      issuer = kw;
      break;
    }
  }

  // 3. Duration extraction ("40 hours", "40 Horas", "10 weeks", "30 hrs")
  const durationMatch = normalized.match(/(\d+\s*(?:hours|horas|hrs|hours\s+of\s+coursework|semanas|weeks))/i);
  if (durationMatch) {
    duration = durationMatch[0].trim();
  }

  // 4. Credential ID extraction
  const credMatch = normalized.match(/(?:Credential\s*ID|Certificate\s*ID|ID\s*de\s*credencial|Verify\s*Code|ID)[:\s]+([A-Z0-9-]{6,30})/i);
  if (credMatch) {
    credentialId = credMatch[1].trim();
  }

  // 5. Verification URL extraction
  const urlMatch = normalized.match(/(https?:\/\/[^\s"'<>]+(?:verify|certificate|credentials)[^\s"'<>]*)/i);
  if (urlMatch) {
    verificationUrl = urlMatch[0].trim();
  }

  // 6. Issue Date extraction (Month YYYY or YYYY-MM)
  const dateMatch = normalized.match(
    /(?:January|February|March|April|May|June|July|August|September|October|November|December|Enero|Febrero|Marzo|Abril|Mayo|Junio|Julio|Agosto|Septiembre|Octubre|Noviembre|Diciembre)\s+\d{4}|\b\d{4}[-/]\d{2}\b|\b\d{2}[-/]\d{4}\b/i
  );
  if (dateMatch) {
    issueDate = dateMatch[0].trim();
  }

  // 7. Title heuristic: Usually line before/after recipient or line containing "Certificate of", "Python", "React", etc.
  const titleKeywords = [
    'Certificate of Completion',
    'Certificado de Finalización',
    'Certificate of Achievement',
    'Professional Certificate',
  ];

  for (const line of lines) {
    if (titleKeywords.some((tk) => line.toLowerCase().includes(tk.toLowerCase()))) {
      title = line;
      break;
    }
  }

  if (!title) {
    // Look for technical topics or first prominent line
    const topicLine = lines.find((l) =>
      /python|javascript|typescript|react|fullstack|cybersecurity|devops|aws|cloud|scrum|data\s+science/i.test(l)
    );
    if (topicLine) {
      title = topicLine;
    } else {
      title = lines[0] || 'Certificado';
    }
  }

  // Calculate confidence score (0-100)
  let score = 30; // base score for text presence
  if (title) score += 20;
  if (issuer) score += 20;
  if (recipient) score += 15;
  if (issueDate) score += 10;
  if (duration || credentialId) score += 5;

  return {
    title: title || 'Certificado',
    issuer,
    recipient,
    issueDate,
    expirationDate,
    duration,
    credentialId,
    verificationUrl,
    confidence: Math.min(score, 100),
  };
}
