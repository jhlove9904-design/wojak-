import type { CreateFeelInput, Feel } from '../shared/types.ts';

async function parse<T>(res: Response): Promise<T> {
  const data = (await res.json()) as T & { error?: string };
  if (!res.ok) {
    throw new Error(data.error ?? `Request failed with status ${res.status}`);
  }
  return data;
}

export async function fetchFeels(): Promise<Feel[]> {
  const res = await fetch('/api/feels');
  const data = await parse<{ feels: Feel[] }>(res);
  return data.feels;
}

export async function createFeel(input: CreateFeelInput): Promise<Feel> {
  const res = await fetch('/api/feels', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  const data = await parse<{ feel: Feel }>(res);
  return data.feel;
}
