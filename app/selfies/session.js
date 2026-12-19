import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";

const cookie = "pia_gallery";
const lifetime = 60 * 60 * 4;
const secret = process.env.PIA_GALLERY_PASSWORD;

function equal(a,b) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x,y);
}

function signature(value) {
  return createHmac("sha256",secret).update("gallery:" + value).digest("base64url");
}

export async function authorized() {
  const token = (await cookies()).get(cookie)?.value;
  if (!secret || !token) return false;
  const [expires, nonce, mac] = token.split(".");
  if (!nonce || !mac || !(Number(expires) > Date.now())) return false;
  return equal(mac, signature(expires+"."+nonce));
}

export async function setSession(password) {
  const jar = await cookies();
  if(password === null) {
    jar.set(cookie,"",{path:"/selfies",maxAge:0});
    return;
  }
  if(!secret || typeof password !== "string" || !equal(password,secret)) return false;
  const value = (Date.now()+lifetime*1000) + "." + randomBytes(16).toString("hex");
  jar.set(cookie,value+"."+signature(value),{
    httpOnly:true, sameSite:"strict", path:"/selfies", maxAge:lifetime,
    secure:(await headers()).get("x-forwarded-proto")==="https"
  });
  return true;
}
