import 'dotenv/config';
import app from './app.js';
import { connectDatabase } from './config/database.js';

const port = Number(process.env.PORT) || 4000;

try {
  await connectDatabase();
  app.listen(port, () => {
    console.log(`Creative Studio API listening on port ${port}`);
  });
} catch (error) {
  console.error('Unable to start API:', error.message);
  process.exitCode = 1;
}
