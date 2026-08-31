import '@testing-library/jest-dom';
import { vi } from 'vitest';

// Mock crypto.randomUUID for testing environment if needed
if (typeof crypto !== 'undefined' && !crypto.randomUUID) {
  crypto.randomUUID = () => 'test-uuid-1234-5678' as `${string}-${string}-${string}-${string}-${string}`;
}
