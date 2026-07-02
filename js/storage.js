function simpanTebakan(data) {
    let daftar = JSON.parse(localStorage.getItem("tebakanSkor")) || [];
    daftar.push(data);
    localStorage.setItem("tebakanSkor", JSON.stringify(daftar));
    updateStatistik();
    return true;
}

function ambilSemuaTebakan() {
    return JSON.parse(localStorage.getItem("tebakanSkor")) || [];
}

function simpanJuara(nama, negara) {
    localStorage.setItem("tebakanJuara", JSON.stringify({ nama, negara }));
    updateStatistik();
}

function ambilTebakanJuara() {
    return JSON.parse(localStorage.getItem("tebakanJuara")) || null;
}

function hitungPoin(skorT1, skorT2, skorA1 = null, skorA2 = null) {
    if (!skorA1 && !skorA2) return 5;
    if (skorT1 === skorA1 && skorT2 === skorA2) return 10;
    const hasilT = skorT1 - skorT2;
    const hasilA = skorA1 - skorA2;
    if ((hasilT > 0 && hasilA > 0) || (hasilT < 0 && hasilA < 0) || (hasilT === 0 && hasilA === 0)) return 5;
    return 0;
}

function hapusSemuaData() {
    if (confirm("Yakin ingin menghapus SEMUA data?")) {
        localStorage.clear();
        location.reload();
    }
}

function updateStatistik() {
    const total = ambilSemuaTebakan().length;
    const juara = ambilTebakanJuara() ? 1 : 0;
    const elTotal = document.getElementById('totalPrediksi');
    const elJuara = document.getElementById('totalJuara');
    if (elTotal) elTotal.textContent = total;
    if (elJuara) elJuara.textContent = juara;
}