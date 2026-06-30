# Project Requirement Document (PRD)
## VEAP — Veteran Education Agro Park
### UPN Veteran Yogyakarta

| | |
|---|---|
| **Versi Dokumen** | 1.0 |
| **Tanggal** | 30 Juni 2026 |
| **Status** | Draft untuk Review |
| **Disiapkan untuk** | Tim Pengembang VEAP (UPN Veteran Yogyakarta) |

---

## 1. Pendahuluan

### 1.1 Latar Belakang

VEAP (Veteran Education Agro Park) adalah fasilitas riset di UPN Veteran Yogyakarta yang berfokus pada pengembangan dan penerapan teknologi pertanian modern, seperti IoT pertanian dan greenhouse pintar. Saat ini hasil riset dan aktivitas riset yang dilakukan oleh dosen dan mahasiswa belum memiliki kanal digital terpusat untuk dipublikasikan ke publik, sekaligus belum ada sistem yang memungkinkan monitoring dan kontrol perangkat IoT di lapangan secara digital dan terdokumentasi.

### 1.2 Tujuan Proyek

1. Membangun website resmi VEAP sebagai etalase informasi riset dan kegiatan teknologi pertanian modern yang dikelola secara mandiri (CMS) oleh pengelola VEAP, tanpa ketergantungan pada developer untuk update konten.
2. Menyediakan platform dashboard IoT terpusat yang memungkinkan monitoring real-time, kontrol aktuator, visualisasi data historis, dan ekspor data logging untuk setiap unit riset/greenhouse.
3. Menyediakan sistem manajemen pengguna dan hak akses (role-based access control) sehingga setiap operator hanya dapat mengakses dashboard IoT yang menjadi tanggung jawabnya.
4. Membuka sebagian data dashboard IoT untuk diakses publik secara terbatas, sebagai bentuk transparansi dan edukasi riset.

### 1.3 Ruang Lingkup

**Termasuk dalam ruang lingkup (in-scope):**
- Landing page publik VEAP yang sepenuhnya dapat dikelola melalui CMS.
- Dashboard IoT generik yang dapat diterapkan ke banyak greenhouse/unit riset (monitoring, kontrol, grafik, logging, ekspor data).
- Sistem autentikasi dan otorisasi dengan manajemen role/level user.
- Mekanisme akses publik terbatas (read-only, tanpa kontrol) ke dashboard IoT tertentu yang ditandai sebagai publik oleh admin.
- Infrastruktur komunikasi IoT berbasis MQTT yang dijembatani ke WebSocket untuk update data real-time di browser.
- Deployment pada VPS Ubuntu Server milik VEAP/UPN.

**Tidak termasuk dalam ruang lingkup awal (out-of-scope untuk fase MVP, dapat menjadi pengembangan lanjutan):**
- Aplikasi mobile native (Android/iOS).
- Firmware/embedded code untuk sensor dan aktuator (diasumsikan sudah berjalan dan hanya perlu integrasi protokol MQTT).
- Sistem pembayaran/monetisasi.
- Integrasi machine learning untuk prediksi (misalnya prediksi hasil panen) — dapat menjadi roadmap fase berikutnya.

### 1.4 Asumsi & Catatan Penting

Karena beberapa detail teknis dan bisnis belum disebutkan secara eksplisit, dokumen ini disusun dengan asumsi berikut. Asumsi ini perlu dikonfirmasi ulang bersama tim VEAP sebelum development dimulai:

- Jumlah greenhouse/unit riset pada fase awal diasumsikan kecil (1–5 unit), namun arsitektur dirancang agar dapat bertambah (scalable) tanpa perubahan struktural besar.
- Setiap unit/greenhouse memiliki satu atau lebih device IoT yang sudah mengirim data melalui protokol MQTT dengan payload yang dapat distandardisasi bersama tim hardware.
- Dashboard IoT bersifat "template" yang sama secara struktur (monitoring, kontrol, grafik, logging) namun konfigurasi sensor/aktuator-nya berbeda per greenhouse — ini mempengaruhi desain agar dashboard bersifat **dynamic/configurable**, bukan hardcode per greenhouse.
- VPS yang digunakan memiliki kapasitas memadai untuk menjalankan Next.js, PostgreSQL, dan Mosquitto broker dalam satu server (single-server deployment untuk fase MVP).
- Karena deployment di VPS (bukan platform serverless), aplikasi dapat menjalankan proses Node.js yang persisten (long-running), sehingga MQTT bridge dan WebocketServer dapat dijalankan sebagai service terpisah yang berjalan terus-menerus — ini penting karena Next.js Route Handlers secara default bersifat *request-response* dan kurang cocok untuk koneksi persisten seperti WebSocket/MQTT listener.

