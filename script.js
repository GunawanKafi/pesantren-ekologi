// Variabel Global untuk manajemen Game State
let topikAktif = "";
let gameInterval; // Untuk menyimpan ID interval agar bisa dihentikan saat ganti halaman

// Database Konten beserta template HTML untuk Minigame
// Database Konten beserta template HTML untuk Minigame
const dataMateri = {
  kelestarian: {
    judul: "Kelestarian Lingkungan",
    deskripsi:
      "Manusia diturunkan ke bumi sebagai Khalifah. Tugas kita menjaga Mizan (keseimbangan) alam.",

    // UPDATE: Pembagian align center dan justify
    materiFull: `
            <div style="text-align: center; margin-bottom: 25px; border-bottom: 2px dashed var(--hijau-muda); padding-bottom: 15px;">
                <h3 style="color: var(--hijau); font-size: 1.5rem; margin-bottom: 10px;">Materi: Mizan dan Khalifah</h3>
                <p style="font-style: italic; color: #555;">Allah berfirman agar manusia tidak berbuat kerusakan di muka bumi. Sebagai Khalifah, segala bentuk pembangunan harus diimbangi dengan pelestarian alam agar 'timbangan' bumi tidak rusak.</p>
            </div>
            <div style="text-align: justify; line-height: 1.8;">
                <ol>
                    <li><h3>Alam sebagai "Ayat" Tuhan</h3></li>
                    <ul>
                        <li><b>Alam Bukan Benda Mati:</b> Jelaskan bahwa dalam Islam, alam semesta dan seluruh isinya senantiasa bertasbih kepada Allah (QS. Al-Isra: 44).</li>
                        <li><b>Membaca Ayat Kauniyah:</b> Al-Qur'an adalah ayat Qauliyah (yang tertulis/difirmankan), sedangkan alam semesta adalah ayat Kauniyah (yang tercipta/terbentang).</li>
                    </ul>
                    <br>
                    <li><h3>Prinsip Mizan (Keseimbangan Ekosistem)</h3></li>
                    <ul>
                        <li><b>Hukum Ekologi Al-Qur'an:</b> Allah menciptakan bumi dengan mizan atau keseimbangan yang sangat presisi (QS. Ar-Rahman: 7-9).</li>
                        <li><b>Dampak Rusaknya Keseimbangan:</b> Ketika manusia memburu hewan secara berlebihan atau menebang hutan secara masif, mizan ini rusak (QS. Ar-Rum: 41).</li>
                    </ul>
                    <br>
                    <li><h3>Khalifah: Mandat Pemeliharaan, Bukan Eksploitasi</h3></li>
                    <ul>
                        <li><b>Meluruskan Paradigma:</b> Banyak yang keliru mengartikan status khalifah (pemimpin di bumi) sebagai izin untuk menguras habis isi bumi demi keuntungan ekonomi.</li>
                        <li><b>Restorasi Ekologi:</b> Tugas khalifah bukan sebatas "tidak merusak", melainkan aktif "memperbaiki".</li>
                    </ul>
                    <br>
                    <li><h3>Rahmatan Lil 'Alamin: Kasih Sayang Lintas Spesies</h3></li>
                    <ul>
                        <li><b>Etika Terhadap Satwa:</b> Ajaran Islam sangat ketat melindungi hak hewan peliharaan maupun hewan liar.</li>
                        <li><b>Konservasi di Masa Kritis:</b> Sampaikan fakta sejarah bahwa bahkan dalam kondisi darurat seperti perang, Nabi Muhammad SAW dan khalifah setelahnya (seperti Abu Bakar) melarang keras pasukannya untuk menebang pohon yang berbuah atau membunuh hewan ternak tanpa alasan perut.</li>
                    </ul>
                </ol>
            </div>
        `,

    interaksiFull: `
            <h3 style="text-align: center;">🎮 Interaksi: Timbangan Alam</h3>
            <p style="text-align: center;">Seimbangkan bumi! Tambahkan elemen alam untuk mengimbangi polusi.</p>
            <div id="game-area" style="position:relative; height: 250px; background:var(--kulit); border: 2px solid var(--hijau); border-radius: 10px; margin-top:20px; overflow:hidden; display:flex; flex-direction:column; align-items:center; justify-content:center;">
                <div id="timbangan-beam" style="width: 80%; height: 20px; background: var(--teks-gelap); transition: transform 0.5s; display:flex; justify-content:space-between; align-items:flex-end; padding:0 20px;">
                    <div style="font-size: 3rem; transform: translateY(-10px);">🌳</div>
                    <div style="font-size: 3rem; transform: translateY(-10px);">🏭</div>
                </div>
                <div style="width: 0; height: 0; border-left: 30px solid transparent; border-right: 30px solid transparent; border-bottom: 50px solid var(--kuning);"></div>
                <button onclick="tambahAlam()" style="margin-top:20px; padding:10px 20px; background:var(--hijau); color:white; border:none; border-radius:5px; cursor:pointer; font-weight:bold;">Tanam Pohon (+1 Alam)</button>
            </div>
            <p id="game-status" style="margin-top:10px; font-weight:bold; color:var(--hijau); text-align:center;"></p>
        `,
  },
  kebersihan: {
    judul: "Kebersihan Lingkungan",
    deskripsi:
      "Menyingkirkan gangguan di jalan adalah bentuk sedekah yang nyata.",

    // UPDATE: Pembagian align center dan justify
    materiFull: `
            <div style="text-align: center; margin-bottom: 25px; border-bottom: 2px dashed var(--hijau-muda); padding-bottom: 15px;">
                <h3 style="color: var(--hijau); font-size: 1.5rem; margin-bottom: 10px;">Materi: Thaharah Sosial</h3>
                <p style="font-style: italic; color: #555;">Kebersihan bukan cuma soal mandi atau wudhu. Menjaga ruang publik dari bahaya (pecahan kaca, paku, sampah) adalah cabang keimanan dan bernilai sedekah.</p>
            </div>
            <div style="text-align: justify; line-height: 1.8;">
                <ol>
                    <li><h3>Memperluas Makna Thaharah (Bersucian) di Era Modern</h3></li>
                    <ul>
                        <li><b>Lebih dari Sekadar Wudhu:</b> Siswa biasanya memahami thaharah sebatas membersihkan diri dari hadas (wudhu/mandi wajib) dan najis sebelum shalat.</li>
                        <li><b>Lingkungan yang Sakit:</b> Jika tubuh yang kotor bisa membuat ibadah tidak sah, lingkungan yang kotor (penuh sampah plastik, selokan mampet) mencerminkan kualitas keimanan komunitas tersebut yang sedang "sakit".</li>
                    </ul>
                    <br>
                    <li><h3>Menyingkirkan Gangguan: Sedekah Paling Sederhana</h3></li>
                    <ul>
                        <li><b>Hadis Menyingkirkan Duri:</b> Ada hadis populer riwayat Muslim: "Iman itu ada tujuh puluh lebih cabangnya... yang paling rendah adalah menyingkirkan gangguan dari jalan.".</li>
                        <li><b>Konteks Kekinian:</b> Gangguan bukan lagi sekadar duri atau batu, melainkan puntung rokok, bungkus plastik camilan, genangan air kotor penular demam berdarah, atau sisa kabel dan oli di lantai bengkel sekolah. Membersihkan semua itu bernilai sedekah.</li>
                    </ul>
                    <br>
                    <li><h3>Mengelola Sampah sebagai Fardhu Kifayah</h3></li>
                    <ul>
                        <li><b>Tanggung Jawab Kolektif:</b> Mengelola sampah agar tidak membahayakan masyarakat adalah kewajiban sosial (fardhu kifayah).</li>
                        <li><b>Pemisahan Sampah di Sumbernya:</b> "sampah yang tercampur adalah masalah, sampah yang terpisah adalah sumber daya.".</li>
                    </ul>
                    <br>
                    <li><h3>Pendekatan Sistem: Lingkungan sebagai Program yang Harus tata ulang</h3></li>
                    <ul>
                        <li><b>Melihat Lingkungan Secara Visual dan Terstruktur:</b> Lingkungan yang kotor ibarat program yang penuh dengan bug atau error (sampah). Bug ini menyebabkan sistem menjadi lambat, lag, atau bahkan crash (banjir, wabah penyakit).</li>
                        <li><b>Tindakan Perbaikan:</b> Membersihkan lingkungan dan membuat sistem pembuangan sampah yang benar sama dengan mengoptimalkan sumber daya.</li>
                    </ul>
                    <br>
                    <li><h3>Konsep 3R sebagai Pencegahan Mubazir</h3></li>
                    <ul>
                        <li><b>Mencegah Sebelum Terjadi:</b> Membersihkan lingkungan tidak hanya soal menyapu, tapi mencegah sampah itu ada sejak awal (Reduce).</li>
                        <li><b>Memanfaatkan Aset Sisa:</b> Alih-alih membuang material, barang bekas bisa di-Reuse atau di-Recycle menjadi aset baru. Ini adalah bentuk nyata mensyukuri nikmat benda dan menghindari perilaku tabdzir (menyia-nyiakan).</li>
                    </ul>
                </ol>
            </div>
        `,

    interaksiFull: `
            <h3 style="text-align: center;">🎮 Interaksi: Jalan Menuju Masjid</h3>
            <p style="text-align: center;">Klik/Tap sampah dan rintangan untuk menyingkirkannya! Kumpulkan sedekah.</p>
            <div id="game-area" style="position:relative; height: 300px; background:#ddd; border: 2px solid var(--hijau); border-radius: 10px; margin-top:20px; overflow:hidden;">
                </div>
            <div style="display:flex; justify-content:space-between; margin-top:10px; font-weight:bold; padding: 0 10px;">
                <span style="color:var(--hijau);">Sedekah: <span id="score-sedekah">0</span></span>
                <span style="color:var(--teks-gelap);">Waktu: <span id="waktu-game">15</span>s</span>
            </div>
        `,
  },
  hemat: {
    judul: "Hemat Energi",
    deskripsi: "Hindari sifat Israf (berlebihan) dan Tabdzir (menyia-nyiakan).",

    // UPDATE: Pembagian align center dan justify
    materiFull: `
            <div style="text-align: center; margin-bottom: 25px; border-bottom: 2px dashed var(--hijau-muda); padding-bottom: 15px;">
                <h3 style="color: var(--hijau); font-size: 1.5rem; margin-bottom: 10px;">Materi: Anti-Israf & Tabdzir</h3>
                <p style="font-style: italic; color: #555;">Listrik dan air adalah sumber daya. Membiarkannya terbuang sia-sia adalah perbuatan setan (Tabdzir). Latih kepekaanmu melihat pemborosan.</p>
            </div>
            <div style="text-align: justify; line-height: 1.8;">
                <ol>
                    <li><h3>Membedakan Israf dan Tabdzir (Pemborosan)</h3></li>
                    <ul>
                        <li><b>Israf (Berlebihan):</b> Menggunakan sesuatu yang halal/dibolehkan, tetapi melebihi batas kebutuhan sesungguhnya.</li>
                        <li><b>Tabdzir (Menyia-nyiakan):</b> Menggunakan sumber daya untuk sesuatu yang sama sekali tidak ada manfaatnya (sia-sia) (QS. Al-Isra: 27).</li>
                    </ul>
                    <br>
                    <li><h3>Sunnah Nabi: Efisiensi dan Keselamatan</h3></li>
                    <ul>
                        <li><b>Mematikan Api di Malam Hari:</b> Rasulullah SAW pernah memerintahkan umatnya untuk mematikan lampu (yang saat itu berupa api/pelita) ketika hendak tidur.</li>
                        <li><b>Konteks Modern:</b> Mematikan alat elektronik yang tidak digunakan bukan hanya menghemat biaya dan pahala, tetapi juga mencegah korsleting listrik yang mematikan.</li>
                    </ul>
                    <br>
                    <li><h3>Logika Resource Management (Manajemen Sumber Daya)</h3></li>
                    <ul>
                        <li><b>Optimalisasi (Optimization):</b> Menghemat energi adalah bentuk optimalisasi. Mematikan saklar yang tidak perlu sama dengan menghentikan background process yang memberatkan bumi.</li>
                    </ul>
                    <br>
                    <li><h3>Jejak Karbon (Carbon Footprint) dan Dzalim Ekologi</h3></li>
                    <ul>
                        <li><b>Dari Mana Asal Listrik Kita?:</b> Listrik sebagian besar masih berasal dari pembakaran batu bara.</li>
                        <li><b>Dampak Berantai:</b> Asap tersebut mencemari udara, membuat bumi makin panas, membuang-buang listrik tanpa sadar membuat kita menzalimi orang lain dan merusak ciptaan Allah.</li>
                    </ul>
                </ol>
            </div>
        `,

    interaksiFull: `
            <h3 style="text-align: center;">🎮 Interaksi: Patroli Sakelar</h3>
            <p style="text-align: center;">Matikan perangkat yang menyala sebelum Israf Meter penuh!</p>
            <div style="background:#eee; height:20px; border-radius:10px; margin: 15px 0; overflow:hidden; border:1px solid #ccc;">
                <div id="israf-bar" style="width: 0%; height:100%; background:red; transition: width 0.3s;"></div>
            </div>
            <div id="game-area" style="display:grid; grid-template-columns: 1fr 1fr; gap:10px; background:var(--kulit); padding:20px; border: 2px solid var(--hijau); border-radius: 10px;">
                </div>
            <p id="game-status" style="margin-top:10px; font-weight:bold; text-align:center;"></p>
        `,
  },
};

