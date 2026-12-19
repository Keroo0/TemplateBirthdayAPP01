import path from "node:path";
import { mkdir, readdir, stat, readFile, lstat, writeFile, unlink } from "node:fs/promises";
import { put, list, get, del } from "@vercel/blob";

export const selfieDir = path.resolve(process.env.PIA_SELFIE_DIR || ".private/selfies");
export const photoName = /^\d{4}-\d{2}-\d{2}-[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}\.jpg$/;
const useBlob = Boolean(process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN);

export async function savePhoto(name, jpeg) {
  if (useBlob) {
    await put(name, jpeg, {access:"private", contentType:"image/jpeg", addRandomSuffix:false});
    return;
  }
  await mkdir(selfieDir,{recursive:true, mode:0o700});
  await writeFile(path.join(selfieDir,name), jpeg, {flag:"wx", mode:0o600});
}

export async function readPhoto(name) {
  if (useBlob) {
    const result = await get(name, {access:"private"});
    return result?.statusCode === 200 ? result.stream : null;
  }
  try {
    const file = path.join(selfieDir,name);
    if (!(await lstat(file)).isFile()) return null;
    return await readFile(file);
  } catch {
    return null;
  }
}

export async function deletePhoto(name) {
  if (useBlob) {
    await del(name);
    return;
  }
  try {
    await unlink(path.join(selfieDir,name));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
}

export async function listPhotos() {
  if (useBlob) {
    const {blobs} = await list({limit:1000});
    return blobs
      .filter(({pathname}) => photoName.test(pathname))
      .map(({pathname, uploadedAt}) => ({name:pathname, time:new Date(uploadedAt).getTime()}))
      .sort((a,b)=>b.time-a.time);
  }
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
