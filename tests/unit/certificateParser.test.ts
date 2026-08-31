import { describe, it, expect } from 'vitest';
import { parseCertificateTextHeuristic } from '../../src/services/extraction/certificateParser';

describe('Certificate Heuristic Parser (Standard Mode)', () => {
  it('extracts title, issuer, recipient, duration and date from certificate text', () => {
    const rawText = `
      CERTIFICATE OF COMPLETION
      Python Programming Masterclass
      Cisco Networking Academy
      This certificate is awarded to John Doe.
      40 Hours of coursework
      August 2026
      Credential ID: CISCO-998811
      Verify at https://cisco.com/verify/CISCO-998811
    `;

    const result = parseCertificateTextHeuristic(rawText);

    expect(result.issuer).toBe('Cisco Networking Academy');
    expect(result.recipient).toBe('John Doe');
    expect(result.duration).toContain('40 Hours');
    expect(result.credentialId).toBe('CISCO-998811');
    expect(result.verificationUrl).toBe('https://cisco.com/verify/CISCO-998811');
    expect(result.issueDate).toBe('August 2026');
    expect(result.confidence).toBeGreaterThanOrEqual(80);
  });

  it('handles sparse certificate text with lower confidence', () => {
    const rawText = `
      Some unknown document
      Passed test
    `;

    const result = parseCertificateTextHeuristic(rawText);

    expect(result.issuer).toBeNull();
    expect(result.recipient).toBeNull();
    expect(result.confidence).toBeLessThan(60);
  });
});