// ... (Sisa kode fungsi navigasi dan logika minigame di bawahnya tetap sama seperti sebelumnya)

// --- FUNGSI NAVIGASI ---

function bukaDetail(idTopik) {
  bersihkanGame(); // Reset game sebelumnya jika ada
  topikAktif = idTopik;
  document.getElementById("landing-page").classList.add("hidden");
  document.getElementById("detail-page").classList.remove("hidden");
  document.getElementById("content-area").classList.add("hidden");
  document.getElementById("detail-judul").innerText = dataMateri[idTopik].judul;
  document.getElementById("detail-deskripsi").innerText =
    dataMateri[idTopik].deskripsi;
}

function kembaliKeHome() {
  bersihkanGame();
  document.getElementById("detail-page").classList.add("hidden");
  document.getElementById("landing-page").classList.remove("hidden");
  topikAktif = "";
}

function tampilkanKonten(jenis) {
  bersihkanGame(); // Pastikan tidak ada game berjalan di background
  const contentArea = document.getElementById("content-area");
  contentArea.classList.remove("hidden");

  if (jenis === "materi") {
    contentArea.innerHTML = dataMateri[topikAktif].materiFull;
  } else if (jenis === "interaksi") {
    contentArea.innerHTML = dataMateri[topikAktif].interaksiFull;
    mulaiGame(); // Panggil fungsi inisiasi game
  }
  contentArea.scrollIntoView({ behavior: "smooth" });
}

