import type { Certification } from './cv';

export type DocumentProcessingStatus = 'pending' | 'processing' | 'success' | 'error';

export interface DocumentItem {
  id: string;
  cvId: string;
  filename: string;
  mimeType: string;
  size: number;
  extractedText: string;
  blobData?: Blob;
  processingStatus: DocumentProcessingStatus;
  extractedData?: Partial<Certification>;
  confidenceScore?: number;
  errorMessage?: string;
  createdAt: string;
}
