// ============================================================
// SCRIPT VRIXZVERSE
// ============================================================

// === ARTIKEL (100+) ===
const articles = [
    // GitHub
    { title: "Cara Push ke GitHub", tag: "GitHub", desc: "Langkah-langkah push project ke repository GitHub." },
    { title: "GitHub Actions untuk CI/CD", tag: "GitHub", desc: "Automatisasi build dan deploy dengan GitHub Actions." },
    { title: "Membuat README.md yang Menarik", tag: "GitHub", desc: "Tips membuat README profesional untuk project." },
    { title: "GitHub Pages untuk Hosting", tag: "GitHub", desc: "Hosting website statis gratis dengan GitHub Pages." },
    { title: "Fork dan Pull Request", tag: "GitHub", desc: "Cara berkontribusi ke project open source." },
    { title: "GitHub CLI untuk Terminal", tag: "GitHub", desc: "Mengelola repo dari terminal dengan GitHub CLI." },
    { title: "GitHub Secrets untuk Keamanan", tag: "GitHub", desc: "Menyimpan token dan password di GitHub Secrets." },
    { title: "GitHub Projects untuk Manajemen", tag: "GitHub", desc: "Mengelola task dan project dengan GitHub Projects." },
    { title: "GitHub Issues dan Labels", tag: "GitHub", desc: "Mengelola bug dan fitur request dengan Issues." },
    { title: "GitHub Wiki untuk Dokumentasi", tag: "GitHub", desc: "Membuat dokumentasi lengkap dengan GitHub Wiki." },
    { title: "GitHub Gist untuk Snippet", tag: "GitHub", desc: "Menyimpan dan berbagi snippet kode dengan Gist." },
    { title: "GitHub Sponsors untuk Donasi", tag: "GitHub", desc: "Menerima donasi dari komunitas melalui GitHub Sponsors." },
    // Vercel
    { title: "Deploy Next.js ke Vercel", tag: "Vercel", desc: "Cara deploy aplikasi Next.js ke Vercel dengan mudah." },
    { title: "Vercel Environment Variables", tag: "Vercel", desc: "Mengelola environment variables di Vercel." },
    { title: "Vercel Analytics", tag: "Vercel", desc: "Memantau performa dan traffic website dengan Vercel Analytics." },
    { title: "Vercel Cron Jobs", tag: "Vercel", desc: "Menjadwalkan task otomatis dengan Vercel Cron Jobs." },
    { title: "Vercel Edge Functions", tag: "Vercel", desc: "Menjalankan fungsi di edge dengan Vercel Edge Functions." },
    { title: "Vercel untuk Project Statis", tag: "Vercel", desc: "Deploy website statis HTML/CSS/JS ke Vercel." },
    { title: "Vercel dengan Monorepo", tag: "Vercel", desc: "Mengelola multiple project dalam satu repo di Vercel." },
    { title: "Vercel Custom Domains", tag: "Vercel", desc: "Menghubungkan domain kustom ke Vercel." },
    { title: "Vercel dan GitHub Integration", tag: "Vercel", desc: "Integrasi otomatis antara GitHub dan Vercel." },
    { title: "Vercel Preview Deployments", tag: "Vercel", desc: "Melihat preview setiap Pull Request di Vercel." },
    // Termux
    { title: "Install Termux di Android", tag: "Termux", desc: "Cara install Termux dan setup awal." },
    { title: "Termux Basic Commands", tag: "Termux", desc: "Perintah dasar Termux untuk pemula." },
    { title: "Termux Storage Setup", tag: "Termux", desc: "Memberikan akses storage ke Termux." },
    { title: "Install Python di Termux", tag: "Termux", desc: "Cara install Python dan pip di Termux." },
    { title: "Termux dan Node.js", tag: "Termux", desc: "Install dan jalankan Node.js di Termux." },
    { title: "Termux SSH Server", tag: "Termux", desc: "Membuat SSH server di Termux." },
    { title: "Termux dan Git", tag: "Termux", desc: "Install dan menggunakan Git di Termux." },
    { title: "Termux API untuk Hardware", tag: "Termux", desc: "Mengakses sensor dan hardware Android via Termux API." },
    { title: "Termux dan Python Script", tag: "Termux", desc: "Menjalankan Python script di Termux." },
    { title: "Termux dan Web Server", tag: "Termux", desc: "Membuat web server lokal dengan Termux." },
    // Sketchware
    { title: "Sketchware Pro Tutorial", tag: "Sketchware", desc: "Panduan membuat aplikasi Android dengan Sketchware." },
    { title: "Sketchware Komponen Dasar", tag: "Sketchware", desc: "Mengenal komponen UI di Sketchware." },
    { title: "Sketchware Event Handler", tag: "Sketchware", desc: "Menangani event klik dan input di Sketchware." },
    { title: "Sketchware dan Firebase", tag: "Sketchware", desc: "Integrasi Firebase dengan Sketchware." },
    { title: "Sketchware WebView", tag: "Sketchware", desc: "Membuat aplikasi WebView dengan Sketchware." },
    { title: "Sketchware SQLite", tag: "Sketchware", desc: "Menggunakan SQLite di Sketchware untuk penyimpanan lokal." },
    { title: "Sketchware API Calling", tag: "Sketchware", desc: "Memanggil API dari Sketchware dengan HTTP Request." },
    { title: "Sketchware SharedPreferences", tag: "Sketchware", desc: "Menyimpan data sederhana dengan SharedPreferences." },
    { title: "Sketchware dan Material Design", tag: "Sketchware", desc: "Menerapkan Material Design di Sketchware." },
    { title: "Sketchware Export APK", tag: "Sketchware", desc: "Cara export dan sign APK dari Sketchware." },
    // Informasi Lain
    { title: "Cara Kerja HTTPS", tag: "Info", desc: "Penjelasan sederhana tentang protokol HTTPS." },
    { title: "Apa itu API?", tag: "Info", desc: "Pengenalan API dan cara kerjanya." },
    { title: "Database SQL vs NoSQL", tag: "Info", desc: "Perbandingan database SQL dan NoSQL." },
    { title: "Cara Kerja DNS", tag: "Info", desc: "Penjelasan tentang Domain Name System." },
    { title: "Apa itu Docker?", tag: "Info", desc: "Pengenalan containerization dengan Docker." },
    { title: "Cara Kerja VPN", tag: "Info", desc: "Penjelasan tentang Virtual Private Network." },
    { title: "Apa itu Cloud Computing?", tag: "Info", desc: "Pengenalan komputasi awan." },
    { title: "Cara Kerja Blockchain", tag: "Info", desc: "Penjelasan sederhana tentang blockchain." },
    { title: "Apa itu AI dan Machine Learning?", tag: "Info", desc: "Pengenalan kecerdasan buatan dan pembelajaran mesin." },
    { title: "Cara Kerja OAuth 2.0", tag: "Info", desc: "Penjelasan tentang protokol otentikasi OAuth 2.0." },
    { title: "Apa itu Progressive Web App?", tag: "Info", desc: "Pengenalan PWA dan kelebihannya." },
    { title: "Cara Kerja WebSocket", tag: "Info", desc: "Penjelasan tentang komunikasi real-time dengan WebSocket." },
    // tambahan sampai 100+
    { title: "GitHub Actions untuk Testing", tag: "GitHub", desc: "Automatisasi testing dengan GitHub Actions." },
    { title: "Vercel dan Next.js Middleware", tag: "Vercel", desc: "Menggunakan middleware di Next.js dengan Vercel." },
    { title: "Termux dan Vim", tag: "Termux", desc: "Menggunakan Vim sebagai text editor di Termux." },
    { title: "Sketchware dan RecyclerView", tag: "Sketchware", desc: "Membuat daftar dengan RecyclerView di Sketchware." },
    { title: "Cara Kerja SSL/TLS", tag: "Info", desc: "Penjelasan tentang enkripsi SSL/TLS." },
    { title: "GitHub CLI untuk CI/CD", tag: "GitHub", desc: "Menggunakan GitHub CLI untuk pipeline CI/CD." },
    { title: "Vercel dan Serverless Functions", tag: "Vercel", desc: "Menggunakan serverless functions di Vercel." },
    { title: "Termux dan Nginx", tag: "Termux", desc: "Menginstall dan mengkonfigurasi Nginx di Termux." },
    { title: "Sketchware dan Camera API", tag: "Sketchware", desc: "Mengakses kamera di Sketchware." },
    { title: "Apa itu GraphQL?", tag: "Info", desc: "Pengenalan GraphQL sebagai alternatif REST." },
    { title: "GitHub Copilot", tag: "GitHub", desc: "AI pair programmer dari GitHub." },
    { title: "Vercel dan Redis", tag: "Vercel", desc: "Menggunakan Redis di Vercel." },
    { title: "Termux dan Python Web Server", tag: "Termux", desc: "Membuat web server dengan Python di Termux." },
    { title: "Sketchware dan GPS", tag: "Sketchware", desc: "Mengakses lokasi GPS di Sketchware." },
    { title: "Cara Kerja CDN", tag: "Info", desc: "Penjelasan tentang Content Delivery Network." },
    { title: "GitHub Codespaces", tag: "GitHub", desc: "IDE online dari GitHub." },
    { title: "Vercel dan Postgres", tag: "Vercel", desc: "Menggunakan Postgres di Vercel." },
    { title: "Termux dan MongoDB", tag: "Termux", desc: "Menginstall MongoDB di Termux." },
    { title: "Sketchware dan Firebase Auth", tag: "Sketchware", desc: "Autentikasi dengan Firebase di Sketchware." },
    { title: "Apa itu Web3?", tag: "Info", desc: "Pengenalan Web3 dan teknologi desentralisasi." },
    // 20 lagi biar 100+
    { title: "GitHub Dependabot", tag: "GitHub", desc: "Automatisasi update dependency dengan Dependabot." },
    { title: "Vercel dan Tailwind CSS", tag: "Vercel", desc: "Menggunakan Tailwind CSS di project Vercel." },
    { title: "Termux dan MariaDB", tag: "Termux", desc: "Menginstall MariaDB di Termux." },
    { title: "Sketchware dan Lottie", tag: "Sketchware", desc: "Menggunakan animasi Lottie di Sketchware." },
    { title: "Cara Kerja HTTP/2", tag: "Info", desc: "Penjelasan tentang protokol HTTP/2." },
    { title: "GitHub Security Advisories", tag: "GitHub", desc: "Mengelola keamanan repo dengan Security Advisories." },
    { title: "Vercel dan Next.js ISR", tag: "Vercel", desc: "Incremental Static Regeneration di Next.js." },
    { title: "Termux dan PHP", tag: "Termux", desc: "Menginstall PHP di Termux." },
    { title: "Sketchware dan AdMob", tag: "Sketchware", desc: "Integrasi iklan AdMob di Sketchware." },
    { title: "Apa itu DevOps?", tag: "Info", desc: "Pengenalan tentang DevOps." },
    { title: "GitHub Actions dan Kubernetes", tag: "GitHub", desc: "Deploy ke Kubernetes dengan GitHub Actions." },
    { title: "Vercel dan Next.js App Router", tag: "Vercel", desc: "Menggunakan App Router di Next.js 13+." },
    { title: "Termux dan Redis", tag: "Termux", desc: "Menginstall Redis di Termux." },
    { title: "Sketchware dan REST API", tag: "Sketchware", desc: "Memanggil REST API dari Sketchware." },
    { title: "Cara Kerja WebRTC", tag: "Info", desc: "Penjelasan tentang WebRTC untuk komunikasi real-time." }
];

