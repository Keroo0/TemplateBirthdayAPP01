// Edit tulisan di dalam tanda petik. Simpan file ini untuk melihat perubahan saat npm run dev.
// Gunakan \n untuk baris baru. Di dalam surat, *teks* tampil miring.
// Biarkan nama bagian, {nomor}, dan {total} tetap seperti semula.
const teks = {
  umum: {
    judul: "A Little Wish for Pia",
    musikOff: "Matikan musik",
    musikOn: "Nyalakan musik",
    halaman: "Halaman {nomor} dari {total}"
  },

  pembuka: {
    judul: [
      "OH ini",
      "princess kita",
      "yang lagi ultah!"
    ],
    foto: "Pia tersenyum",
    caption: "Birthday girl ♡",
    tombol: "Buka kejutan →"
  },

  kue: {
    selamat: "Happy Birthday!",
    sapaan: "Make a wish, Pia!",
    label: "Tiup lilin",
    setelah: "Yeay, lilinnya mati!\nSemoga doanya bisa di kabulin satu satu.",
    pesan: "Sambil nunggu kuenya jadi, merem bentar.\nMau minta apa tahun ini?\nBisikin dalam hati aja, tenang aja aku nggak nguping kok wkwk.",
    petunjuk: "Coba, Cantik, tiup dulu lilinnya ♡",
    ketuk: "Ketuk di mana aja buat tiup"
  },

  album: {
    judul: "Nah, ini nih senyumnya!",
    caption: [
      "Senyum dikit…",
      "Peace dulu ✌",
      "Anjay!"
    ],
    foto: "Kreasi foto Pia ",
    pesan: "Oh ini orang yang suka galau itu.\nenakan liat kamu senyum padahal",
    tombol: "Mana nih kadonya? →"
  },

  hadiah: {
    judul: "Pia’s Birthday Starter Pack",
    pesan: "Bekal buat umur baru nih.\nCoba pencet satu-satu, jangan ada yang kelewat!",
    chocolate: "Chocolate",
    chocolatePesan: "Buat jaga-jaga kalau hari kamu lagi pahit. Sayangnya ini cokelat digital, jadi makannya juga pakai imajinasi, wkwk.",
    bandage: "Bandage",
    bandagePesan: "Kalau lagi capek, istirahat dulu, ya. Nggak semua hal harus beres hari ini. Termasuk galau, hehe.",
    bouquet: "Blue Flowers",
    bouquetPesan: "Ini buat kamu. Nggak perlu disiram, nggak bakal layu. Kalo mau yg asli tolong petik sendiri",
    sudah: ", sudah dibuka",
    progres: "hadiah dibuka",
    akhir: "Eh, masih ada satu lagi.\nAgak panjang dikit, tapi tenang gak nyampe taun depan kok.",
    lanjut: "Buka hadiah terakhir →",
    tutup: "Tutup"
  },

  amplop: {
    judul: "Omagaaa ada pesan nich!",
    label: "Buka amplop",
    tujuan: "To: Pia",
    catatan: "For your special day.",
    petunjuk: "Psst… ketuk amplopnya!"
  },

  surat: {
    sapaan: "Dear Pia,",
    isi: [
      "Happy birthday, Princess! 👑",
      "Sorry nih agak telat. Awalnya aku cuma mau ngucapin happy birthday kaya biasa, tapi keknya  aku mau kasih sesuatu yang sedikit berbeda. Semoga suka yaa, kalau nggak suka pura-pura suka aja, wkwk.",
      "Selamat bertambah umur, Pia. Semoga panjang umur, sehat selalu, dilancarkan rezekinya, dimudahkan segala urusannya, dan dikelilingi orang-orang yang tulus sama kamu.",
      "Semoga semua hal yang sedang kamu usahakan mendapatkan hasil yang terbaik, dan doa-doa yang selama ini kamu simpan diam-diam bisa terwujud satu per satu.",
      "Semoga di umur yang baru ini lebih banyak senyumnya, lebih sedikit sedihnya, lebih banyak jalan-jalannya, dan tentunya lebih sedikit galaunya, hehe.",
      "*I hope this year is kind to you. I hope you experience beautiful things, meet wonderful people, and create memories that you'll always be happy to remember.*",
      "Mungkin nggak semua hari akan berjalan sesuai keinginanmu, tapi semoga selalu ada hal kecil yang bisa bikin kamu tersenyum di setiap harinya.",
      "Pokoknya, jangan lupa bahagia dan tersenyum soalnya aku ikut seneng jga klo liat kamu seneng.",
      "Oh iya, ada pantun nih dari jarjit.",
      "**Duee tigee ikan teri,**\n**Maaf telat ya, Tuan Puteri.** 👑",
      "*May this chapter be your favorite one yet.*"
    ],
    penutup: "-kero",
    lanjut: "Ada satu lagi →"
  },

  ajakan: {
    judul: "Satu foto dulu, dong!",
    pesan: "Mana coba princess kita yang lagi ultah hari ini?\nSini, photobox-nya udah buka!",
    info: "Setiap selfie yang kamu ambil otomatis dikirim ke server. Kamu juga boleh langsung lanjut tanpa foto.",
    buka: "Yuk, buka kamera!",
    lewati: "Hehe, malu. Skip aja"
  },

  penutup: {
    judul: "There she is, the birthday girl!",
    selfie: "Selfie ulang tahun Pia",
    foto: "Pia tersenyum",
    caption: "Birthday princess!",
    pesan: "Semoga besok, lusa, sampai ulang tahun berikutnya,\nada aja yang bikin kamu senyum kayak gini.\nKeep that beautiful smile of yours, Pia.",
    salam: "Happy Birthday, Pia!",
    ulang: "Lagi dong ↻"
  },

  kamera: {
    judul: "Birthday Photo Booth",
    hasil: "Cakep banget, kan?!",
    bingkai1: "Blue Blossom",
    bingkai2: "Pink Ribbon",
    bingkai3: "Birthday Princess",
    caption: "Happy Birthday, Pia!",
    bagikanGagal: "Berbagi langsung belum tersedia. Unduh fotonya lalu bagikan dari galeri, ya.",
    proses: "Menyimpan foto…",
    sukses: "Foto tersimpan dan bisa dilihat pembuat web. ✓",
    gagal: "Penyimpanan belum terkonfirmasi. Kamu masih bisa mengunduh foto ini.",
    error: "Kamera belum bisa dibuka. Cek izin kamera dan pastikan halaman dibuka lewat HTTPS atau localhost.",
    coba: "Coba lagi",
    izin: "Menunggu izin kamera…",
    petunjuk: "Geser topinya dulu, pilih frame, terus senyuuum!",
    info: "Setiap foto otomatis disimpan di server dan bisa dilihat pembuat anonim web ini, termasuk saat kamu foto ulang.",
    batal: "Batalkan foto",
    ambil: "Ambil & simpan foto · 3 detik",
    ulang: "Sekali lagi!",
    unduh: "Unduh",
    bagikan: "Bagikan",
    simpan: "Coba simpan lagi",
    lanjut: "Lanjut →",
    lewati: "Lanjut tanpa kamera",
    label: "Geser topi dengan sentuhan atau tombol panah",
    foto: "Hasil selfie Pia"
  },

  galeri: {
    judul: "Galeri selfie Pia",
    password: "Kata sandi galeri",
    error: "Kata sandi salah. Coba lagi, ya.",
    masuk: "Masuk",
    refresh: "Muat ulang",
    keluar: "Keluar",
    kosong: "Belum ada foto yang tersimpan.",
    unduh: "Unduh foto ↓",
    zona: " WIB",
    buka: "Buka foto ",
    alt: "Selfie ",
    hapus: "Hapus foto",
    konfirmasiHapus: "Hapus foto ini? Tindakan ini tidak bisa dibatalkan.",
    foto: "foto"
  }
};

export default teks;
