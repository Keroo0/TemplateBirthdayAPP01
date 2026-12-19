import teks from "../teks";
import "./style.css";

export const metadata = {
  title: teks.umum.judul,
  icons: { icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ctext y='27' font-size='27'%3E%F0%9F%8E%82%3C/text%3E%3C/svg%3E" }
};
export const viewport = { themeColor: "#dce8ef" };

export default function Layout({ children }) {
  return <html lang="id"><body>{children}</body></html>;
}
