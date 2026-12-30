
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