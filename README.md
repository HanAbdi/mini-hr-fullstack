# Mini HR Management System

Aplikasi Full-Stack berbasis web untuk mengelola data karyawan, dirancang khusus untuk memenuhi kualifikasi standar industri dengan implementasi keamanan JWT dan desain antarmuka modern.

## Fitur Utama

- **Sistem Autentikasi (JWT):** Login dan registrasi yang aman menggunakan enkripsi _password_ (bcrypt).
- **CRUD Data Karyawan:** Tambah, baca, perbarui, dan hapus data karyawan secara _real-time_.
- **State Management:** Penyimpanan _token_ dan status pengguna menggunakan Zustand.
- **UI/UX Modern:** Desain antarmuka yang bersih, responsif, dan elegan menggunakan Tailwind CSS.

## Teknologi yang Digunakan

**Frontend:**

- React.js (Vite)
- Tailwind CSS
- Zustand (State Management)
- Axios (Data Fetching)
- React Router (Navigasi)

**Backend:**

- Node.js & Express.js
- Prisma ORM
- MySQL (Database)
- JSON Web Token (JWT)

## Cara Menjalankan Proyek Secara Lokal

Pastikan Anda telah menginstal **Node.js** dan **MySQL** di komputer Anda.

### 1. Setup Backend

1. Masuk ke folder backend: `cd hr-backend`
2. Install dependensi: `npm install`
3. Konfigurasi Database:
   - Buat file `.env` dan masukkan konfigurasi database Anda (contoh: `DATABASE_URL="mysql://root:@localhost:3306/mini_hr"`).
4. Jalankan migrasi Prisma: `npx prisma db push`
5. Jalankan server: `npm run dev`
   _(Server akan berjalan di http://localhost:3000)_

### 2. Setup Frontend

1. Buka terminal baru dan masuk ke folder frontend: `cd hr-frontend`
2. Install dependensi: `npm install`
3. Jalankan aplikasi: `npm run dev`
   _(Aplikasi akan berjalan di http://localhost:5173)_
