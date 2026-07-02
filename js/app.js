const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
if (hamburger) {
    hamburger.addEventListener("click", () => navLinks.classList.toggle("active"));
}

window.addEventListener('load', function() {
    const pilih = document.getElementById("pilihPertandingan");
    if (pilih && jadwal16Besar) {
        pilih.innerHTML = `<option value="">-- Pilih Pertandingan --</option>`;
        jadwal16Besar.forEach(p => {
            pilih.innerHTML += `<option value="${p.id}">${p.tim1} vs ${p.tim2}</option>`;
        });
    }

    const daftarJadwal = document.getElementById("daftarJadwal");
    if (daftarJadwal) {
        let html = `<table class="tabel-jadwal"><thead><tr><th>No</th><th>Pertandingan</th><th>Tanggal</th></tr></thead><tbody>`;
        jadwal16Besar.forEach(p => {
            html += `<tr><td>${p.id}</td><td>${p.tim1} vs ${p.tim2}</td><td>${p.tanggal}</td></tr>`;
        });
        html += `</tbody></table>`;
        daftarJadwal.innerHTML = html;
    }

    const pilihNegara = document.getElementById("negaraJuara");
    if (pilihNegara) {
        pilihNegara.innerHTML = `<option value="">-- Pilih Negara --</option>`;
        daftarNegara.forEach(n => pilihNegara.innerHTML += `<option value="${n}">${n}</option>`);
    }

    const isiPapan = document.getElementById("isiPapan");
    if (isiPapan) {
        const daftar = ambilSemuaTebakan();
        const rekap = {};
        daftar.forEach(t => {
            if (!rekap[t.nama]) rekap[t.nama] = { jumlah: 0, poin: 0 };
            rekap[t.nama].jumlah++;
            rekap[t.nama].poin += hitungPoin(t.skor1, t.skor2);
        });
        if (Object.keys(rekap).length > 0) {
            isiPapan.innerHTML = "";
            const urut = Object.entries(rekap).sort((a,b) => b[1].poin - a[1].poin);
            urut.forEach((item, i) => {
                const pos = i+1;
                const kelas = pos===1 ? "peringkat-1" : pos===2 ? "peringkat-2" : pos===3 ? "peringkat-3" : "";
                isiPapan.innerHTML += `<tr class="${kelas}"><td>${pos}</td><td>${item[0]}</td><td>${item[1].jumlah}</td><td><strong>${item[1].poin}</strong></td></tr>`;
            });
        }
    }

    updateStatistik();
});

const tebakForm = document.getElementById("tebakForm");
if (tebakForm) {
    tebakForm.addEventListener("submit", e => {
        e.preventDefault();
        const id = document.getElementById("pilihPertandingan").value;
        if (!id) {
            document.getElementById("pesan").innerHTML = "❌ Pilih pertandingan dulu!";
            document.getElementById("pesan").className = "pesan info";
            return;
        }
        const data = {
            nama: document.getElementById("namaPengguna").value.trim(),
            pertandingan: jadwal16Besar.find(p => p.id == id),
            skor1: parseInt(document.getElementById("skor1").value),
            skor2: parseInt(document.getElementById("skor2").value),
            waktu: new Date().toLocaleString()
        };
        simpanTebakan(data);
        document.getElementById("pesan").innerHTML = "✅ Tebakan disimpan!";
        document.getElementById("pesan").className = "pesan sukses";
        tebakForm.reset();
    });
}

const juaraForm = document.getElementById("juaraForm");
if (juaraForm) {
    juaraForm.addEventListener("submit", e => {
        e.preventDefault();
        const nama = document.getElementById("namaJuara").value.trim();
        const negara = document.getElementById("negaraJuara").value;
        simpanJuara(nama, negara);
        document.getElementById("hasilJuara").innerHTML = `✅ Tebakan Juara: <strong>${negara}</strong>`;
        document.getElementById("hasilJuara").className = "pesan sukses";
        juaraForm.reset();
    });
}