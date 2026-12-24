import fs from 'node:fs/promises';
import path from 'node:path';

export async function readJson(filePath, fallback) {
  try {
    const data = await fs.readFile(filePath, 'utf8');
    try {
      return JSON.parse(data);
    } catch {
      throw new Error(`Data file is corrupted: ${filePath}. Please fix or remove the file before continuing.`);
    }
  } catch (error) {
    if (error && error.code === 'ENOENT') {
      return fallback;
    }
    throw error;
  }
}

export async function writeJson(filePath, data) {
  const dir = path.dirname(filePath);
  await fs.mkdir(dir, { recursive: true });
  const tempPath = `${filePath}.${process.pid}.tmp`;
  const content = `${JSON.stringify(data, null, 2)}\n`;
  await fs.writeFile(tempPath, content, 'utf8');
  await fs.rename(tempPath, filePath);
}
