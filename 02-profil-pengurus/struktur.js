const API_URL = "https://script.google.com/macros/s/AKfycbzFTIl5cGk7UwyTIzo-vjPrxetj34mSbAUK8AYAlAJvLkVniZVBdlu3-vtSe-jCOmo/exec";
const URL_BAGIAN_KAMU = "../04-umkm-form-anggota/";
let semuaPengurus = [];

$(document).ready(function () {
    $("#btnDaftarAnggota").attr("href", URL_BAGIAN_KAMU);

    $.getJSON(API_URL, function (data) {
        console.log("Data dari API:", data);
        semuaPengurus = data;
        $("#loading").addClass("d-none");
        $("#bagan-area").removeClass("d-none");
        renderBagan(semuaPengurus, "all");
    }).fail(function (jqxhr, textStatus, error) {
        $("#loading").text("Gagal memuat API: " + textStatus + " (" + error + ")");
    });

    $(".filter-btn").on("click", function () {
        const filter = $(this).data("filter");
        $(".filter-btn")
            .removeClass("btn-success active")
            .addClass("btn-outline-success")
            .css({ "background-color": "", "border-color": "" });

        $(this)
            .removeClass("btn-outline-success")
            .addClass("btn-success active")
            .css({ "background-color": "var(--hijau-utama)", "border-color": "var(--hijau-utama)" });

        renderBagan(semuaPengurus, filter);
    });

    $(document).on("click", ".box-pengurus", function () {
        const id = $(this).data("id");
        const p = semuaPengurus.find(item => String(item.id) === String(id));
        if (!p) return;

        const iconClass = p.foto_url ? String(p.foto_url).trim() : "bi-person-circle";
        $("#modalJabatan").text(p.jabatan);
        $("#modalNama").text(p.nama);
        $("#modalDusun").text("Wilayah: " + (p.dusun || "Cisantana"));
        $("#modalTupoksi").text(p.tupoksi || "Koordinasi program kerja Karang Taruna.");
        $("#modalIcon").attr("class", "bi " + iconClass);

        const modal = new bootstrap.Modal(document.getElementById("modalPengurus"));
        modal.show();
    });
});

function renderBagan(data, filter) {
    [1, 2, 3, 4].forEach(lvl => {
        const container = $(`#level-${lvl}`);
        container.empty();

        const filtered = data.filter(item => {
            const levelNum = Number(item.level);
            if (levelNum !== lvl) return false;
            if (filter === "bph") return levelNum <= 3;
            if (filter === "bidang") return levelNum === 4;
            return true;
        });

        if (filtered.length === 0) {
            container.hide();
            return;
        }

        container.show();
        filtered.forEach(p => {
            const iconClass = p.foto_url ? String(p.foto_url).trim() : "bi-person-circle";
            container.append(`
        <div class="box-pengurus" data-id="${p.id}">
          <div class="icon-avatar"><i class="bi ${iconClass}"></i></div>
          <div class="fw-bold small">${p.jabatan}</div>
          <div class="small">${p.nama}</div>
        </div>
      `);
        });
    });
}