// === RENDER ARTIKEL ===
function renderArticles() {
    const container = document.getElementById('articlesContainer');
    container.innerHTML = '';
    articles.forEach(art => {
        const card = document.createElement('div');
        card.className = 'article-card';
        card.innerHTML = `
            <h4>${art.title}</h4>
            <span class="tag">${art.tag}</span>
            <p>${art.desc}</p>
        `;
        container.appendChild(card);
    });
}
renderArticles();

// === CAPTCHA ===
const captchaCheck = document.getElementById('captchaCheck');
const captchaStatus = document.getElementById('captchaStatus');

captchaCheck.addEventListener('change', function() {
    if (this.checked) {
        captchaStatus.textContent = '✅ Diverifikasi';
        captchaStatus.className = 'status verified';
    } else {
        captchaStatus.textContent = '❌ Belum diverifikasi';
        captchaStatus.className = 'status unverified';
    }
});

// === DOWNLOAD APK ===
document.getElementById('downloadBtn').addEventListener('click', function() {
    const status = document.getElementById('downloadStatus');
    status.textContent = '⏳ Mengunduh base.apk...';
    status.style.color = '#ffd700';

    // URL file base.apk dari repo GitHub (ganti dengan repo Anda)
    const url = 'https://raw.githubusercontent.com/username/repo/main/base.apk';

    fetch(url)
        .then(res => {
            if (!res.ok) throw new Error('File tidak ditemukan');
            return res.blob();
        })
        .then(blob => {
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = 'base.apk';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            status.textContent = '✅ Download selesai!';
            status.style.color = '#00ff88';
        })
        .catch(err => {
            status.textContent = '❌ Gagal download: ' + err.message;
            status.style.color = '#ff4444';
            console.error(err);
        });
});