function bersihkanGame() {
  if (gameInterval) clearInterval(gameInterval);
}

// --- LOGIKA MINIGAME ---

function mulaiGame() {
  if (topikAktif === "kelestarian") initGameKelestarian();
  if (topikAktif === "kebersihan") initGameKebersihan();
  if (topikAktif === "hemat") initGameHemat();
}

// 1. Logika Timbangan Alam
let keseimbangan = 20; // Mulai dengan kondisi miring ke kanan (polusi)
function initGameKelestarian() {
  keseimbangan = 20;
  updateTimbangan();
}
function tambahAlam() {
  if (keseimbangan > 0) {
    keseimbangan -= 5; // Mengurangi kemiringan
    updateTimbangan();
    if (keseimbangan <= 0) {
      document.getElementById("game-status").innerText =
        "Alhamdulillah! Mizan (Keseimbangan) berhasil dipulihkan.";
    }
  }
}
function updateTimbangan() {
  const beam = document.getElementById("timbangan-beam");
  if (beam) beam.style.transform = `rotate(${keseimbangan}deg)`;
}

// 2. Logika Jalan Menuju Masjid
function initGameKebersihan() {
  let score = 0;
  let waktu = 15;
  const gameArea = document.getElementById("game-area");
  const rintangan = ["🍌", "🪨", "🗑️", "🔨"]; // Asset sampah

  gameInterval = setInterval(() => {
    waktu--;
    document.getElementById("waktu-game").innerText = waktu;

    // Spawn rintangan secara acak
    if (waktu > 0 && Math.random() > 0.3) {
      const item = document.createElement("div");
      item.innerText = rintangan[Math.floor(Math.random() * rintangan.length)];
      item.style.position = "absolute";
      item.style.fontSize = "2rem";
      item.style.left = Math.random() * 80 + "%";
      item.style.top = Math.random() * 80 + "%";
      item.style.cursor = "pointer";

      // Mekanik menyingkirkan (klik)
      item.onclick = function () {
        score++;
        document.getElementById("score-sedekah").innerText = score;
        this.remove();
      };
      gameArea.appendChild(item);

      // Hapus otomatis jika tidak di-klik (menyimulasikan terlewat)
      setTimeout(() => {
        if (item.parentNode) item.remove();
      }, 1500);
    }

    if (waktu <= 0) {
      clearInterval(gameInterval);
      gameArea.innerHTML = `<div style="display:flex; height:100%; align-items:center; justify-content:center; font-size:1.5rem; font-weight:bold; color:var(--hijau);">Masya Allah! Kamu mengumpulkan ${score} Sedekah.</div>`;
    }
  }, 1000);
}

