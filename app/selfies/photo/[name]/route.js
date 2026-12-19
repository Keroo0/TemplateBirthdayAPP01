import { readFile, lstat } from "node:fs/promises";
import path from "node:path";
import { authorized } from "../../session";
import { selfieDir, photoName } from "../../../selfie-store";

const headers = {
  "Cache-Control":"private, no-store",
  "X-Content-Type-Options":"nosniff",
  "Cross-Origin-Resource-Policy":"same-origin",
};

export async function GET(request,{params}) {
  if(!await authorized()) return new Response(null,{status:401,headers});
  const {name} = await params;
  if (!photoName.test(name)) return new Response(null,{status:404,headers});
  const file = path.join(selfieDir,name);
  try {
    if (!(await lstat(file)).isFile()) return new Response(null,{status:404,headers});
    const data = await readFile(file);
    return new Response(data, {headers:{...headers, "Content-Type":"image/jpeg"}});
  } catch {
    return new Response(null,{status:404,headers});
  }
}
