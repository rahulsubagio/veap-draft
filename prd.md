# Project Requirement Document (PRD): Web VEAP

## 1. Deskripsi & Tujuan Proyek

VEAP (Veteran Education Agro Park) adalah platform web terintegrasi untuk pusat riset teknologi pertanian modern di UPN Veteran Yogyakarta. Tujuan utama web ini adalah:

- Mempublikasikan hasil dan proses riset (mahasiswa/dosen) ke khalayak luas.
- Menyediakan sistem monitoring, kontrol, analisis, dan logging data dari perangkat IoT pertanian secara real-time.
- Memberikan sistem manajemen konten (CMS) dan manajemen pengguna (RBAC - Role-Based Access Control) yang aman dan mudah digunakan.

## 2. Target Pengguna (User Personas)

- Super Admin: Memiliki akses penuh ke seluruh sistem, termasuk manajemen user, CMS, dan konfigurasi server/database.
- Operator / Peneliti: Mahasiswa atau dosen yang memiliki hak untuk mengakses dashboard IoT spesifik (mengontrol perangkat, melihat analisis, mengunduh data logging).
- Publik / Pengunjung: Masyarakat umum yang mengunjungi landing page untuk membaca artikel riset dan hanya memiliki akses read-only (atau sangat dibatasi) pada dashboard IoT publik.

## 3. Fitur Utama (Core Features)

### A. Landing Page & CMS
- Halaman Depan Dinamis: Menampilkan profil VEAP, artikel/berita riset terbaru, galeri green house, dll.
- Portal Akses IoT: Tombol/menu navigasi yang mengarah ke berbagai dashboard IoT yang sedang aktif.
- CMS Admin Panel: Fitur CRUD (Create, Read, Update, Delete) untuk konten landing page (berita, artikel riset, pengumuman).

### B. IoT Dashboard (Per-Project/Node)
- Real-time Monitoring: Menampilkan metrik sensor (suhu, kelembaban, pH tanah, dll) secara real-time menggunakan WebSockets (dari MQTT).
- Device Control: Tombol atau slider untuk mengontrol aktuator (pompa air, kipas, lampu, dll). (Dibatasi hanya untuk Operator/Admin).
- Data Visualization: Grafik analitik (menggunakan library seperti Recharts atau Chart.js) untuk melihat tren data historis.
- Data Logging & Export: Fitur untuk menyimpan data sensor masuk ke PostgreSQL dan tombol unduh (CSV/Excel) untuk keperluan analisis riset.

### C. User & Access Management
- Sistem Autentikasi: Login aman (direkomendasikan menggunakan NextAuth.js / Auth.js).
- Role-Based Access Control (RBAC): 
    * Admin: Akses semua.
    * Operator Node A: Hanya bisa kontrol & lihat Node A.
    * Publik: Hanya bisa lihat data (tanpa kontrol) pada dashboard yang di-set public.

## 4. Tech Stack Spesifik
- Frontend: Next.js (App Router), React, Tailwind CSS.
- Backend: Next.js Route Handlers (API), Node.js (untuk MQTT Listener/Bridge independen jika diperlukan).
- Database: PostgreSQL dengan Prisma ORM.
- IoT Communication: Mosquitto MQTT Broker dengan fitur WebSockets (WSS) diaktifkan.
- State Management: Zustand (sangat cocok untuk menyimpan state data sensor real-time di client).
- Deployment: VPS Ubuntu Server (Nginx sebagai reverse proxy, PM2/Docker untuk process management).

## 5. Arsitektur Sistem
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
             │ Prisma ORM               │                          │
             ▼                          │  - MQTT client            │
┌─────────────────────────┐            │  - WebSocket server       │
│   PostgreSQL Database    │◄───────────┤  - Tulis data sensor ke   │
│   (Users, CMS, Devices,  │   Prisma   │    DB via Prisma           │
│    SensorReadings, dst)  │            └────────────┬─────────────┘
└─────────────────────────┘                         │ WebSocket (push realtime)
                                                      ▼
                                          (kembali ke Browser Frontend)
