// Pengaturan kontak: isi alamat email pengelola di bawah ini sebelum website dipublikasikan.
const CONTACT_EMAIL = "2511102443054@umkt.ac.id";

const lessons = {
  akademik: {
    title: "Keterampilan Akademik",
    intro: "Keterampilan akademik membantu mahasiswa menyampaikan gagasan secara runtut, mencari informasi yang dapat dipertanggungjawabkan, dan menyajikan hasil belajar.",
    sections: [
      ["Menulis karya ilmiah", "Mulailah dengan memahami topik dan tujuan tulisan. Susun kerangka berisi pendahuluan, pembahasan, dan kesimpulan. Gunakan bahasa formal, periksa kembali ejaan, serta cantumkan sumber setiap gagasan yang bukan milik sendiri."],
      ["Mencari referensi tepercaya", "Gunakan mesin pencari akademik, perpustakaan digital, dan situs jurnal atau institusi. Periksa penulis, tahun terbit, penerbit, relevansi, serta daftar pustaka sumber."],
      ["Membuat presentasi", "Satu slide sebaiknya memuat satu gagasan utama. Gunakan poin singkat, ukuran huruf yang mudah dibaca, ilustrasi yang relevan, dan latihan menyampaikan materi sebelum presentasi."]
    ],
    points: ["Rencanakan tulisan sebelum mulai mengetik.", "Catat identitas sumber sejak awal.", "Gunakan slide sebagai alat bantu, bukan naskah lengkap."]
  },
  digital: {
    title: "Literasi Digital",
    intro: "Literasi digital adalah kemampuan menggunakan teknologi dan informasi digital secara cermat, aman, kritis, dan bertanggung jawab.",
    sections: [
      ["Keamanan akun", "Gunakan kata sandi yang kuat dan berbeda untuk setiap akun. Aktifkan verifikasi dua langkah jika tersedia. Jangan membagikan kode OTP atau informasi masuk kepada orang lain."],
      ["Etika bermedia", "Periksa informasi sebelum membagikannya, gunakan bahasa yang sopan, hormati privasi orang lain, dan cantumkan sumber ketika menggunakan karya pihak lain."],
      ["Dasar riset online", "Tentukan kata kunci yang spesifik, bandingkan beberapa sumber, periksa tanggal dan kredibilitas penerbit, lalu simpan tautan atau data bibliografi untuk dicantumkan."]
    ],
    points: ["Jaga data pribadi.", "Berpikir kritis sebelum membagikan informasi.", "Hormati hak cipta dan privasi."]
  },
  diri: {
    title: "Pengembangan Diri",
    intro: "Pengembangan diri dalam kegiatan kuliah dapat dimulai dari pengelolaan waktu, kebiasaan belajar yang konsisten, dan kemampuan menentukan prioritas.",
    sections: [
      ["Manajemen waktu", "Catat jadwal kuliah dan tenggat tugas. Pecah tugas besar menjadi bagian kecil, tentukan waktu pengerjaan, dan sisakan waktu untuk istirahat."],
      ["Kebiasaan belajar", "Pilih waktu dan tempat belajar yang mendukung fokus. Belajar dalam sesi teratur, ulangi materi, dan evaluasi pemahaman dengan menjelaskan kembali menggunakan kata-kata sendiri."],
      ["Menentukan prioritas", "Tuliskan semua tugas, perhatikan tenggat dan tingkat kepentingannya, lalu kerjakan hal yang paling mendesak dan penting terlebih dahulu."]
    ],
    points: ["Buat jadwal yang realistis.", "Mulai dari target kecil.", "Evaluasi kebiasaan belajar secara berkala."]
  }
};

