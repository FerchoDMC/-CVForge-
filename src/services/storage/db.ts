import Dexie, { type Table } from 'dexie';
import type { CVProfile } from '../../models/cv';
import type { DocumentItem } from '../../models/document';

export interface AppSetting {
  key: string;
  value: unknown;
}

export class CVForgeDatabase extends Dexie {
  cvProfiles!: Table<CVProfile, string>;
  documents!: Table<DocumentItem, string>;
  appSettings!: Table<AppSetting, string>;

  constructor() {
    super('CVForgeDB');
    this.version(1).stores({
      cvProfiles: 'id, updatedAt, title',
      documents: 'id, cvId, filename, processingStatus, createdAt',
      appSettings: 'key',
    });
  }
}

export const db = new CVForgeDatabase();
