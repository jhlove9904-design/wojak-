export type Mood = 'comfy' | 'stonks' | 'not-stonks' | 'doomer' | 'based';

export interface Feel {
  id: string;
  mood: Mood;
  note: string;
  createdAt: string;
}

export interface CreateFeelInput {
  mood: Mood;
  note: string;
}

export const MOODS: readonly Mood[] = [
  'comfy',
  'stonks',
  'not-stonks',
  'doomer',
  'based',
] as const;
