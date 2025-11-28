// DATA PASIEN (ARRAY)
let dataPasien = [];
let indexHapus = null;


// TAMBAH DATA
document.getElementById("formPasien").addEventListener("submit", function(e){
    e.preventDefault();

    let nama = document.getElementById("nama").value;
    let umur = document.getElementById("umur").value;
    let keluhan = document.getElementById("keluhan").value;

    if(nama === "" || umur === "" || keluhan === ""){
        alert("Semua field harus diisi!");
        return;
    }

    dataPasien.push({ nama, umur, keluhan });

    tampilkanData();
    this.reset();
});

// TAMPILKAN DATA
function tampilkanData(){
    let tbody = document.getElementById("tabelPasien");
    tbody.innerHTML = "";

    dataPasien.forEach((pasien, index) => {
        tbody.innerHTML += `
        <tr>
            <td>${index + 1}</td>
            <td>${pasien.nama}</td>
            <td>${pasien.umur}</td>
            <td>${pasien.keluhan}</td>
            <td>
                <button class="btn btn-warning btn-sm" onclick="bukaEdit(${index})">Edit</button>
                <button class="btn btn-danger btn-sm" onclick="bukaHapus(${index})">Hapus</button>
            </td>
        </tr>
        `;
    });
}

// EDIT
function bukaEdit(index){
    let pasien = dataPasien[index];

    document.getElementById("editIndex").value = index;
    document.getElementById("editNama").value = pasien.nama;
    document.getElementById("editUmur").value = pasien.umur;
    document.getElementById("editKeluhan").value = pasien.keluhan;

    new bootstrap.Modal(document.getElementById('modalEdit')).show();
}

function simpanEdit(){
    let index = document.getElementById("editIndex").value;

    dataPasien[index].nama = document.getElementById("editNama").value;
    dataPasien[index].umur = document.getElementById("editUmur").value;
    dataPasien[index].keluhan = document.getElementById("editKeluhan").value;

    tampilkanData();
    bootstrap.Modal.getInstance(document.getElementById('modalEdit')).hide();
}

// DELETE
function bukaHapus(index){
    indexHapus = index;
    new bootstrap.Modal(document.getElementById('modalDelete')).show();
}

function hapus(){
    dataPasien.splice(indexHapus, 1);
    tampilkanData();
    bootstrap.Modal.getInstance(document.getElementById('modalDelete')).hide();
}

// SIDEBAR TOGGLE (jQuery)
$("#toggleSidebar").click(function(){
    $("#sidebar").toggleClass("show");
});

// NAVIGATION
$("#menuDashboard").click(function(){
    $("#dashboardSection").show();
    $("#pasienSection").hide();

    $(".nav-link").removeClass("active");
    $(this).addClass("active");
});

$("#menuPasien").click(function(){
    $("#dashboardSection").hide();
    $("#pasienSection").show();

    $(".nav-link").removeClass("active");
    $(this).addClass("active");
});