const articles = {
  catatan: {
    title: "Cara membuat catatan kuliah yang efektif",
    body: `<p>Catatan kuliah yang baik bukan sekadar menyalin semua perkataan dosen. Catatan sebaiknya membantu kamu memahami inti materi dan menemukannya kembali saat dibutuhkan.</p><h4>Langkah sederhana</h4><ol><li>Tulis tanggal, mata kuliah, dan topik.</li><li>Catat konsep utama menggunakan kalimat singkat.</li><li>Tambahkan contoh, istilah penting, atau pertanyaan.</li><li>Setelah kelas, rapikan catatan dan tandai bagian yang belum dipahami.</li></ol><p><b>Tips:</b> Sisakan ruang untuk rangkuman dan pertanyaan di bagian bawah halaman.</p>`
  },
  waktu: {
    title: "Mengatur waktu kuliah dan aktivitas",
    body: `<p>Jadwal yang baik adalah jadwal yang realistis dan dapat dijalankan. Mulailah dengan mencatat semua kegiatan tetap, seperti kuliah, perjalanan, dan waktu istirahat.</p><h4>Coba langkah berikut</h4><ol><li>Catat tenggat setiap tugas.</li><li>Pecah pekerjaan besar menjadi beberapa tahap.</li><li>Alokasikan waktu khusus untuk belajar mandiri.</li><li>Sisakan waktu cadangan jika ada perubahan rencana.</li></ol><p>Evaluasi jadwal setiap akhir minggu dan sesuaikan dengan kebutuhan.</p>`
  },
  aman: {
    title: "Tips menjaga keamanan akun digital",
    body: `<p>Akun digital menyimpan informasi yang perlu dijaga. Kebiasaan sederhana dapat membantu mengurangi risiko akses yang tidak diinginkan.</p><h4>Kebiasaan yang perlu diterapkan</h4><ul><li>Gunakan kata sandi kuat dan unik.</li><li>Aktifkan verifikasi dua langkah.</li><li>Jangan pernah membagikan kode OTP.</li><li>Periksa alamat situs sebelum memasukkan data.</li><li>Hindari membuka tautan atau lampiran mencurigakan.</li></ul><p>Jika menerima pesan yang meminta data rahasia, berhenti sejenak dan periksa kebenarannya melalui saluran resmi.</p>`
  }
};

const topicSearch = document.getElementById("topicSearch");
const categoryCards = [...document.querySelectorAll(".category-card")];
topicSearch.addEventListener("input", () => {
  const q = topicSearch.value.toLowerCase().trim();
  let shown = 0;
  categoryCards.forEach(card => {
    const match = (card.dataset.search + " " + card.innerText).toLowerCase().includes(q);
    card.hidden = !match;
    if (match) shown++;
  });
  document.getElementById("emptyState").hidden = shown !== 0;
});

document.querySelectorAll(".detail-btn").forEach(button => {
  button.addEventListener("click", () => {
    const lesson = lessons[button.dataset.topic];
    document.getElementById("lessonTitle").textContent = lesson.title;
    document.getElementById("lessonContent").innerHTML =
      `<p>${lesson.intro}</p>` +
      lesson.sections.map(([title, body]) => `<h4>${title}</h4><p>${body}</p>`).join("") +
      `<h4>Poin penting</h4><ul>${lesson.points.map(p => `<li>${p}</li>`).join("")}</ul>`;
    document.getElementById("lessonPanel").hidden = false;
    document.getElementById("lessonPanel").scrollIntoView({behavior:"smooth",block:"nearest"});
  });
});
document.getElementById("closePanel").addEventListener("click", () => document.getElementById("lessonPanel").hidden = true);

function showArticle(key) {
  const article = articles[key];
  document.getElementById("articleTitle").textContent = article.title;
  document.getElementById("articleContent").innerHTML = article.body;
  document.getElementById("articlePanel").hidden = false;
  document.getElementById("articlePanel").scrollIntoView({behavior:"smooth",block:"nearest"});
}
document.querySelectorAll(".article-open").forEach(button => button.addEventListener("click", () => showArticle(button.dataset.article)));
document.getElementById("closeArticle").addEventListener("click", () => document.getElementById("articlePanel").hidden = true);

