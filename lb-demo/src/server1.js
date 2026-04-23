import { createApp } from './app.js';

const PORT = 3001;
const app = createApp('backend-1', PORT);
app.listen(PORT, () => {
  console.log(`backend-1 running on http://localhost:${PORT}`);
});
