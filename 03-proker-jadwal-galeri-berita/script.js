
const semuaTombol = document.querySelectorAll('.btn-filter, .btn-oranye');

semuaTombol.forEach(function(tombol) {

  tombol.addEventListener('mouseenter', function() {
    tombol.style.transition = 'transform 0.25s ease, box-shadow 0.25s ease';
    tombol.style.transform = 'translateY(-4px) scale(1.05)';
    tombol.style.boxShadow = '0 6px 14px rgba(0, 0, 0, 0.15)';
    tombol.style.cursor = 'pointer';
  });
 tombol.addEventListener('mouseleave', function() {
    tombol.style.transform = 'translateY(0) scale(1)';
    tombol.style.boxShadow = 'none';
  });
});

$(function () {
  $('.btn-filter').on('click', function () {
    const kategori = $(this).data('filter');
    $('.btn-filter').removeClass('aktif');
    $(this).addClass('aktif');
    $('.item').each(function () {
      const cocok = kategori === 'semua' || $(this).data('kategori') === kategori;
      $(this).stop(true, true)[cocok ? 'fadeIn' : 'fadeOut'](200);
    });
  });
});

$(function () {
  const modal = new bootstrap.Modal('#modalBerita');

  function tampilkan(foto, alt, judul, info, label) {
    $('#beritaFoto').attr({ src: foto, alt: alt });
    $('#beritaJudul').text(judul);
    $('#beritaInfo').text(info).toggle(!!info);
    $('#beritaLabel').text(label);
    $('#beritaLabelWrap').toggle(!!label);
    modal.show();
  }

  $('.kartu-galeri').attr({ tabindex: 0, role: 'button' }).css('cursor', 'pointer')
    .on('click keydown', function (e) {
      if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      const $k = $(this), judul = $k.find('h4').text().trim();
      tampilkan($k.find('img').attr('src'), judul, judul,
                $k.find('p').text().trim(), $k.find('.label').text().trim());
    });

  $('.galeri-besar img').on('click', function () {
    tampilkan($(this).attr('src'), 'Foto dokumentasi kegiatan', 'Galeri Dokumentasi', '', '');
  });
});