let activeFilter = "Semua";
const articleCards = [...document.querySelectorAll(".article-card")];
function filterArticles() {
  const q = document.getElementById("articleSearch").value.toLowerCase().trim();
  articleCards.forEach(card => {
    const categoryMatch = activeFilter === "Semua" || card.dataset.category === activeFilter;
    const textMatch = (card.dataset.title + " " + card.innerText).toLowerCase().includes(q);
    card.hidden = !(categoryMatch && textMatch);
  });
}
document.querySelectorAll(".pill").forEach(pill => pill.addEventListener("click", () => {
  document.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
  pill.classList.add("active"); activeFilter = pill.dataset.filter; filterArticles();
}));
document.getElementById("articleSearch").addEventListener("input", filterArticles);

const quiz = [
  {q:"Apa tujuan utama mencantumkan sumber dalam tulisan ilmiah?",a:["Agar tulisan menjadi lebih panjang","Menghargai karya orang lain dan menunjukkan asal informasi","Agar tidak perlu membuat kesimpulan"],correct:1,why:"Sumber membantu pembaca menelusuri informasi dan menghargai karya penulis aslinya."},
  {q:"Manakah kebiasaan yang membantu menjaga keamanan akun?",a:["Membagikan kode OTP kepada teman","Menggunakan satu kata sandi untuk semua akun","Mengaktifkan verifikasi dua langkah"],correct:2,why:"Verifikasi dua langkah menambah lapisan perlindungan saat masuk ke akun."},
  {q:"Langkah awal yang baik untuk mengatur waktu belajar adalah...",a:["Mencatat jadwal dan tenggat tugas","Mengerjakan semua tugas sekaligus","Mengabaikan waktu istirahat"],correct:0,why:"Dengan mengetahui jadwal dan tenggat, kamu dapat menyusun prioritas secara realistis."}
];
let quizIndex=0, quizAnswered=false;
function renderQuiz(){
  const item=quiz[quizIndex]; quizAnswered=false;
  document.getElementById("quizProgress").textContent=`${quizIndex+1} / ${quiz.length}`;
  document.getElementById("questionText").textContent=item.q;
  document.getElementById("quizFeedback").textContent="Pilih satu jawaban yang paling tepat.";
  document.getElementById("nextQuestion").disabled=true;
  document.getElementById("nextQuestion").textContent=quizIndex===quiz.length-1?"Ulangi latihan ↻":"Selanjutnya →";
  document.getElementById("answerList").innerHTML=item.a.map((a,i)=>`<button class="answer-option" data-answer="${i}">${String.fromCharCode(65+i)}. ${a}</button>`).join("");
  document.querySelectorAll(".answer-option").forEach(btn=>btn.addEventListener("click",()=>{
    if(quizAnswered)return; quizAnswered=true;
    const chosen=Number(btn.dataset.answer);
    document.querySelectorAll(".answer-option").forEach((b,i)=>{
      b.disabled=true;if(i===item.correct)b.classList.add("correct");else if(i===chosen)b.classList.add("wrong");
    });
    document.getElementById("quizFeedback").textContent=(chosen===item.correct?"Benar! ":"Belum tepat. ")+item.why;
    document.getElementById("nextQuestion").disabled=false;
  }));
}
document.getElementById("nextQuestion").addEventListener("click",()=>{
  if(quizIndex===quiz.length-1)quizIndex=0;else quizIndex++;
  renderQuiz();
});
renderQuiz();

document.getElementById("contactForm").addEventListener("submit", event=>{
  event.preventDefault();
  if(!CONTACT_EMAIL){
    alert("Formulir siap digunakan. Pengelola perlu mengisi CONTACT_EMAIL pada file script.js terlebih dahulu.");
    return;
  }
  const name=document.getElementById("senderName").value.trim();
  const email=document.getElementById("senderEmail").value.trim();
  const message=document.getElementById("senderMessage").value.trim();
  const subject=encodeURIComponent("Saran Ruang Belajar Mahasiswa");
  const body=encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`);
  window.location.href=`mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});

const menuToggle=document.getElementById("menuToggle");
const mainNav=document.getElementById("mainNav");
menuToggle.addEventListener("click",()=>{
  const open=mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(open));
});
mainNav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
  mainNav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");
}));