---

## 2. Stakeholder & User Roles

| Role | Deskripsi | Hak Akses Utama |
|---|---|---|
| **Super Admin** | Pengelola tertinggi sistem (biasanya tim IT VEAP) | Akses penuh: CMS, manajemen user & role, manajemen device, melihat seluruh dashboard IoT, audit log |
| **Admin CMS** | Pengelola konten halaman depan | CRUD konten landing page (artikel riset, galeri, profil, dsb), tidak memiliki akses ke manajemen user/device |
| **Operator Dashboard IoT** | Dosen/laboran/mahasiswa yang bertanggung jawab pada satu atau beberapa greenhouse tertentu | Monitoring, kontrol aktuator, lihat grafik, ekspor data — hanya untuk dashboard/device yang di-assign kepadanya |
| **Peneliti/Dosen (Viewer Riset)** | Dosen pembimbing/peneliti yang ingin memantau data riset tanpa hak kontrol | Monitoring & visualisasi data (read-only), ekspor data untuk keperluan riset |
| **Publik/Guest** | Pengunjung umum tanpa akun | Melihat landing page, dan dashboard IoT yang ditandai publik oleh admin dengan akses sangat terbatas (read-only, tanpa kontrol, tanpa ekspor, dapat dibatasi rate limit) |

Catatan desain: hak akses operator/peneliti sebaiknya dirancang **per-device atau per-greenhouse (resource-scoped permission)**, bukan hanya per-role global, karena satu operator mungkin hanya bertanggung jawab pada greenhouse tertentu, bukan semua.

---

## 3. Functional Requirements

### 3.1 Halaman Depan (Landing Page) & CMS

Halaman depan berfungsi sebagai etalase publik VEAP, dengan kebutuhan fungsional sebagai berikut.

- Hero section/banner utama yang dapat diubah teks, gambar, dan call-to-action-nya melalui CMS.
- Profil VEAP (visi, misi, fasilitas, lokasi) yang dapat diedit bebas oleh Admin CMS.
- Daftar/listing riset — menampilkan riset yang sedang berjalan maupun yang sudah selesai, dengan kategori (mis. IoT Pertanian, Smart Greenhouse, dsb), penulis (dosen/mahasiswa), deskripsi, dan media pendukung (gambar/dokumen).
- Galeri foto/dokumentasi kegiatan.
- Bagian kontak/lokasi (dapat disertai peta).
- Tombol/akses navigasi menuju daftar dashboard IoT yang tersedia (publik maupun yang memerlukan login).
- CMS Admin Panel mencakup: CRUD halaman dan section konten, manajemen media (upload gambar/dokumen), draft & publish workflow (konten dapat disimpan sebagai draft sebelum tayang), SEO meta dasar (title, description) per halaman/artikel.
- Desain landing page bersifat responsif (mobile-friendly).

### 3.2 Dashboard IoT (Template per Greenhouse/Device)

Setiap greenhouse/unit riset memiliki dashboard IoT dengan empat kapabilitas inti:

1. **Monitoring real-time** — menampilkan nilai sensor terkini (suhu, kelembaban udara, kelembaban tanah, intensitas cahaya, pH, dsb sesuai konfigurasi device) yang diperbarui otomatis melalui koneksi WebSocket tanpa perlu refresh halaman.
2. **Kontrol aktuator** — operator dapat mengirim perintah ke perangkat (mis. menyalakan pompa air, kipas, lampu, sprinkler) melalui tombol/switch pada dashboard, yang diteruskan ke device melalui MQTT publish pada topic command.
3. **Visualisasi & analisis grafik** — grafik historis (line chart) untuk tiap parameter sensor, dengan pilihan rentang waktu (1 jam, 24 jam, 7 hari, custom range), serta indikator statistik dasar (min/max/rata-rata pada rentang yang dipilih).
4. **Penyimpanan data & logging** — setiap data sensor yang masuk disimpan ke PostgreSQL sebagai log historis, termasuk timestamp dan metadata device.
5. **Ekspor/unduh data logging** — operator dapat mengunduh data dalam format CSV/Excel berdasarkan rentang tanggal dan parameter yang dipilih.
6. **Status koneksi device** — indikator online/offline device (memanfaatkan MQTT Last Will and Testament/LWT atau heartbeat).
7. *(Pengembangan lanjutan, opsional di luar MVP)* — notifikasi/alert ketika nilai sensor melewati ambang batas tertentu.

