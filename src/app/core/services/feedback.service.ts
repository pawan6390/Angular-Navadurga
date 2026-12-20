import { Injectable, signal } from '@angular/core';

export interface FeedbackEntry {
  name: string;
  email: string;
  message: string;
  savedAt: string;
}

const STORAGE_KEY = 'navadurga.feedback';

/**
 * There is no backend, so nothing is ever sent anywhere. Entries are kept in this
 * browser's localStorage so the form has something real to do and can be tested.
 */
@Injectable({ providedIn: 'root' })
export class FeedbackService {
  private readonly entries = signal<FeedbackEntry[]>(this.read());
  readonly savedEntries = this.entries.asReadonly();

  save(entry: Omit<FeedbackEntry, 'savedAt'>): boolean {
    const next = [{ ...entry, savedAt: new Date().toISOString() }, ...this.entries()];
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Private mode or a full quota: the form still succeeds for this session only.
      this.entries.set(next);
      return false;
    }
    this.entries.set(next);
    return true;
  }

  clear(): void {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Nothing to clean up if storage is unavailable.
    }
    this.entries.set([]);
  }

  private read(): FeedbackEntry[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? (parsed as FeedbackEntry[]) : [];
    } catch {
      return [];
    }
  }
}
