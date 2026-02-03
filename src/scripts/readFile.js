import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

try {
  const messagePath = join(__dirname, '../../data/message.txt');
  const data = readFileSync(messagePath, 'utf8');
  console.log(data);
} catch (err) {
  console.error('Error reading file:', err);
}