Desain dashboard harus bersifat **konfigurabel**: daftar sensor, daftar aktuator, satuan ukur, dan topic MQTT per device diatur dari Admin Panel (bukan hardcode di kode program), agar penambahan greenhouse baru tidak memerlukan perubahan kode aplikasi.

### 3.3 Dashboard Admin / Manajemen

- **Akses CMS** sebagaimana dijelaskan pada 3.1.
- **Manajemen User & Role**: membuat akun user, menetapkan role, menetapkan akses ke dashboard/device tertentu (resource-scoped assignment), menonaktifkan/menghapus akun.
- **Manajemen Device & Greenhouse**: mendaftarkan greenhouse baru, mendaftarkan device baru beserta daftar sensor/aktuator dan topic MQTT-nya, menentukan apakah suatu dashboard bersifat publik atau privat.
- **Audit Log**: pencatatan aktivitas penting (login, perubahan konfigurasi, perintah kontrol aktuator) untuk keperluan akuntabilitas, terutama karena dashboard mengendalikan perangkat fisik.

### 3.4 Akses Publik ke Dashboard IoT

- Admin dapat menandai dashboard tertentu sebagai **publik** dan menentukan parameter mana saja yang ditampilkan ke publik (mis. publik hanya dapat melihat suhu dan kelembaban, tidak melihat parameter sensitif lain).
- Pengunjung publik **tidak memiliki hak kontrol aktuator** dan **tidak dapat mengunduh data mentah** (atau dibatasi, misalnya hanya ringkasan harian).
- Untuk mencegah penyalahgunaan, akses publik dapat dibatasi melalui rate limiting pada API/WebSocket, serta opsional CAPTCHA pada endpoint yang berpotensi disalahgunakan (mis. permintaan data historis besar).

---

## 4. Non-Functional Requirements

| Aspek | Kebutuhan |
|---|---|
| **Keamanan** | Autentikasi berbasis session/JWT (mis. menggunakan Auth.js/NextAuth), password hashing (bcrypt/argon2), RBAC ditegakkan di level API (server-side, bukan hanya UI), koneksi MQTT menggunakan autentikasi username/password per device serta TLS, seluruh trafik web menggunakan HTTPS, audit log untuk aksi kritikal |
| **Performa** | Update data sensor di dashboard idealnya tampil dalam hitungan detik (mendekati real-time) setelah data diterima broker; waktu muat halaman landing page < 2–3 detik pada koneksi standar |
| **Skalabilitas** | Arsitektur mendukung penambahan greenhouse/device baru tanpa perubahan kode signifikan; database dirancang dengan indexing yang tepat untuk data time-series yang terus bertambah |
| **Reliabilitas** | MQTT broker dan bridge service berjalan sebagai service yang di-supervisi (auto-restart bila crash), penanganan reconnect otomatis pada sisi client (frontend) maupun bridge bila koneksi terputus |
| **Maintainability** | Struktur kode modular, terdokumentasi, konfigurasi dashboard berbasis data (database-driven) bukan hardcode |
| **Usability** | Tampilan responsif untuk diakses dari lapangan menggunakan perangkat mobile saat memantau greenhouse |
| **Backup & Retention** | Backup database berkala (harian/mingguan), kebijakan retensi data sensor (mis. data mentah disimpan minimal 1 tahun, dapat diarsipkan setelahnya) |

---

## 5. Arsitektur Sistem (High Level)

Arsitektur dibagi menjadi tiga jalur utama: jalur aplikasi web (CMS, dashboard, auth), jalur data IoT real-time, dan jalur penyimpanan data.

