import { describe, expect, it } from 'vitest';
import request from 'supertest';
import { createApp } from './app.ts';

const app = createApp();

describe('API', () => {
  it('reports health', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  it('lists feels', async () => {
    const res = await request(app).get('/api/feels');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.feels)).toBe(true);
  });

  it('creates a feel and returns it in the list', async () => {
    const create = await request(app)
      .post('/api/feels')
      .send({ mood: 'based', note: 'automated test feel' });
    expect(create.status).toBe(201);
    expect(create.body.feel.mood).toBe('based');
    expect(create.body.feel.id).toBeTruthy();

    const list = await request(app).get('/api/feels');
    const notes = list.body.feels.map((f: { note: string }) => f.note);
    expect(notes).toContain('automated test feel');
  });

  it('rejects an invalid mood', async () => {
    const res = await request(app)
      .post('/api/feels')
      .send({ mood: 'euphoric', note: 'not a valid mood' });
    expect(res.status).toBe(400);
  });

  it('rejects an empty note', async () => {
    const res = await request(app)
      .post('/api/feels')
      .send({ mood: 'comfy', note: '   ' });
    expect(res.status).toBe(400);
  });
});
