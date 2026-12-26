const LandingPage = {
  async render() {
    return `
      <div class="landing-container">
        <section id="hero" class="hero-section">
          <div class="hero-copy fade-in-up">
            <div class="landing-brand-lockup">
              <img src="/images/logo.png" class="logo" alt="WhereStory Logo" height="60">
              <div class="landing-brand-meta">
                <span class="landing-brand-name">WhereStory</span>
                <span class="landing-kicker-tag">Peta Cerita & Lokasi</span>
              </div>
            </div>
            <h1>Tulis Ceritanya.<br>Tandai Lokasinya.</h1>
            <p class="hero-lead">
              Temukan dan bagikan cerita dari berbagai lokasi di seluruh dunia — lengkap dengan foto, catatan, dan titik peta tempat kejadiannya.
            </p>
            <div class="cta-buttons hero-cta-buttons">
              <a href="#/login" class="btn btn-primary">Mulai Sekarang</a>
              <a href="#descript" class="btn btn-third">Ketahui Lebih Lanjut</a>
            </div>
            <div class="hero-meta">
              <span>Foto & Catatan</span>
              <span>Pin Koordinat</span>
              <span>Arsip Favorit</span>
            </div>
          </div>

          <div class="hero-showcase fade-in-up" style="animation-delay: 0.2s;">
            <div class="preview-stack">
              <div class="preview-card-back" aria-hidden="true"></div>
              <article class="preview-card" aria-label="Contoh tampilan cerita WhereStory">
                <div class="preview-card-bar">
                  <span>Pratinjau Cerita</span>
                  <span><i class="fas fa-map-marker-alt"></i> Bandung</span>
                </div>
                <div class="preview-map-canvas" aria-hidden="true">
                  <span class="map-pin-dot pin-1"><i class="fas fa-map-marker-alt"></i></span>
                  <span class="map-pin-dot pin-2"><i class="fas fa-map-marker-alt"></i></span>
                  <div class="map-pin-active">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>Gedung Sate</span>
                  </div>
                </div>
                <div class="preview-card-body">
                  <div class="preview-author-row">
                    <div>
                      <div class="preview-author">Raka</div>
                      <span class="story-item__date preview-date">Hari ini · 17.40</span>
                    </div>
                    <span class="preview-bookmark" aria-hidden="true">
                      <i class="fas fa-bookmark"></i>
                    </span>
                  </div>
                  <p class="preview-caption">
                    Sore di sekitar Gedung Sate sambil mencatat rute jalan kaki favorit di Bandung.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <div class="landing-strip fade-in-up" aria-label="Ringkasan kemampuan aplikasi">
          <span><i class="fas fa-map-marked-alt"></i> Peta Interaktif</span>
          <span><i class="fas fa-cloud-upload-alt"></i> Unggah Foto & Cerita</span>
          <span><i class="fas fa-bookmark"></i> Daftar Favorit</span>
          <span><i class="fas fa-map-marker-alt"></i> Berbasis Lokasi</span>
        </div>

        <section id="descript" class="descript-section">
          <div class="descript-layout">
            <div class="descript-lead fade-in-up">
              <span class="section-kicker">01 / Tentang</span>
              <h2>Apa itu WhereStory?</h2>
              <dl class="descript-specs">
                <div class="descript-spec-row">
                  <dt>Format</dt>
                  <dd>Web & PWA</dd>
                </div>
                <div class="descript-spec-row">
                  <dt>Konteks</dt>
                  <dd>Cerita & Koordinat Peta</dd>
                </div>
                <div class="descript-spec-row">
                  <dt>Arsip</dt>
                  <dd>Simpan ke Favorit</dd>
                </div>
              </dl>
            </div>

            <div class="description-section descript-panel fade-in-up" style="animation-delay: 0.2s;">
              <p>
                WhereStory memungkinkan Anda menjelajahi berbagai tempat melalui cerita orang-orang yang pernah berada di sana.
              </p>
              <p>
                Baik itu kenangan pribadi, fakta sejarah, atau pengamatan sederhana, setiap momen bisa ditulis, dilengkapi foto, lalu ditandai langsung pada peta.
              </p>
              <div class="descript-steps">
                <div class="descript-step">
                  <span class="step-num">01</span>
                  <span class="step-label">Tulis Cerita</span>
                </div>
                <div class="descript-step">
                  <span class="step-num">02</span>
                  <span class="step-label">Tandai Peta</span>
                </div>
                <div class="descript-step">
                  <span class="step-num">03</span>
                  <span class="step-label">Bagikan & Simpan</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" class="features-section">
          <div class="features-header fade-in-up">
            <span class="section-kicker">02 / Fitur</span>
            <h2>Fitur Unggulan</h2>
          </div>

          <div class="features-bento">
            <article class="feature-card bento-card bento-wide fade-in-up">
              <div class="bento-wide-copy">
                <div class="bento-top">
                  <span class="feature-num">01 / Lokasi</span>
                  <i class="fas fa-map-marked-alt"></i>
                </div>
                <h3>Peta Interaktif</h3>
                <p>
                  Jelajahi cerita berdasarkan lokasi pada peta yang dinamis dan mudah digunakan.
                </p>
                <div class="bento-tags">
                  <span>Pin Koordinat</span>
                  <span>Jelajah Area</span>
                </div>
              </div>
              <div class="feature-visual-map" aria-hidden="true">
                <div class="mini-map-chip chip-a">
                  <i class="fas fa-map-marker-alt"></i> Jakarta
                </div>
                <div class="mini-map-chip chip-b">
                  <i class="fas fa-map-marker-alt"></i> Bandung
                </div>
                <div class="mini-map-chip chip-c">
                  <i class="fas fa-map-marker-alt"></i> Yogyakarta
                </div>
              </div>
            </article>

            <article class="feature-card bento-card bento-composer fade-in-up" style="animation-delay: 0.2s;">
              <div class="bento-top">
                <span class="feature-num">02 / Unggah</span>
                <i class="fas fa-cloud-upload-alt"></i>
              </div>
              <h3>Bagikan Ceritamu</h3>
              <p>
                Unggah foto dan tulis ceritamu dengan mudah untuk dilihat oleh komunitas global.
              </p>
              <div class="feature-visual-composer" aria-hidden="true">
                <div class="composer-thumb">
                  <i class="fas fa-camera"></i>
                </div>
                <div class="composer-lines">
                  <span class="composer-line long"></span>
                  <span class="composer-line short"></span>
                  <span class="composer-pill">
                    <i class="fas fa-map-marker-alt"></i> Pilih Lokasi
                  </span>
                </div>
              </div>
            </article>

            <article class="feature-card bento-card bento-saved fade-in-up" style="animation-delay: 0.4s;">
              <div class="bento-top">
                <span class="feature-num">03 / Arsip</span>
                <i class="fas fa-bookmark"></i>
              </div>
              <h3>Simpan Ceritamu</h3>
              <p>
                Simpan cerita-cerita yang paling Anda sukai untuk dibaca kembali kapan saja.
              </p>
              <div class="feature-visual-saved" aria-hidden="true">
                <div class="saved-row">
                  <i class="fas fa-bookmark"></i>
                  <div>
                    <strong>Catatan Perjalanan</strong>
                    <span>Yogyakarta</span>
                  </div>
                </div>
                <div class="saved-row">
                  <i class="fas fa-bookmark"></i>
                  <div>
                    <strong>Senja di Pantai</strong>
                    <span>Bali</span>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section id="option" class="cta-section">
          <div class="cta-banner fade-in-up">
            <div class="cta-banner-copy">
              <span class="section-kicker">03 / Mulai</span>
              <h2>Siap Bergabung?</h2>
              <p>
                Buat akun atau masuk untuk mulai menjelajahi dan berbagi cerita Anda hari ini.
              </p>
            </div>
            <div class="cta-buttons cta-banner-actions">
              <a href="#/register" class="btn btn-primary">Daftar Akun</a>
              <a href="#/login" class="btn btn-secondary">Masuk</a>
            </div>
          </div>
        </section>
      </div>

      <footer class="main-footer">
        <div class="footer-container">
            <div class="footer-section about-col">
                <div class="footer-logo">About</div>
                <p>
                    WhereStory adalah sebuah platform inovatif yang memungkinkan Anda untuk menjelajahi dunia melalui cerita. 
                    Baik itu kenangan pribadi, fakta sejarah, atau pengamatan sederhana, WhereStory adalah tempat untuk membagikannya.
                </p>
            </div>

            <div class="footer-section links-col">
                <h3>Quick Nav</h3>
                <ul>
                  <li><a href="#hero">Home</a></li>
                  <li><a href="#descript">Description</a></li>
                  <li><a href="#features">Features</a></li>
                  <li><a href="#option">Option</a></li>
                </ul>
            </div>

            <div class="footer-section contact-col">
                <h3>Contact Dev</h3>
                <div class="contact-row">
                  <i class="ph ph-whatsapp-logo"></i>
                  <a href="https://wa.me/+6282159103747" target="_blank">+62 821-5910-3747</a>
                </div>
                <div class="contact-row">
                  <i class="ph ph-envelope"></i>
                  <a href="mailto:hisyam4633@gmail.com" target="_blank">hisyam4633@gmail.com</a>
                </div>
                <div class="footer-socials">
                  <a href="https://www.instagram.com/smhsymz" target="_blank"><i class="ph ph-instagram-logo"></i></a>
                  <a href="https://linkedin.com/in/nuramalihisyam" target="_blank"><i class="ph ph-linkedin-logo"></i></a>
                  <a href="https://www.github.com/Hisyamuel" target="_blank"><i class="ph ph-github-logo"></i></a>
                </div>
            </div>
        </div>
        <p>Copyright © 2025 nuramalihisyam. All Rights Reserved.</p>
      </footer>
    `;
  },

  async afterRender() {
    // Fungsi ini dapat digunakan untuk menambahkan event listener atau manipulasi DOM lainnya setelah render
    const elements = document.querySelectorAll('.fade-in-up');
    elements.forEach(el => {
      el.classList.add('visible');
    });
  },
};

export default LandingPage;