// 3. Logika Patroli Sakelar
function initGameHemat() {
  const gameArea = document.getElementById("game-area");
  let israfValue = 0;
  const devices = [
    {
      nama: "Kipas",
      isOn: false,
      iconOff: "🌬️ (Mati)",
      iconOn: "🌪️ (Menyala)",
    },
    {
      nama: "Keran Air",
      isOn: false,
      iconOff: "🚰 (Mati)",
      iconOn: "💦 (Luber)",
    },
    {
      nama: "Lampu",
      isOn: false,
      iconOff: "💡 (Mati)",
      iconOn: "🌟 (Menyala)",
    },
    {
      nama: "TV",
      isOn: false,
      iconOff: "📺 (Mati)",
      iconOn: "📺 ⚡ (Menyala)",
    },
  ];

  // Render perangkat
  function renderDevices() {
    gameArea.innerHTML = "";
    devices.forEach((dev, index) => {
      const btn = document.createElement("button");
      btn.innerHTML = `<strong>${dev.nama}</strong><br>${dev.isOn ? dev.iconOn : dev.iconOff}`;
      btn.style.padding = "15px";
      btn.style.fontSize = "1.2rem";
      btn.style.borderRadius = "10px";
      btn.style.border = dev.isOn
        ? "2px solid red"
        : "2px solid var(--hijau-muda)";
      btn.style.backgroundColor = dev.isOn ? "#ffcccc" : "var(--putih)";
      btn.style.cursor = "pointer";

      // Mekanik klik untuk mematikan
      btn.onclick = () => {
        if (dev.isOn) {
          dev.isOn = false;
          renderDevices();
        }
      };
      gameArea.appendChild(btn);
    });
  }

  renderDevices();

  // Game Loop
  gameInterval = setInterval(() => {
    // Nyalakan perangkat acak
    if (Math.random() > 0.6) {
      const randomIdx = Math.floor(Math.random() * devices.length);
      devices[randomIdx].isOn = true;
      renderDevices();
    }

    // Cek berapa yang nyala, tambah israf meter
    const activeCount = devices.filter((d) => d.isOn).length;
    israfValue += activeCount * 2; // Makin banyak nyala, makin cepat penuh

    document.getElementById("israf-bar").style.width = israfValue + "%";

    if (israfValue >= 100) {
      clearInterval(gameInterval);
      document.getElementById("israf-bar").style.width = "100%";
      document.getElementById("game-status").innerText =
        "Game Over: Pemborosan (Tabdzir) terjadi! Ayo lebih tanggap.";
      document.getElementById("game-status").style.color = "red";
    }
  }, 1000);
}