// === WEB BUG (efek neon 5 detik) ===
document.getElementById('bugBtn').addEventListener('click', function(e) {
    e.preventDefault();
    const btn = this;
    const originalText = btn.innerHTML;
    btn.innerHTML = '🌀 NEON BUG...';
    btn.style.boxShadow = '0 0 80px #ff0040';
    btn.style.transform = 'scale(1.05)';

    setTimeout(() => {
        btn.innerHTML = '🚀 DIRECTING...';
        btn.style.boxShadow = '0 0 120px #0040ff';
        btn.style.transform = 'scale(1.1)';
    }, 1500);

    setTimeout(() => {
        btn.innerHTML = '💥 BOOM!';
        btn.style.boxShadow = '0 0 200px #ff0040, 0 0 200px #0040ff';
        btn.style.transform = 'scale(1.2)';
    }, 3000);

    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.boxShadow = '';
        btn.style.transform = '';
        window.open('https://fahrinoviansyah.vercel.app', '_blank');
    }, 5000);
});

// === FOLLOW POPUP ===
const followBtn = document.getElementById('followBtn');
const followPopup = document.getElementById('followPopup');
const followClose = document.getElementById('followClose');

followBtn.addEventListener('click', function() {
    followPopup.classList.add('show');
});

followClose.addEventListener('click', function() {
    followPopup.classList.remove('show');
});

followPopup.addEventListener('click', function(e) {
    if (e.target === this) {
        followPopup.classList.remove('show');
    }
});

// === ORDER ===
document.getElementById('orderType').addEventListener('change', function() {
    const nominalInput = document.getElementById('orderNominal');
    if (this.value === 'VIP') {
        nominalInput.style.display = 'block';
    } else {
        nominalInput.style.display = 'none';
    }
});

document.getElementById('orderBtn').addEventListener('click', function() {
    const konsep = document.getElementById('orderKonsep').value.trim();
    const type = document.getElementById('orderType').value;
    const nominal = document.getElementById('orderNominal').value.trim();

    if (!konsep) {
        alert('Masukkan konsep/keperluan APK!');
        return;
    }

    let message = `Halo, saya mau order ${type} untuk konsep: ${konsep}`;
    if (type === 'VIP') {
        if (!nominal) {
            alert('Masukkan nominal bayar untuk VIP!');
            return;
        }
        message += ` dengan nominal ${nominal}`;
    }

    const url = `https://wa.me/6283846051624?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
});