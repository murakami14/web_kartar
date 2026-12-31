const API_URL = "https://script.google.com/macros/s/AKfycbxX0jmTU_6aQyvRMIBro9LjOnTPv62AO-lh6QEHBwK3UyDb9tMTKGUe50-xVy71mi20Jw/exec";
const NOMOR_ADMIN = "0895387306655";

["Olahraga Bola Voli","Ekonomi Kreatif & UMKM","Seni Budaya","Sosial & Lingkungan","Media & Publikasi"]
.forEach((m, i) => {
  document.getElementById("minat").insertAdjacentHTML("beforeend",
    `<div class="form-check"><input class="form-check-input" type="checkbox" name="minat" value="${m}" id="m${i}"><label class="form-check-label fw-normal" for="m${i}">${m}</label></div>`);
});

const form = document.getElementById("form");
const tombol = document.getElementById("tombol");
const status = document.getElementById("status");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const fd = new FormData(form);
  const data = Object.fromEntries(fd);
  data.minat = fd.getAll("minat").join(", ");
  if (!data.minat) { status.textContent = "Pilih minimal satu minat."; return; }

  tombol.disabled = true;
  status.textContent = "Menyimpan data...";
  try {

    const res = await fetch(API_URL, { method: "POST", body: JSON.stringify(data) });
    const hasil = await res.json();
    if (!hasil.ok) throw new Error(hasil.pesan);
    const pesan = `Halo, saya ${data.nama} dari dusun ${data.dusun} sudah mendaftar anggota Karang Taruna. Mohon divalidasi.`;
    status.textContent = "Data tersimpan. Membuka WhatsApp...";
    form.reset();
    location.href = `https://wa.me/${NOMOR_ADMIN}?text=${encodeURIComponent(pesan)}`;
  } catch (err) {
    status.textContent = "Gagal menyimpan: " + err.message;
  } finally {
    tombol.disabled = false;
  }
});
