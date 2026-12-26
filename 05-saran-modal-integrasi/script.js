$(function () {
  'use strict';

  const NOMOR_WA_ADMIN = '62XXXXXXXXXX';
  const MIN_KARAKTER_ISI = 10;

  const $form = $('#formSaran');
  const $nama = $('#nama');
  const $dusun = $('#dusun');
  const $kategori = $('#kategori');
  const $kontak = $('#kontak');
  const $isi = $('#isi');

  const modalEl = document.getElementById('modalPopup');
  const modal = new bootstrap.Modal(modalEl);
  const $konten = $(modalEl).find('.popup-konten');

  let sudahKirim = false;

  function svg(isi) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="36" height="36" ' +
      'fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">' +
      isi + '</svg>';
  }
  const IKON = {
    info: svg('<path d="M12 11v6"/><circle cx="12" cy="7.4" r="0.7" fill="currentColor"/>'),
    sukses: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
    peringatan: svg('<path d="M12 6.5v7"/><circle cx="12" cy="17.4" r="0.7" fill="currentColor"/>')
  };

  function tampilPopup(opsi) {
    const o = $.extend({
      tipe: 'info',
      judul: '',
      pesan: '',
      tombolUtama: 'Tutup',
      tombolBatal: '',
      ringkas: false,
      onUtama: null
    }, opsi);

    $konten.removeClass('popup-info popup-sukses popup-peringatan').addClass('popup-' + o.tipe);
    $('#popupIkon').html(IKON[o.tipe]);
    $('#popupJudul').text(o.judul);
    $('#popupPesan').text(o.pesan).toggleClass('ringkas', o.ringkas);

    $('#popupBatal').text(o.tombolBatal).toggleClass('d-none', !o.tombolBatal);
    $('#popupUtama').text(o.tombolUtama).off('click').on('click', function () {
      if (typeof o.onUtama === 'function') {
        o.onUtama();
      } else {
        modal.hide();
      }
    });

    if (!$(modalEl).hasClass('show')) {
      modal.show();
    }
  }

  function validasiIsi() {
    const isi = $isi.val().trim();
    let pesan = '';
    if (isi === '') {
      pesan = 'Isi aspirasi tidak boleh kosong.';
    } else if (isi.length < MIN_KARAKTER_ISI) {
      pesan = 'Isi aspirasi terlalu pendek (minimal ' + MIN_KARAKTER_ISI + ' karakter).';
    }
    $('#isiFeedback').text(pesan);
    $isi.toggleClass('is-invalid', pesan !== '').toggleClass('is-valid', pesan === '');
    return pesan === '';
  }

  function bersihkanNomor(nomor) {
    return nomor.replace(/[\s\-().]/g, '');
  }

  function validasiKontak() {
    const mentah = $kontak.val().trim();
    if (mentah === '') {
      $kontak.removeClass('is-invalid is-valid');
      $('#kontakFeedback').text('');
      return true;
    }
    const valid = /^(?:\+62|62|0)8[1-9]\d{6,10}$/.test(bersihkanNomor(mentah));
    $('#kontakFeedback').text(valid ? '' : 'Nomor tidak valid. Contoh: 081234567890');
    $kontak.toggleClass('is-invalid', !valid).toggleClass('is-valid', valid);
    return valid;
  }

  $isi.on('input', function () {
    if (sudahKirim || $isi.hasClass('is-invalid')) { validasiIsi(); }
  }).on('blur', function () {
    if (sudahKirim || $isi.val() !== '') { validasiIsi(); }
  });

  $kontak.on('input', function () {
    if (sudahKirim || $kontak.hasClass('is-invalid')) { validasiKontak(); }
  }).on('blur', function () {
    if ($kontak.val() !== '') { validasiKontak(); }
  });

  function ambilData() {
    return {
      nama: $nama.val().trim(),
      dusun: $dusun.val(),
      kategori: $kategori.val(),
      kontak: $kontak.val().trim(),
      isi: $isi.val().trim()
    };
  }

  function ringkasan(d) {
    const baris = [
      'Nama: ' + (d.nama || 'Anonim'),
      'Dusun: ' + (d.dusun || '-'),
      'Kategori: ' + (d.kategori || '-')
    ];
    if (d.kontak) { baris.push('Kontak: ' + d.kontak); }
    baris.push('', 'Isi aspirasi:', d.isi);
    return baris.join('\n');
  }

  function buatPesanWA(d) {
    const baris = [
      '*Kotak Saran & Aspirasi Warga - Karang Taruna Desa Cisantana*',
      '',
      'Nama: ' + (d.nama || 'Anonim'),
      'Dusun: ' + (d.dusun || '-'),
      'Kategori: ' + (d.kategori || '-')
    ];
    if (d.kontak) { baris.push('Kontak: ' + d.kontak); }
    baris.push('', 'Isi aspirasi:', d.isi);
    return baris.join('\n');
  }

  function resetForm() {
    $form[0].reset();
    $form.find('.is-invalid, .is-valid').removeClass('is-invalid is-valid');
    $('#isiFeedback').text('Isi aspirasi tidak boleh kosong.');
    $('#kontakFeedback').text('');
    sudahKirim = false;
  }

  function kirimKeWhatsApp(d) {
    if (NOMOR_WA_ADMIN.indexOf('X') !== -1) {
      tampilPopup({
        tipe: 'peringatan',
        judul: 'Nomor admin belum diatur',
        pesan: 'Isi konstanta NOMOR_WA_ADMIN di file script.js dengan nomor WhatsApp admin, misalnya 6281234567890.'
      });
      return;
    }

    const url = 'https://wa.me/' + NOMOR_WA_ADMIN + '?text=' + encodeURIComponent(buatPesanWA(d));
    window.open(url, '_blank', 'noopener');

    tampilPopup({
      tipe: 'sukses',
      judul: 'Terima kasih!',
      pesan: 'Aspirasimu sudah disiapkan di WhatsApp. Tekan tombol kirim di aplikasi WhatsApp untuk menyelesaikannya.'
    });
    resetForm();
  }

  $form.on('submit', function (e) {
    e.preventDefault();
    sudahKirim = true;

    const isiOk = validasiIsi();
    const kontakOk = validasiKontak();
    if (!isiOk || !kontakOk) {
      $form.find('.is-invalid').first().trigger('focus');
      return;
    }

    const data = ambilData();
    tampilPopup({
      tipe: 'info',
      judul: 'Kirim aspirasi?',
      pesan: ringkasan(data),
      ringkas: true,
      tombolUtama: 'Lanjut ke WhatsApp',
      tombolBatal: 'Periksa lagi',
      onUtama: function () { kirimKeWhatsApp(data); }
    });
  });

  const modalBeritaEl = document.getElementById('modalBerita');
  const modalBerita = new bootstrap.Modal(modalBeritaEl);
  let beritaAktif = null;

  function bacaKartu($kartu) {
    return {
      judul: $kartu.find('.berita-judul').text().trim(),
      tanggal: $kartu.find('.berita-tgl').text().trim(),
      cuplikan: $kartu.find('.berita-cuplikan').text().trim(),
      teks: $kartu.attr('data-teks') || '',
      foto: $kartu.attr('data-foto') || ''
    };
  }

  function bagikanKeWhatsApp(b) {
    const pesan = '*' + b.judul + '*\n' + b.tanggal + '\n\n' + window.location.href;
    window.open('https://wa.me/?text=' + encodeURIComponent(pesan), '_blank', 'noopener');
  }

  $('.kartu-berita[data-foto]').each(function () {
    const $k = $(this);
    $k.find('.foto-box').empty().append($('<img>', { src: $k.attr('data-foto'), alt: '' }));
  });

  $('.kartu-buka').on('click', function (e) {
    e.preventDefault();
    const b = bacaKartu($(this).closest('.kartu-berita'));
    beritaAktif = b;
    $('#beritaJudul').text(b.judul);
    $('#beritaTanggal').text(b.tanggal);
    $('#beritaTeks').text(b.teks || b.cuplikan);
    const $foto = $('#beritaFoto').empty();
    if (b.foto) {
      $foto.append($('<img>', { src: b.foto, alt: '' }));
    } else {
      $foto.text('Foto');
    }
    modalBerita.show();
  });

  $('.kartu-berita .btn-bagikan').on('click', function () {
    bagikanKeWhatsApp(bacaKartu($(this).closest('.kartu-berita')));
  });
  $('#beritaBagikan').on('click', function () {
    if (beritaAktif) { bagikanKeWhatsApp(beritaAktif); }
  });

  const $tombolTampilkan = $('#btnTampilkan');

  $('.kartu-berita .btn-tutup-kartu').on('click', function () {
    $(this).closest('.col-sm-6').slideUp(200, function () {
      $tombolTampilkan.removeClass('d-none');
    });
  });

  $tombolTampilkan.on('click', function () {
    $('#daftarBerita .col-sm-6:hidden').slideDown(200);
    $tombolTampilkan.addClass('d-none');
  });
});
