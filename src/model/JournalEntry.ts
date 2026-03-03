export type Mood = "happy" | "neutral" | "sad" | "anxious" | "excited";

export const VALID_MOODS: Mood[] = ["happy", "neutral", "sad", "anxious", "excited"];

export function isMood(value: string): value is Mood {
  return (VALID_MOODS as string[]).includes(value);
}

export interface IJournalEntry {
  id: string;
  content: string;
  mood?: Mood;
  createdAt: Date;
  updatedAt: Date;
}

export class JournalEntry implements IJournalEntry {
  id: string;
  content: string;
  mood?: Mood;
  createdAt: Date;
  updatedAt: Date;

  constructor(id: string, content: string, mood?: Mood) {
    this.id = id;
    this.content = content;
    this.mood = mood;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  updateContent(newContent: string): void {
    this.content = newContent;
    this.updatedAt = new Date();
  }
}

export function createJournalEntry(id: string, content: string, mood?: Mood): IJournalEntry {
  return new JournalEntry(id, content, mood);
}