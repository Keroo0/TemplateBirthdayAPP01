import path from "node:path";
import { readdir, stat } from "node:fs/promises";

export const selfieDir = path.resolve(process.env.PIA_SELFIE_DIR || ".private/selfies");
export const photoName = /^\d{4}-\d{2}-\d{2}-[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}\.jpg$/;

export async function listPhotos() {
  let entries;
  try {
    entries = await readdir(selfieDir, {withFileTypes:true});
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
  const files = entries.filter(entry => entry.isFile() && photoName.test(entry.name));
  const photos = await Promise.all(files.map(async ({name}) => {
    const {mtimeMs} = await stat(path.join(selfieDir,name));
    return {name, time:mtimeMs};
  }));
  return photos.sort((a,b)=>b.time-a.time);
}
