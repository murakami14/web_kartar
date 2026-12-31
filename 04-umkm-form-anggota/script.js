body { background: #f8f4ed; color: #0f4d1c; }

header h1 { font-weight: 800; }

.kotak { background: #fff; border-radius: 10px; padding: 1.25rem; }
.kotak h3 { font-weight: 700; }

#form label,
#form legend { font-size: .85rem; font-weight: 700; }
#form .form-control,
#form .form-select,
#form .form-check-input { border-color: #4d7c57; }

aside h2,
aside h3 { font-weight: 700; }

#tombol { background: #cf5a34; color: #fff; font-weight: 700; }
#tombol:hover,
#tombol:focus { background: #b44a27; color: #fff; }

.topbar {
  --nav-hijau: #1f5c34;
  --nav-hijau-gelap: #164427;
  --nav-teks: #222a24;
  background-color: #e9e4d4;
  border-bottom: 1px solid #e6dfd1;
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
}

.logo-topbar { width: 44px; height: 44px; object-fit: contain; flex-shrink: 0; }

.brand-title { color: var(--nav-hijau); font-weight: 800; letter-spacing: 0.02em; line-height: 1.15; }

.nav-link-custom {
  color: var(--nav-teks);
  font-size: 0.875rem;
  font-weight: 500;
  text-decoration: none;
  padding: 0.35rem 0.4rem;
}

.nav-link-custom:hover,
.nav-link-custom.active { color: var(--nav-hijau); font-weight: 700; }

.btn-daftar {
  background-color: var(--nav-hijau);
  color: #fff;
  border-radius: 999px;
  padding: 0.4rem 1.05rem;
  font-size: 0.875rem;
  font-weight: 600;
  border: none;
  text-decoration: none;
  display: inline-block;
}

.btn-daftar:hover { background-color: var(--nav-hijau-gelap); color: #fff; }