```
┌─────────────────────────┐         ┌─────────────────────────┐
│   Browser (Publik /     │         │   Perangkat IoT          │
│   User Login)           │         │   (Sensor & Aktuator)     │
│   - Next.js Frontend     │         └────────────┬─────────────┘
│   - Zustand (state mgmt) │                      │ MQTT Publish/Subscribe
└────────────┬─────────────┘                      ▼
             │ HTTPS (REST API)        ┌─────────────────────────┐
             │ WebSocket (realtime)    │   Mosquitto MQTT Broker  │
             ▼                         └────────────┬─────────────┘
┌─────────────────────────┐                        │
│ Next.js Route Handlers   │                        │ MQTT Subscribe/Publish
│ (Auth, CMS API,          │                        ▼
│  Device/User Mgmt API)   │           ┌─────────────────────────┐
└────────────┬─────────────┘           │  IoT Bridge Service       │
             │ Prisma ORM               │  (Node.js, standalone)    │
             ▼                          │  - MQTT client            │
┌─────────────────────────┐            │  - WebSocket server       │
│   PostgreSQL Database    │◄───────────┤  - Tulis data sensor ke   │
│   (Users, CMS, Devices,  │   Prisma   │    DB via Prisma           │
│    SensorReadings, dst)  │            └────────────┬─────────────┘
└─────────────────────────┘                         │ WebSocket (push realtime)
                                                      ▼
                                          (kembali ke Browser Frontend)
```

**Poin desain penting:**
- **IoT Bridge Service** dijalankan sebagai proses Node.js terpisah dari aplikasi Next.js utama (dikelola dengan PM2 di VPS). Layanan ini bertugas: (1) subscribe ke seluruh topic sensor di Mosquitto, (2) menyimpan data ke PostgreSQL melalui Prisma, (3) meneruskan (forward) data secara real-time ke frontend melalui WebSocket, dan (4) menerima perintah kontrol dari frontend untuk dipublikasikan kembali ke topic command MQTT.
- Pemisahan ini dipilih agar proses real-time/long-running tidak bergantung pada siklus request-response Next.js Route Handlers yang secara desain lebih cocok untuk API stateless.
- Zustand digunakan di sisi frontend untuk menyimpan state real-time (nilai sensor terkini, status koneksi) yang diterima dari WebSocket, sehingga komponen dashboard dapat re-render secara efisien tanpa request berulang ke server.

### Konvensi Topic MQTT (Contoh)

| Tujuan | Pola Topic |
|---|---|
| Data sensor | `veap/{greenhouseId}/{deviceId}/sensor/{sensorType}` |
| Perintah aktuator | `veap/{greenhouseId}/{deviceId}/command/{actuatorType}` |
| Status online/offline (LWT) | `veap/{greenhouseId}/{deviceId}/status` |

---

## 6. Ringkasan Tech Stack

| Layer | Teknologi | Catatan |
|---|---|---|
| Frontend | Next.js (App Router) + Tailwind CSS | SSR/SSG untuk landing page (SEO-friendly), client-side rendering untuk dashboard real-time |
| Backend API | Next.js Route Handlers | Untuk CMS API, Auth, User/Device Management API |
| Realtime/IoT Bridge | Node.js standalone service (MQTT client + WebSocket server) | Berjalan terpisah dari proses Next.js, dikelola PM2 |
| Database | PostgreSQL | Cocok untuk data relasional (user, role, device) sekaligus time-series sederhana (sensor log), dapat dipertimbangkan ekstensi TimescaleDB di kemudian hari bila volume data sangat besar |
| ORM | Prisma | Migration & schema management |
| Message Broker | Eclipse Mosquitto | MQTT broker untuk komunikasi device |
| State Management | Zustand | State realtime di sisi client |
| Auth | Direkomendasikan Auth.js (NextAuth) dengan strategi credentials + session/JWT | Perlu konfirmasi apakah dibutuhkan SSO institusi (mis. SSO UPN) |
| Deployment | VPS Ubuntu Server, Nginx (reverse proxy), PM2 (process manager), Certbot (SSL) | Single-server topology untuk MVP |

---

## 7. Model Data (High-Level Entities)

Daftar entitas utama yang menjadi dasar perancangan skema Prisma pada fase development:

