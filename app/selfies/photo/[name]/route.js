import { authorized } from "../../session";
import { photoName, readPhoto } from "../../../selfie-store";

const headers = {
  "Cache-Control":"private, no-store",
  "X-Content-Type-Options":"nosniff",
  "Cross-Origin-Resource-Policy":"same-origin",
};

export async function GET(request,{params}) {
  if(!await authorized()) return new Response(null,{status:401,headers});
  const {name} = await params;
  if (!photoName.test(name)) return new Response(null,{status:404,headers});
  try {
    const data = await readPhoto(name);
    if (!data) return new Response(null,{status:404,headers});
    return new Response(data, {headers:{...headers, "Content-Type":"image/jpeg"}});
  } catch {
    return new Response(null,{status:404,headers});
  }
}
