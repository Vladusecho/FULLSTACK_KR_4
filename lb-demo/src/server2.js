import { createApp } from './app.js';

const PORT = 3002;
const app = createApp('backend-2', PORT);
app.listen(PORT, () => {
  console.log(`backend-2 running on http://localhost:${PORT}`);
});