- **User** — akun pengguna (nama, email, password hash, status aktif).
- **Role** — daftar role (Super Admin, Admin CMS, Operator, Peneliti).
- **Permission/UserDeviceAccess** — relasi many-to-many antara User dan Device/Greenhouse untuk akses resource-scoped.
- **Page / ContentBlock** — konten CMS landing page (judul, slug, body, status draft/publish, media terkait).
- **ResearchPost** — entri riset/publikasi (judul, kategori, penulis, deskripsi, lampiran).
- **Media** — file gambar/dokumen yang diunggah melalui CMS.
- **Greenhouse** — unit riset/lokasi fisik.
- **Device** — perangkat IoT, terhubung ke satu Greenhouse, memiliki konfigurasi sensor & aktuator serta status publik/privat.
- **SensorConfig / ActuatorConfig** — konfigurasi dinamis jenis sensor/aktuator per device (nama parameter, satuan, topic MQTT).
- **SensorReading** — log data historis (deviceId, sensorType, value, timestamp).
- **ActuatorCommandLog** — riwayat perintah kontrol yang dikirim (untuk audit).
- **AuditLog** — pencatatan aktivitas administratif/kritikal.

---

## 8. Tahapan / Fase Pengembangan

Estimasi durasi bersifat indikatif dan dapat disesuaikan dengan kapasitas tim serta kecepatan iterasi menggunakan AI coding assistant (Antigravity + Gemini 3.1 Pro). Total estimasi MVP: **±20–26 minggu (5–6 bulan)**.

### Fase 0 — Persiapan & Perencanaan (1–2 minggu)
**Tujuan:** menyamakan kebutuhan teknis dan bisnis sebelum coding dimulai.
- Finalisasi requirement bersama stakeholder VEAP (konfirmasi asumsi pada bagian 1.4).
- Inventarisasi device IoT eksisting: protokol, payload data, jumlah greenhouse awal.
- Perancangan skema database (ERD) dan API contract awal.
- Setup repository, struktur project Next.js, konfigurasi linting/formatting, environment (dev/staging/prod).
- Setup VPS dasar: Ubuntu Server, firewall, user non-root, instalasi Node.js, PostgreSQL, Mosquitto, Nginx.

### Fase 1 — Infrastruktur Inti & Autentikasi (2–3 minggu)
**Tujuan:** fondasi aplikasi web siap digunakan oleh fase-fase berikutnya.
- Setup Prisma + migrasi skema awal (User, Role, Permission).
- Implementasi autentikasi (login, session/JWT) dan middleware RBAC di Route Handlers.
- Layout dasar aplikasi (publik vs area admin/dashboard) dengan Tailwind.
- Setup CI sederhana (lint, build check) bila diperlukan.

### Fase 2 — CMS & Landing Page (3–4 minggu)
**Tujuan:** halaman depan VEAP dapat dikelola penuh oleh Admin CMS.
- Skema data Page/ContentBlock, ResearchPost, Media.
- API CRUD konten + media upload.
- Admin Panel CMS (form input, draft/publish, manajemen media).
- Implementasi landing page publik (hero, profil, listing riset, galeri, kontak) yang mengonsumsi data dari CMS.
- Optimasi SEO dasar dan responsivitas.

### Fase 3 — Infrastruktur Inti IoT: Mosquitto & Bridge Service (2–3 minggu)
**Tujuan:** jalur komunikasi data IoT siap sebelum dashboard dibangun.
- Instalasi & konfigurasi Mosquitto (autentikasi user/password, TLS, ACL per topic/device).
- Pengembangan IoT Bridge Service (Node.js): MQTT subscriber, penulisan data ke PostgreSQL via Prisma, WebSocket server untuk forwarding realtime.
- Skema Device, Greenhouse, SensorConfig, ActuatorConfig, SensorReading.
- Pengujian end-to-end dengan simulator MQTT publisher (mock device) sebelum integrasi perangkat asli.

### Fase 4 — Dashboard IoT: Monitoring & Visualisasi (3–4 minggu)
**Tujuan:** operator dapat memonitor data sensor secara real-time dan historis.
- Koneksi frontend ke WebSocket, integrasi Zustand untuk state realtime.
- Komponen dashboard generik (konfigurasi dinamis berbasis data Device/SensorConfig dari database).
- Grafik historis (line chart dengan filter rentang waktu).
- Indikator status online/offline device.

### Fase 5 — Dashboard IoT: Kontrol, Logging & Ekspor Data (2–3 minggu)
**Tujuan:** operator dapat mengontrol aktuator dan mengelola data logging.
- UI kontrol aktuator + alur publish command via Bridge Service ke MQTT.
- Penyimpanan riwayat perintah (ActuatorCommandLog) untuk audit.
- Fitur ekspor data (CSV/Excel) dengan filter tanggal & parameter.
- Pengujian keandalan kontrol (latency, error handling bila device offline).

