// ===============================
// CEK TEKANAN DARAH
// ===============================
function cekTekananDarah() {
    const sistolik = document.getElementById("sistolik").value;
    const diastolik = document.getElementById("diastolik").value;
    const hasil = document.getElementById("hasil");

    if (sistolik === "" || diastolik === "") {
        hasil.innerHTML = "⚠️ Silakan masukkan nilai sistolik dan diastolik.";
        hasil.style.color = "orange";
        return;
    }

    let kategori = "";
    let warna = "";

    if (sistolik < 120 && diastolik < 80) {
        kategori = "Normal ✅";
        warna = "green";
    } else if (sistolik < 140 || diastolik < 90) {
        kategori = "Pra-Hipertensi ⚠️";
        warna = "orange";
    } else if (sistolik < 160 || diastolik < 100) {
        kategori = "Hipertensi Derajat 1 ❗";
        warna = "red";
    } else {
        kategori = "Hipertensi Derajat 2 🚨";
        warna = "darkred";
    }

    hasil.innerHTML = `Hasil: <strong>${kategori}</strong>`;
    hasil.style.color = warna;
}

function resetTensi(){
    const sistolik = document.getElementById("sistolik");
    const diastolik = document.getElementById("diastolik");
    const hasil = document.getElementById("hasil");

    if(sistolik) sistolik.value = "";
    if(diastolik) diastolik.value = "";
    if(hasil){
        hasil.innerHTML = "Hasil akan tampil di sini.";
        hasil.style.color = "";
    }
}
