# Setup Kiri Container Runtime (macOS)

Panduan langkah demi langkah untuk menghubungkan **Docker CLI**, **terminal**, dan **IDE** ke **Kiri** (`runkiri.com`) di macOS.

## Prasyarat

- Aplikasi / daemon **Kiri** sudah terinstal dan sedang berjalan.
- **Docker CLI** (`docker`) sudah terinstal (misalnya via Homebrew: `brew install docker docker-compose`).

---

## Step 1: Pastikan Daemon & Socket Kiri Aktif

Buka aplikasi **Kiri** (atau jalankan daemon-nya), lalu cek apakah Unix socket Kiri sudah tersedia:

```bash
ls -la ~/.kiri/run/docker.sock
```

Jika file `docker.sock` muncul, berarti daemon Kiri sudah siap menerima koneksi.

---

## Step 2: Hubungkan Docker CLI via Docker Context

1. Cek daftar Docker context yang tersedia:

   ```bash
   docker context ls
   ```

2. Jika context `kiri` sudah ada, aktifkan sebagai default:

   ```bash
   docker context use kiri
   ```

3. *(Opsional)* Jika context `kiri` belum terdaftar, buat secara manual lalu aktifkan:

   ```bash
   docker context create kiri --docker "host=unix://$HOME/.kiri/run/docker.sock"
   docker context use kiri
   ```

> **Catatan:** Jika tidak ingin mengubah default context (misalnya masih gantian dengan Docker Desktop atau OrbStack), kamu bisa memakai flag per-command:
>
> ```bash
> docker --context kiri ps
> docker --context kiri compose up -d
> ```

---

## Step 3: Set `DOCKER_HOST` di Shell (Opsional — untuk Tool Non-Context)

Beberapa tool pihak ketiga (seperti Testcontainers, script CI lokal, atau SDK tertentu) tidak membaca `docker context` dan hanya membaca variabel lingkungan `DOCKER_HOST`.

Tambahkan baris berikut ke `~/.zshrc`:

```bash
export DOCKER_HOST="unix://$HOME/.kiri/run/docker.sock"
```

Lalu reload shell:

```bash
source ~/.zshrc
```

---

## Step 4: Hubungkan Extension Docker di IDE (VS Code / Antigravity)

Buka **Settings (JSON)** (`Cmd + Shift + P` → **Preferences: Open User Settings (JSON)**), lalu tambahkan:

```json
{
  "docker.environment": {
    "DOCKER_HOST": "unix:///Users/mac/.kiri/run/docker.sock"
  }
}
```

*(Ganti `/Users/mac` dengan path home directory kamu jika berbeda, lalu reload window IDE.)*

---

## Step 5: Verifikasi Koneksi

Jalankan perintah berikut untuk memastikan Docker CLI sudah terhubung ke Kiri:

```bash
# Cek info engine aktif
docker info

# Cek container yang sedang berjalan
docker ps

# Uji jalankan container ringan
docker run --rm alpine echo "hello from kiri"
```

Kamu juga bisa langsung memakai CLI bawaan Kiri tanpa context tambahan:

```bash
kiri ps
kiri compose up -d
```

---

## Troubleshooting

- **Socket tidak ditemukan (`No such file or directory`)**
  - Pastikan aplikasi/daemon Kiri sedang aktif.
  - Cek lokasi socket aktual Kiri di pengaturan Kiri atau jalankan `find ~/.kiri -name "*.sock"`.
- **Konflik dengan Docker Desktop / OrbStack**
  - Pastikan tidak ada variabel `DOCKER_HOST` lama di `~/.zshrc` yang masih menunjuk ke Docker Desktop/OrbStack.
  - Untuk kembali ke context lain kapan saja:
    ```bash
    docker context use default
    ```
