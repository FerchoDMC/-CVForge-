import { describe, it, expect } from 'vitest';
import { createEmptyCVProfile } from '../../src/utils/defaults';

describe('CVProfile Defaults & Backup Serialization', () => {
  it('generates a valid initial CVProfile with default categories', () => {
    const cv = createEmptyCVProfile('Test Resume');

    expect(cv.title).toBe('Test Resume');
    expect(cv.personalInfo).toBeDefined();
    expect(cv.skills).toHaveLength(4);
    expect(cv.selectedTemplateId).toBe('minimal');
  });

  it('serializes and deserializes cleanly for project import/export (.cvforge.json)', () => {
    const cv = createEmptyCVProfile('Export Test');
    cv.personalInfo.firstName = 'Maria';
    cv.personalInfo.lastName = 'Gomez';
    cv.personalInfo.headline = 'DevOps Specialist';

    const jsonString = JSON.stringify(cv);
    const restored = JSON.parse(jsonString);

    expect(restored.personalInfo.firstName).toBe('Maria');
    expect(restored.personalInfo.headline).toBe('DevOps Specialist');
  });
});
