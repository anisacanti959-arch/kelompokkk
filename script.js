document.addEventListener("DOMContentLoaded", function () {
  var dataHewan = [
    {
      id: "kucing",
      nama: "Kucing",
      emoji: "🐱",
      suara: "Meong",
      badge: "bg-amber-100 text-amber-800 border-amber-200",
      tombol: "bg-amber-400 hover:bg-amber-500 text-slate-950",
      habitat: "Rumah & Sekitar Manusia",
      makna: "Menyapa atau minta perhatian",
      deskripsi: "Kucing mengeong dengan suara yang lembut dan manja."
    },
    {
      id: "anjing",
      nama: "Anjing",
      emoji: "🐶",
      suara: "Guk-guk",
      badge: "bg-sky-100 text-sky-800 border-sky-200",
      tombol: "bg-sky-400 hover:bg-sky-500 text-slate-950",
      habitat: "Rumah & Taman",
      makna: "Mengajak bermain atau waspada",
      deskripsi: "Anjing menggonggong saat bermain, menyapa, atau menjaga."
    },
    {
      id: "gajah",
      nama: "Gajah",
      emoji: "🐘",
      suara: "Prrr-Tooot",
      badge: "bg-emerald-100 text-emerald-800 border-emerald-200",
      tombol: "bg-emerald-400 hover:bg-emerald-500 text-slate-950",
      habitat: "Hutan & Sabana",
      makna: "Panggilan kawanan atau emosi",
      deskripsi: "Gajah meniupkan suara mirip terompet lewat belalainya."
    },
    {
      id: "sapi",
      nama: "Sapi",
      emoji: "🐮",
      suara: "Mooo",
      badge: "bg-rose-100 text-rose-800 border-rose-200",
      tombol: "bg-rose-400 hover:bg-rose-500 text-white",
      habitat: "Padang Rumput & Peternakan",
      makna: "Menyapa kelompok atau lapar",
      deskripsi: "Sapi melenguh dengan suara panjang dan bernada rendah."
    }
  ];

  var hewanTerpilih = "kucing";
  var ctxSuara = null;

  var gridHewan = document.getElementById("gridHewan");
  var playerAudio = document.getElementById("playerAudio");
  var playerVideo = document.getElementById("playerVideo");
  var statusTeks = document.getElementById("statusTeks");

  function cariHewan(id) {
    for (var i = 0; i < dataHewan.length; i++) {
      if (dataHewan[i].id === id) return dataHewan[i];
    }
    return dataHewan[0];
  }

  function ambilMedia(id) {
    if (typeof MEDIA_CONFIG !== "undefined" && MEDIA_CONFIG && MEDIA_CONFIG[id]) {
      return {
        foto: MEDIA_CONFIG[id].foto || "",
        audio: MEDIA_CONFIG[id].audio || "",
        video: MEDIA_CONFIG[id].video || ""
      };
    }
    return { foto: "", audio: "", video: "" };
  }

  function bunyiBawaan(id) {
    try {
      var AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!ctxSuara) ctxSuara = new AudioContextClass();
      if (ctxSuara.state === "suspended") ctxSuara.resume();

      var now = ctxSuara.currentTime;
      var osc = ctxSuara.createOscillator();
      var gain = ctxSuara.createGain();

      if (id === "kucing") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(820, now + 0.35);
        osc.frequency.exponentialRampToValueAtTime(460, now + 0.9);
        gain.gain.setValueAtTime(0.25, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.9);
        osc.connect(gain);
        gain.connect(ctxSuara.destination);
        osc.start(now);
        osc.stop(now + 0.9);
      } else if (id === "anjing") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(290, now);
        osc.frequency.exponentialRampToValueAtTime(160, now + 0.25);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
        osc.connect(gain);
        gain.connect(ctxSuara.destination);
        osc.start(now);
        osc.stop(now + 0.25);
      } else if (id === "gajah") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(175, now);
        osc.frequency.exponentialRampToValueAtTime(470, now + 0.65);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.85);
        osc.connect(gain);
        gain.connect(ctxSuara.destination);
        osc.start(now);
        osc.stop(now + 0.85);
      } else {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(145, now);
        osc.frequency.linearRampToValueAtTime(130, now + 1.0);
        gain.gain.setValueAtTime(0.22, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 1.0);
        osc.connect(gain);
        gain.connect(ctxSuara.destination);
        osc.start(now);
        osc.stop(now + 1.0);
      }
    } catch (e) {
      // Abaikan jika browser membatasi audio
    }
  }

  function mainkanSuara(id) {
    var h = cariHewan(id);
    var media = ambilMedia(id);

    if (media.audio && media.audio.trim() !== "") {
      statusTeks.textContent = "Memutar: " + media.audio.trim();
      playerAudio.src = media.audio.trim();
      playerAudio.play().catch(function () {
        statusTeks.textContent = "Nada dasar " + h.nama;
        bunyiBawaan(id);
      });
    } else {
      statusTeks.textContent = "Nada dasar " + h.nama + ' ("' + h.suara + '")';
      bunyiBawaan(id);
    }
  }

  function gambarKartu() {
    var html = "";
    for (var i = 0; i < dataHewan.length; i++) {
      var h = dataHewan[i];
      var media = ambilMedia(h.id);
      var aktifClass = h.id === hewanTerpilih ? " aktif" : "";
      var tampilanFoto = media.foto && media.foto.trim() !== ""
        ? '<img src="' + media.foto.trim() + '" alt="' + h.nama + '" class="w-full h-full object-cover" />'
        : '<span class="text-4xl">' + h.emoji + '</span>';

      html +=
        '<div data-id="' + h.id + '" class="kartu-hewan' + aktifClass + ' kartu-cerah rounded-[2rem] p-5 flex flex-col justify-between cursor-pointer">' +
          '<div>' +
            '<div class="flex items-center justify-between gap-2">' +
              '<div class="w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center overflow-hidden">' +
                tampilanFoto +
              '</div>' +
              '<span class="text-xs font-bold px-3 py-1 rounded-full border ' + h.badge + '">"' + h.suara + '"</span>' +
            '</div>' +
            '<h3 class="font-display text-2xl font-bold text-slate-900 mt-4">' + h.nama + '</h3>' +
            '<p class="text-xs sm:text-sm text-slate-600 mt-1">' + h.deskripsi + '</p>' +
          '</div>' +
          '<div class="mt-5 pt-4 border-t border-amber-100 flex gap-2">' +
            '<button type="button" data-aksi="suara" data-id="' + h.id + '" class="btn-aksi flex-1 py-2.5 px-3 rounded-xl font-bold text-xs sm:text-sm cursor-pointer ' + h.tombol + '">🔊 Suara</button>' +
            '<button type="button" data-aksi="video" data-id="' + h.id + '" class="btn-aksi py-2.5 px-3 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-900 font-bold text-xs sm:text-sm cursor-pointer">🎬 Video</button>' +
          '</div>' +
        '</div>';
    }
    gridHewan.innerHTML = html;
  }

  function pilihHewan(id, bunyikan, kePlayer) {
    hewanTerpilih = id;
    var h = cariHewan(id);
    var media = ambilMedia(id);

    document.getElementById("aktifEmoji").textContent = h.emoji;
    document.getElementById("aktifNama").textContent = h.nama;
    document.getElementById("aktifSuara").textContent = '"' + h.suara + '"';
    document.getElementById("judulAudio").textContent = "Suara " + h.nama;
    document.getElementById("judulVideo").textContent = "Video " + h.nama;
    document.getElementById("teksHabitat").textContent = h.habitat;
    document.getElementById("teksMakna").textContent = h.makna;
    document.getElementById("teksDeskripsi").textContent = h.deskripsi;
    document.getElementById("emojiAktif").textContent = h.emoji;
    document.getElementById("emojiVideoKosong").textContent = h.emoji;

    var imgAktif = document.getElementById("fotoAktif");
    var emojiAktif = document.getElementById("emojiAktif");
    if (media.foto && media.foto.trim() !== "") {
      imgAktif.src = media.foto.trim();
      imgAktif.classList.remove("hidden");
      emojiAktif.classList.add("hidden");
    } else {
      imgAktif.removeAttribute("src");
      imgAktif.classList.add("hidden");
      emojiAktif.classList.remove("hidden");
    }

    var labelAudio = document.getElementById("labelAudio");
    if (media.audio && media.audio.trim() !== "") {
      playerAudio.src = media.audio.trim();
      labelAudio.textContent = "Audio: " + media.audio.trim();
    } else {
      playerAudio.pause();
      playerAudio.removeAttribute("src");
      labelAudio.textContent = 'Audio: nada dasar ("' + h.suara + '")';
    }

    var boxVideoKosong = document.getElementById("boxVideoKosong");
    var labelVideo = document.getElementById("labelVideo");
    if (media.video && media.video.trim() !== "") {
      playerVideo.src = media.video.trim();
      playerVideo.classList.remove("hidden");
      boxVideoKosong.classList.add("hidden");
    } else {
      playerVideo.pause();
      playerVideo.removeAttribute("src");
      playerVideo.classList.add("hidden");
      boxVideoKosong.classList.remove("hidden");
      labelVideo.textContent = "Atur path video " + h.nama + " di media-config.js";
    }

    gambarKartu();

    if (bunyikan) {
      mainkanSuara(id);
    }

    if (kePlayer) {
      document.getElementById("areaPlayer").scrollIntoView({ behavior: "smooth" });
    }
  }

  // Klik tombol ganti hewan di panel atas
  var tombolGanti = document.querySelectorAll(".btn-ganti-hewan");
  for (var i = 0; i < tombolGanti.length; i++) {
    tombolGanti[i].addEventListener("click", function () {
      var id = this.getAttribute("data-hewan");
      pilihHewan(id, true, false);
    });
  }

  // Klik kartu atau tombol di dalam kartu
  gridHewan.addEventListener("click", function (e) {
    var tombolAksi = e.target.closest(".btn-aksi");
    if (tombolAksi) {
      var idTombol = tombolAksi.getAttribute("data-id");
      var aksi = tombolAksi.getAttribute("data-aksi");
      if (aksi === "video") {
        pilihHewan(idTombol, false, true);
      } else {
        pilihHewan(idTombol, true, false);
      }
      return;
    }

    var kartu = e.target.closest(".kartu-hewan");
    if (kartu) {
      var idKartu = kartu.getAttribute("data-id");
      pilihHewan(idKartu, true, false);
    }
  });

  document.getElementById("btnPutarSuara").addEventListener("click", function () {
    mainkanSuara(hewanTerpilih);
  });

  document.getElementById("btnStop").addEventListener("click", function () {
    playerAudio.pause();
    playerVideo.pause();
    statusTeks.textContent = "Dihentikan";
  });

  pilihHewan("kucing", false, false);
});