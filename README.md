<div align="center">

# 🎂 A Little Wish for Pia

**Kartu ulang tahun interaktif - sampul, kue, surat, kamera, dan scrapbook.**

[![Next.js](https://img.shields.io/badge/Next.js-16.5.3-black?logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19.3.1-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Node.js](https://img.shields.io/badge/Node.js-%E2%89%A522.13-5FA04E?logo=nodedotjs&logoColor=white)](https://nodejs.org)

</div>

---

## Daftar isi

- [Menjalankan kartu](#menjalankan-kartu)
- [Cara memakai](#cara-memakai)
- [Mengubah teks](#mengubah-teks)
- [Foto dan privasi](#foto-dan-privasi)
- [Galeri pemilik](#galeri-pemilik)
- [Aset](#aset)
- [Struktur proyek](#struktur-proyek)

## Menjalankan kartu

Butuh **Node.js 22.13 atau lebih baru**.

```bash
npm ci        # jika dependensi belum terpasang
npm run dev   # pengembangan
```

Buka <http://127.0.0.1:3000>.

Versi produksi lokal:

```bash
npm run build
npm start     # http://127.0.0.1:3000
```

Hentikan server dengan `Ctrl+C` sebelum bertukar mode.

## Cara memakai

1. Buka kejutan di sampul.
2. Ketuk kue untuk mulai. Mikrofon dinonaktifkan.
3. Tombol nada mengatur suara piano.
4. Setelah surat, Pia bisa melewati kamera.
5. Topi bisa dipindahkan dengan menyeret, mengetuk, atau tombol panah.

Kamera depan baru diminta setelah tombol buka kamera diketuk.

> [!NOTE]
> Kamera memerlukan konteks aman seperti `localhost` atau HTTPS. Alamat lokal komputer ini tidak bisa langsung dipakai dari HP lain. Lihat [panduan kamera MDN](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia).

Jika perangkat tidak mendukung [berbagi berkas](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share), gunakan **Unduh**.

## Mengubah teks

Semua tulisan ada di [`teks.js`](teks.js).

- **`npm run dev`** - simpan file, perubahan langsung terlihat.
- **Produksi** - build ulang sebelum memulai server.

## Foto dan privasi

Foto asli Pia tetap di folder sumber, di luar direktori publik. Tiga variasi pose pada Polaroid adalah hasil edit AI dari satu foto. Aset di `public` dapat diakses pengunjung - pertimbangkan izin penggunaan foto sebelum membagikan situs secara publik.

Undangan dan tombol kamera menjelaskan bahwa pembuat web bisa melihat setiap foto yang diambil.

| Aksi | Foto terkirim? |
| --- | --- |
| **Ambil & simpan foto**, lalu tunggu 3 detik | Ya Dikirim via `POST /api/selfies` |
| Membuka kamera saja | Tidak Tidak |
| Membatalkan hitung mundur | Tidak Tidak |
| Melewati kamera | Tidak Tidak |

Setiap pengambilan ulang membuat berkas baru. **Unduh** dan **Bagikan** tetap tersedia jika penyimpanan server gagal.

Server menerima JPEG 900 x 1125 hingga 2 MiB, lalu menyimpan ulang gambar tanpa metadata. Di Vercel, foto disimpan di Vercel Blob private store (`BLOB_READ_WRITE_TOKEN`). Di lokal, foto disimpan di `.private/selfies`. Foto bisa dihapus lewat tombol Hapus foto di galeri atau File Explorer.

## Galeri pemilik

Buka <http://127.0.0.1:3000/selfies>. Kata sandi ada di `.env.local` pada baris `PIA_GALLERY_PASSWORD` - masukkan hanya teks setelah tanda sama dengan.

```env
PIA_GALLERY_PASSWORD=ganti-dengan-kata-sandi-acak-yang-panjang
```

Pada instalasi baru, isi variabel tersebut sebelum menjalankan server. Jangan bagikan `.env.local`. Jika kata sandi diganti, mulai ulang server.

Foto terbaru muncul paling atas. **Muat ulang** mengambil daftar terbaru, ketuk foto untuk ukuran penuh, pilih **Unduh foto**, atau **Hapus foto** untuk menghapus permanen. Sesi berlaku empat jam - pilih **Keluar** setelah selesai, terutama di perangkat bersama.

Untuk penyimpanan alternatif, atur `PIA_SELFIE_DIR` ke folder privat persisten di luar direktori publik.

> [!WARNING]
> Versi ini disiapkan untuk pemakaian lokal. Untuk situs publik, siapkan penyimpanan persisten dengan akses terbatas, pembatasan unggahan, HTTPS, dan kebijakan penghapusan yang jelas.

## Aset

- **Font** - Caveat dan Lora beserta lisensi OFL di `public/assets`.
- **Musik** - disintesis melalui Web Audio.
- **Gambar** - dibuat dengan alat imagegen bawaan.

Stiker [Jarjit](public/assets/jarjit-pantun.webp) memakai [gambar transparan dari Upin & Ipin Wiki](https://static.wikia.nocookie.net/upinipin/images/1/13/4_jarjit.png/revision/latest) sesuai pose referensi. Pinggiran putih ditambahkan lewat CSS.

<details>
<summary><strong>Prompt - Pose transparan</strong> (public/assets/poses.png)</summary>

> Image edit for a scrapbook: create ONE wide transparent PNG photographic cutout sheet, aspect ratio 3:2, of the same young woman in the supplied photo in three separate poses, side by side. Use the exact person from the image as the identity reference. Keep face closely recognizable, same features, eyes, gentle expression, mauve pink hijab, black sleeves with original checked cuffs and outfit, natural skin texture. NO stylization, use natural real photo detail. Completely remove the original background, bench, signage and surroundings. No text, no outlines, no frames, no additional characters, no shadows behind. Transparent alpha everywhere except the three cutouts. Exactly three isolated upper body portraits, occupying THREE EQUAL VERTICAL COLUMNS, center faces at 1/6, 3/6, 5/6 of image width, tallest possible subject within each column from top of head to waist. All the same portrait size. Clear transparent space between all figures, no overlap. Left: retain the original photo pose, small closed lip smile and head tilt, hands down. Middle: she's turning slightly to the left with a small smile and a little peace sign near her cheek with one hand. Right: she is smiling with her chin gently resting on her closed hand, looking at the camera, slight head tilt in opposite direction. Preserve full modest hijab coverage, original colors and clothing, realistic correct anatomy.

</details>

<details>
<summary><strong>Prompt - Cat air</strong> (public/assets/watercolors.png)</summary>

> Generate one square TRANSPARENT PNG asset sheet of hand painted watercolor illustrations for a handmade birthday scrapbook. Exactly FOUR quadrants of equal sizes, no visible grid lines, never overlap. Each quadrant separated with a little clear padding. Vibrant luminous colors, beautifully detailed traditional children's book watercolor with fine delicate colored pencil outlines, paper grain inside paint, charming Japanese stationery aesthetic. No text, no typography, no borders, no white sticker outlines, no background of any sort.
> TOP LEFT quadrant (x0-50%, y0-50%): One gorgeous round strawberry shortcake birthday cake on a flat scalloped sky-blue porcelain plate, front slightly above view, fairly wide not too tall, maximum size within quadrant. White whipped cream with elaborate vintage piped swags, a pretty powder BLUE satin bow at the front, ripe red strawberries, blueberries and tiny white daisies on top. One single slender upright blue-and-white striped candle in the exact horizontal center of the cake with a dark wick at the top. Candle MUST BE UNLIT, the flame will be added in code. No pedestal.
> TOP RIGHT quadrant: Airy beautiful diagonal botanical corner arrangement of cornflower BLUE forget-me-nots in varying sizes with golden centers, interspersed with a few white daisies, long leafy sage-green stems and small buds. Flowers fanning upward and outward, forming an upside down L to decorate the top left corner of a greeting card, blossoms densely clustered in upper left part of quadrant, a long diminishing spray to right and downward. No container.
> BOTTOM LEFT quadrant: a beautiful whimsical bouquet of powder blue forget-me-nots, white daisies and sage foliage wrapped in kraft paper with a soft blue ribbon bow. Tilted pointing to upper right. Isolated.
> BOTTOM RIGHT quadrant: Two SEPARATE smaller items one ABOVE the other, gap between them. Upper item is a chunky half unwrapped milk chocolate bar with silver foil and dusty pastel blue wrapper, tilted slightly, little heart on wrapper. Lower item is a cute peach colored sticking plaster band-aid with a red heart at center, tilted slightly. Entirely separate. All items fully visible and entirely within their assigned quadrants.

</details>

## Struktur proyek

```text
app/        halaman dan API (selfies)
assets/     foto sumber asli (tidak dipublikasikan)
public/     aset publik: poses, watercolors, Jarjit, font
teks.js     semua teks kartu
.private/   simpanan foto selfie (server)
```

---

<div align="center">

TemplateBirthdayAPP01

</div>
