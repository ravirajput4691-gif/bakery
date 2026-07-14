/**
 * ============================================================
 *  SUBMISSIONS STORE — DATABASE-READY ABSTRACTION
 * ============================================================
 * This module defines a simple storage interface for form
 * submissions (contact messages, order enquiries, custom cake
 * requests). It currently persists to an in-memory array, which
 * is enough for demos and local development, but is intentionally
 * shaped so a real database can be dropped in without changing
 * any calling code in the API routes.
 *
 * TO CONNECT A REAL DATABASE:
 *   1. Pick a provider (Postgres/Supabase, MongoDB, PlanetScale, etc).
 *   2. Implement the same three methods (`insert`, `all`, `clear`)
 *      against that provider, e.g. using an ORM (Prisma/Drizzle) or
 *      a client SDK.
 *   3. Replace the `memoryStore` export below with your
 *      implementation — no other file needs to change.
 *
 * NOTE: In-memory storage is NOT persistent across serverless
 * cold starts or multiple instances/deployments. It exists here
 * purely so the app is functional out of the box before a real
 * database is connected.
 */

export type SubmissionType = "contact" | "order-enquiry" | "custom-cake";

export interface StoredSubmission<T = Record<string, unknown>> {
  id: string;
  type: SubmissionType;
  data: T;
  createdAt: string; // ISO timestamp
}

interface SubmissionsStore {
  insert: <T>(type: SubmissionType, data: T) => Promise<StoredSubmission<T>>;
  all: () => Promise<StoredSubmission[]>;
  clear: () => Promise<void>;
}

// Module-level array persists for the lifetime of the server process.
const records: StoredSubmission[] = [];

function generateId(): string {
  return `sub_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export const memoryStore: SubmissionsStore = {
  async insert<T>(type: SubmissionType, data: T) {
    const record: StoredSubmission<T> = {
      id: generateId(),
      type,
      data,
      createdAt: new Date().toISOString(),
    };
    records.push(record as StoredSubmission);
    return record;
  },
  async all() {
    return records;
  },
  async clear() {
    records.length = 0;
  },
};

// Swap this export for a real database-backed implementation later.
export const submissionsStore: SubmissionsStore = memoryStore;
