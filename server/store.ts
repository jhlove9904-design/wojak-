import { randomUUID } from 'node:crypto';
import type { CreateFeelInput, Feel, Mood } from '../shared/types.ts';
import { MOODS } from '../shared/types.ts';

// Simple in-memory store. Good enough for a demo; swap for a real
// database when persistence across restarts is required.
const feels: Feel[] = [];

export function listFeels(): Feel[] {
  return [...feels].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function isMood(value: unknown): value is Mood {
  return typeof value === 'string' && (MOODS as readonly string[]).includes(value);
}

export function addFeel(input: CreateFeelInput): Feel {
  const feel: Feel = {
    id: randomUUID(),
    mood: input.mood,
    note: input.note.trim(),
    createdAt: new Date().toISOString(),
  };
  feels.push(feel);
  return feel;
}

export function seed(): void {
  if (feels.length > 0) return;
  addFeel({ mood: 'comfy', note: 'wrapped in a blanket, sipping coffee' });
  addFeel({ mood: 'stonks', note: 'portfolio only went up today' });
}
