# Message
Website ajakan kencan yang dibuat dengan konsep interaktif dan lucu, mulai dari menembakkan panah ke amplop, menghibur kucing pixel, memilih aktivitas kencan, hingga mengirim tiket kencan langsung melalui WhatsApp. Dibuat menggunakan HTML, CSS, dan JavaScript tanpa backend.


# Message ♥

Website kecil buat ngajak seseorang jalan bareng, tapi dibikin biar nggak terasa kayak kirim chat biasa.

Yang buka website ini harus menarik busur dan menembak amplop dulu. Kalau panahnya kena, amplop terbuka dan keluar kertas "Just For You". Habis itu ada kucing pixel yang nanya sesuatu. Tombol NO-nya kabur-kaburan, dan kucingnya makin sedih tiap kali dicoba. Jadi ujung-ujungnya tinggal pencet YES.

Setelah itu yang ngisi bisa milih tanggal dan jam, aktivitas yang mau dilakukan (atau nulis ide sendiri), dress code, dan pesan terakhir. Semuanya jadi satu tiket kencan yang bisa disimpan sebagai gambar atau dikirim langsung lewat WhatsApp.

## Isinya

- Busur dan panah yang harus ditarik dulu sebelum bisa ditembakkan
- Amplop yang terbuka, lalu kertas "Just For You" keluar dan turun ke tengah amplop
- Kucing pixel yang berubah ekspresi (senang, sedih, kedip) dan tombol NO yang kabur
- Pilih tanggal, jam, aktivitas, dan dress code (minimal pilih satu aktivitas atau tulis ide sendiri)
- Tiket kencan yang bisa diunduh sebagai gambar PNG
- Tombol Share WhatsApp yang langsung membuka chat ke nomor tujuan dengan pesan sudah terisi
- Musik latar, mode terang dan gelap
- Kotak kecil untuk kirim saran ke WhatsApp

## Cara pakai

Tidak perlu install apa-apa. Download semua file, lalu buka `index.html` di browser.

Supaya bisa dipakai orang lain, upload ke hosting statis gratis seperti GitHub Pages, Netlify, atau Vercel.

## Yang perlu kamu ganti

Semua pengaturan ada di bagian atas `script.js`:

- `SENDER` dan `RECIPIENT`: nama pengirim dan penerima
- `MY_WHATSAPP_NUMBER`: nomor WhatsApp tujuan, pakai format internasional tanpa tanda plus, spasi, atau strip (contoh: `628123456789`)
- `SONG_SRC`: nama file lagu latar

Teks dan pilihan aktivitas juga bisa diubah langsung di `script.js` dan `index.html`.

## Catatan

- Tombol WhatsApp hanya membuka chat dan mengisi pesan. Tombol kirim tetap harus ditekan sendiri. WhatsApp memang tidak mengizinkan pesan terkirim otomatis dari sebuah link.
- File lagu tidak disertakan di repo ini karena berhak cipta. Taruh lagu pilihanmu di folder yang sama, lalu sesuaikan namanya di `SONG_SRC`.

## Dibuat dengan

HTML, CSS, dan JavaScript murni. Tanpa framework, tanpa backend, tanpa database.
