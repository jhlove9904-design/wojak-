import { createApp } from './app.ts';
import { seed } from './store.ts';

const PORT = Number(process.env.SERVER_PORT ?? 3001);

seed();

const app = createApp();

app.listen(PORT, () => {
  console.log(`[server] API listening on http://localhost:${PORT}`);
});