### Fase 6 — Manajemen User, RBAC Lanjutan & Akses Publik (2–3 minggu)
**Tujuan:** hak akses granular per resource dan mode akses publik terbatas siap digunakan.
- Admin Panel manajemen user & assignment akses per device/greenhouse.
- Penegakan RBAC resource-scoped di seluruh API dan WebSocket channel.
- Implementasi mode dashboard publik (toggle publik/privat, filter parameter yang ditampilkan, pembatasan fitur untuk guest).
- Rate limiting pada endpoint publik.

### Fase 7 — Testing, QA & Hardening Keamanan (2 minggu)
**Tujuan:** memastikan kualitas dan keamanan sebelum rilis.
- Pengujian fungsional menyeluruh seluruh role (Super Admin, Admin CMS, Operator, Peneliti, Publik).
- Pengujian keamanan dasar (validasi input, proteksi terhadap akses tidak sah ke API/WebSocket, audit RBAC).
- Pengujian beban ringan pada jalur realtime (simulasi banyak device mengirim data bersamaan).
- Perbaikan bug dan technical debt dari fase sebelumnya.

### Fase 8 — Deployment, UAT & Soft Launch (1–2 minggu)
**Tujuan:** sistem berjalan stabil di lingkungan produksi.
- Deployment aplikasi Next.js, Bridge Service, PostgreSQL, Mosquitto di VPS produksi (Nginx reverse proxy, SSL via Certbot, proses dikelola PM2).
- Integrasi dengan perangkat IoT asli di lapangan (bukan simulator).
- User Acceptance Testing bersama tim VEAP.
- Soft launch terbatas, pengumpulan feedback awal.

### Fase 9 — Maintenance & Iterasi (Berkelanjutan)
**Tujuan:** sistem terus disempurnakan pasca-launch.
- Monitoring kestabilan service (uptime broker, bridge, database) dan backup rutin.
- Penambahan greenhouse/device baru sesuai kebutuhan riset.
- Pengembangan fitur lanjutan sesuai roadmap (mis. notifikasi/alert ambang batas, analitik lanjutan, integrasi prediksi berbasis data).

---

## 9. Risiko & Mitigasi

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Payload data dari device IoT belum terstandardisasi | Integrasi Bridge Service terhambat | Susun kontrak payload (format JSON & topic) bersama tim hardware sejak Fase 0 |
| Koneksi MQTT/device terputus saat operasional lapangan | Data hilang, kontrol gagal | Implementasi reconnect otomatis, status online/offline, antrian command sederhana |
| Akses publik disalahgunakan (scraping/flood) | Beban server meningkat, data disalahgunakan | Rate limiting, filter parameter yang dipublikasikan, opsional CAPTCHA |
| Kesalahan RBAC menyebabkan akses tidak sah ke kontrol aktuator | Risiko keamanan & kerusakan perangkat fisik | Penegakan RBAC konsisten di server-side (API & WebSocket), audit log seluruh perintah kontrol |
| Volume data sensor tumbuh besar seiring waktu | Performa query/grafik historis menurun | Indexing yang tepat, kebijakan retensi/arsip data, pertimbangkan agregasi data lampau |
| Single-server VPS menjadi titik kegagalan tunggal | Seluruh layanan (web, broker, DB) down bersamaan | Backup rutin, monitoring uptime, dokumentasi recovery, pertimbangkan pemisahan service ke server berbeda saat skala bertambah |

---

## 10. Indikator Keberhasilan (Success Metrics)

- Seluruh konten landing page dapat diperbarui oleh Admin CMS tanpa keterlibatan developer.
- Data sensor tampil di dashboard dengan latency real-time yang dapat diterima (idealnya dalam hitungan detik).
- Operator dapat mengontrol aktuator dan melihat riwayat perintah dengan akurat.
- Hak akses antar role teruji tidak saling tumpang tindih (operator tidak dapat mengakses device di luar tanggung jawabnya).
- Dashboard publik dapat diakses tanpa mengekspos data sensitif atau fitur kontrol.
- Sistem berjalan stabil di VPS produksi dengan uptime yang terukur pasca soft launch.
