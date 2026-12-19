import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

// Inspect MP4 track handlers rather than trusting muted playback or filenames.
function handlers(buffer, start = 0, end = buffer.length) {
  const result = [];
  for (let offset = start; offset + 8 <= end;) {
    let size = buffer.readUInt32BE(offset);
    const type = buffer.toString('ascii', offset + 4, offset + 8);
    let header = 8;
    if (size === 1) {
      size = Number(buffer.readBigUInt64BE(offset + 8));
      header = 16;
    } else if (size === 0) size = end - offset;
    if (size < header || offset + size > end) throw new Error('Invalid MP4 box');
    if (['moov', 'trak', 'mdia'].includes(type)) {
      result.push(...handlers(buffer, offset + header, offset + size));
    } else if (type === 'hdlr') {
      result.push(buffer.toString('ascii', offset + header + 8, offset + header + 12));
    }
    offset += size;
  }
  return result;
}

let checked = 0;
async function inspect(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) await inspect(file);
    else if (/\.(mp4|m4v|mov)$/i.test(entry.name)) {
      const tracks = handlers(await readFile(file));
      if (!tracks.includes('vide')) throw new Error(`No video track: ${file}`);
      if (tracks.includes('soun')) throw new Error(`Audio track must be removed: ${file}`);
      checked++;
    }
  }
}
await inspect('public');
console.log(`Verified ${checked} published videos: no audio tracks.`);
