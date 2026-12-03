# Studio Harian (aplikasi desktop)

Editor video animasi 3D kehidupan sehari-hari untuk Windows dan macOS. Semua berjalan di komputermu, tanpa akun dan tanpa internet
(kecuali font Google yang dimuat saat ada internet; tanpa internet dipakai font bawaan sistem).

## Cara termudah: biarkan GitHub membuat installer

Kamu tidak perlu memasang apa pun di komputer.

1. Buat repositori GitHub baru (boleh privat), lalu unggah semua isi folder ini.
2. Buka tab **Actions**, pilih **Bangun aplikasi desktop**, klik **Run workflow**.
3. Tunggu sekitar 5 sampai 10 menit. Di halaman hasil, unduh bagian **Artifacts**:
   - `studio-harian-windows-latest` berisi installer `.exe` untuk Windows.
   - `studio-harian-macos-latest` berisi `.dmg` untuk Mac (Apple Silicon dan Intel).

## Cara kedua: bangun di komputermu sendiri

Pasang Node.js 20 atau lebih baru dari nodejs.org, lalu di folder ini:

```
npm install
npm start          # menjalankan aplikasi langsung untuk dicoba
npm run dist:win   # membuat installer Windows (jalankan di Windows)
npm run dist:mac   # membuat file .dmg (jalankan di Mac)
```

Hasilnya ada di folder `dist`. Installer Windows hanya bisa dibuat di Windows, dan `.dmg` hanya bisa dibuat di Mac.

## Peringatan keamanan saat pertama membuka

Installer ini belum ditandatangani (penandatanganan butuh akun berbayar Microsoft atau Apple), jadi sistem akan memberi peringatan.

- **Windows:** di layar "Windows protected your PC", klik **More info**, lalu **Run anyway**.
- **Mac:** seret aplikasi ke Applications. Klik kanan aplikasi, pilih **Open**, lalu **Open** lagi.
  Jika masih diblokir, jalankan di Terminal: `xattr -cr "/Applications/Studio Harian.app"`

## Tentang video hasil render

Aplikasi merekam video langsung dari animasi, jadi lamanya render sama dengan durasi video.
Di versi desktop hasil rekaman berformat WebM. Tombol **Simpan sebagai MP4** mengubahnya ke MP4 memakai ffmpeg yang ikut terpasang,
sehingga file bisa langsung diunggah ke YouTube, TikTok, atau Instagram.

## Yang berbeda dari versi web di claude.ai

- Tombol Simpan dan Unduh memakai jendela simpan bawaan Windows atau Mac.
- Fitur "Tulis naskah dengan Claude" tidak ada di versi desktop karena membutuhkan claude.ai. Fitur lain tetap sama.
- Proyek tersimpan otomatis di komputer ini. Gunakan **Simpan proyek** untuk membuat berkas cadangan (rekaman suara tidak ikut tersimpan).

## Isi folder

- `main.js`, `preload.js`: kerangka Electron (jendela, simpan berkas, konversi MP4)
- `renderer/index.html`: seluruh aplikasi (mesin 3D, tokoh, latar, editor, render)
- `build/icon.png`: ikon aplikasi
- `.github/workflows/build.yml`: perintah bangun otomatis di GitHub
