import { createApp } from './app.js';

const PORT = Number(process.env.PORT) || 3000;
const SERVER_NAME = process.env.SERVER_NAME || `backend-${PORT}`;

const app = createApp(SERVER_NAME, PORT);
app.listen(PORT, () => {
  console.log(`${SERVER_NAME} running on http://0.0.0.0:${PORT}`);
});
