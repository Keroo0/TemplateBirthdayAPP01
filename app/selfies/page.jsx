import teks from "../../teks";
import { redirect } from "next/navigation";
import { authorized, setSession } from "./session";
import { listPhotos, deletePhoto, photoName } from "../selfie-store";
import DeletePhoto from "./DeletePhoto";
import "./gallery.css";

export const metadata = {title:teks.galeri.judul};

async function login(data) {
  "use server";
  const ok = await setSession(data.get("password"));
  redirect(ok ? "/selfies" : "/selfies?error=1");
}

async function logout() {
  "use server";
  await setSession(null);
  redirect("/selfies");
}

async function remove(data) {
  "use server";
  if (!(await authorized())) redirect("/selfies");
  const name = data.get("name");
  if (typeof name !== "string" || !photoName.test(name)) return;
  await deletePhoto(name);
  redirect("/selfies");
}

const format = new Intl.DateTimeFormat("id-ID",{
  dateStyle:"medium",timeStyle:"medium",timeZone:"Asia/Jakarta"
});

export default async function Gallery({searchParams}) {
  const loggedIn = await authorized();
  const error = (await searchParams).error;
  const photos = loggedIn ? await listPhotos() : [];
  return <main className={"gallery " + (loggedIn ? "album-page" : "locked")}>
    <i className="tape" aria-hidden="true"/>
    <i className="art flowers top" aria-hidden="true"/>
    <h1>{teks.galeri.judul}</h1>
    {!loggedIn ? <form action={login} className="unlock">
      <label htmlFor="password">{teks.galeri.password}</label>
      <input id="password" name="password" type="password" required autoComplete="current-password"/>
      {error && <p role="alert">{teks.galeri.error}</p>}
      <button className="next">{teks.galeri.masuk}</button>
    </form> : <>
      <div className="toolbar">
        <span>{photos.length} {teks.galeri.foto}</span>
        <a href="/selfies">{teks.galeri.refresh}</a>
        <form action={logout}><button>{teks.galeri.keluar}</button></form>
      </div>
      {photos.length === 0 ? <p>{teks.galeri.kosong}</p> :
        <ul>{photos.map(({name,time})=>{
          const src = "/selfies/photo/" + name;
          const date = format.format(time) + teks.galeri.zona;
          return <li key={name}>
            <a href={src} target="_blank" rel="noopener" aria-label={teks.galeri.buka + date}>
              <img src={src} alt={teks.galeri.alt + date} width="900" height="1125" loading="lazy"/>
            </a>
            <time dateTime={new Date(time).toISOString()}>{date}</time>
            <a href={src} download={name}>{teks.galeri.unduh}</a>
            <DeletePhoto action={remove} name={name} label={teks.galeri.hapus} confirmText={teks.galeri.konfirmasiHapus}/>
          </li>;
        })}</ul>}
    </>}
  </main>;
}
