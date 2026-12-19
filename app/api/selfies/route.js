import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import sharp from "sharp";
import { selfieDir } from "../../selfie-store";

export const runtime = "nodejs";
const limit = 2 * 1024 * 1024;
const reject = status => new Response(null, { status });

export async function POST(request) {
  const headers = request.headers;
  const origin = URL.parse(headers.get("origin"));
  if (!origin || origin.host !== headers.get("host") ||
      headers.get("x-photo-consent") !== "save-for-creator") return reject(403);
  if (headers.get("content-type") !== "image/jpeg" || !request.body) return reject(415);
  if (Number(headers.get("content-length")) > limit) return reject(413);

  let jpeg;
  try {
    const chunks = [];
    let bytes = 0;
    for await (const chunk of request.body) {
      bytes += chunk.length;
      if (bytes > limit) return reject(413);
      chunks.push(chunk);
    }
    const source = Buffer.concat(chunks);
    if (source[0] !== 255 || source[1] !== 216) return reject(415);
    const frame = sharp(source, { limitInputPixels: 900 * 1125 });
    const {format, width, height} = await frame.metadata();
    if (format !== "jpeg" || width !== 900 || height !== 1125) return reject(422);
    jpeg = await frame.jpeg({quality:92}).toBuffer();
  } catch {
    return reject(422);
  }

  try {
    await mkdir(selfieDir, {recursive:true, mode:0o700});
    const name = new Date().toISOString().slice(0,10) + "-" + randomUUID() + ".jpg";
    await writeFile(path.join(selfieDir, name), jpeg, {flag:"wx", mode:0o600});
    return new Response(null, {status:201, headers:{"Cache-Control":"no-store"}});
  } catch {
    return reject(503);
  }
}