```

## 6. Database Schema Design (Prisma)
Berikut adalah skema database yang akan digunakan dalam proyek ini:

```prisma
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String
  password  String
  role      Role     @default(USER)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

enum Role {
  ADMIN
  USER
}

model Content {
  id        String   @id @default(cuid())
  title     String
  slug      String   @unique
  body      String   @db.Text
  excerpt   String?
  image     String?
  author    String
  category  String
  status    ContentStatus @default(DRAFT)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

enum ContentStatus {
  DRAFT
  PUBLISHED
}

model IoTNode {
  id          String   @id @default(cuid())
  name        String
  description String?
  location    String?
  isActive    Boolean  @default(true)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model SensorLog {
  id          String   @id @default(cuid())
  nodeId      String
  sensorType  String
  value       Float
  timestamp   DateTime @default(now())
  createdAt   DateTime @default(now())
}
```

## Tahapan/Fase Pengembangan (Development Phases)
Karena menggunakan AI code editor, pendekatan terbaik adalah membangunnya secara modular. Kerjakan per fase agar AI dapat memahami konteks dengan lebih baik.

### Fase 1: Setup & Database Architecture 
- Inisialisasi proyek Next.js dengan Tailwind CSS.
- Inisialisasi Prisma dan koneksi ke PostgreSQL.
- Desain Skema Database (Prisma Schema):
    * Tabel User (id, email, password, role).
    * Tabel Article/Content (id, title, body, author, status).
    * Tabel IoT_Node (id, name, location, status).
    * Tabel Sensor_Log (id, node_id, sensor_type, value, timestamp).
- Jalankan migrasi database (prisma migrate dev).

### Fase 2: Authentication & User Management 
- Implementasi NextAuth.js untuk sistem login/logout.
- Buat middleware di Next.js App Router untuk memproteksi route dashboard (/admin, /dashboard-iot).
- Buat antarmuka (UI) untuk Super Admin menambahkan/mengedit user dan mengatur hak akses mereka.

### Fase 3: CMS & Landing Page 
- Buat API Route Handlers (/api/articles) untuk operasi CRUD konten.
- Bangun UI Landing Page (beranda, tentang kami, daftar riset).
- Bangun UI CMS di sisi Admin untuk posting hasil riset.
- Integrasikan data dari CMS ke Landing Page.

### Fase 4: IoT Infrastructure & Data Logging 
- Setup Server: Instal dan konfigurasi Mosquitto MQTT Broker di VPS (aktifkan listener TCP port 1883 dan WebSockets port 9001).
- Backend Logger: Buat script Node.js kecil (atau jalankan service terpisah di VPS) yang me-subscribe semua topik sensor MQTT, lalu menyimpan data (insert) ke PostgreSQL via Prisma secara berkala.
- Buat API Route untuk mengambil data historis (/api/sensor-logs) yang akan digunakan untuk grafik dan unduhan CSV.

### Fase 5: IoT Dashboard Frontend 
- Buat komponen UI Dashboard (Card untuk nilai sensor, tombol untuk kontrol aktuator).
- Integrasi Zustand & MQTT.js: * Koneksikan klien web langsung ke broker MQTT via WebSockets.
- Gunakan Zustand untuk menyimpan dan memperbarui data sensor secara real-time di layar tanpa harus me-render ulang seluruh halaman.
- Implementasikan grafik visualisasi (misal dengan Recharts) yang mengambil data dari Route Handlers (historis) dan Zustand (real-time).
- Pastikan logika RBAC berjalan (tombol kontrol aktuator hanya muncul/aktif jika level user sesuai).

### Fase 6: Deployment & Optimization 
- Deploy Next.js, PostgreSQL, dan MQTT ke VPS Ubuntu.
- Konfigurasi Nginx sebagai reverse proxy dan pasang SSL/HTTPS (Certbot/Let's Encrypt). Catatan: MQTT via WebSockets (WSS) wajib menggunakan SSL jika web utama menggunakan HTTPS.
- Lakukan testing komprehensif: Load test, pengujian koneksi sensor esp32/esp8266, dan pengujian batas akses publik.

