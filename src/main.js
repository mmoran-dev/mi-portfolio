import './style.css'

document.querySelector('#app').innerHTML = `
  <header class="site-header">
    <a class="brand" href="#inicio" aria-label="Inicio">MM<span>.</span></a>
    <nav class="main-nav" aria-label="Navegación principal">
      <a href="#proyectos">Proyectos</a>
      <a href="#sobre-mi">Sobre mí</a>
      <a class="nav-contact" href="#contacto">Hablemos <span aria-hidden="true">↗</span></a>
    </nav>
  </header>

  <main>
    <section class="hero section-wrap" id="inicio">
      <div class="hero-copy">
        <p class="eyebrow"><span class="status-dot"></span> Estudiante de Ingeniería en Informática</p>
        <h1>HI, I'M <span class="gradient-text">MARIA.</span></h1>
        <h2>Aprendiendo, <span class="gradient-text">creando</span> y desarrollando.</h2>
        <p class="hero-description">Soy estudiante de Ingeniería en Informática, interesada en la programación, el desarrollo web y las nuevas tecnologías.</p>
        <div class="hero-actions">
          <a class="button button-primary" href="#proyectos">Ver proyectos <span aria-hidden="true">↘</span></a>
          <a class="text-link" href="#sobre-mi">Conoceme un poco <span aria-hidden="true">→</span></a>
        </div>
        <div class="hero-meta">
          <span>Estudiante de Informática</span><span>Desarrollo web</span><span>Buenos Aires, AR</span>
        </div>
      </div>

      <div class="hero-art" aria-label="Composición abstracta de interfaces digitales">
        <div class="art-glow"></div>
        <div class="art-window">
          <div class="window-top"><span></span><span></span><span></span><i>studio / overview</i></div>
          <div class="window-body">
            <div class="art-sidebar"><b></b><span></span><span></span><span></span></div>
            <div class="art-content">
              <div class="art-heading"><span></span><b></b></div>
              <div class="art-summary"><i></i><i></i><i></i></div>
              <div class="art-chart">
                <div class="chart-label"><span></span><b></b></div>
                <svg viewBox="0 0 360 112" role="presentation" aria-hidden="true">
                  <defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#8B5CF6" stop-opacity=".28"/><stop offset="1" stop-color="#3B82F6" stop-opacity="0"/></linearGradient></defs>
                  <path d="M0 91 C24 82 31 88 53 69 S88 76 112 57 143 65 166 43 198 61 222 35 255 50 277 26 310 38 335 13 348 22 360 7 V112 H0Z" fill="url(#chartFill)"/>
                  <path d="M0 91 C24 82 31 88 53 69 S88 76 112 57 143 65 166 43 198 61 222 35 255 50 277 26 310 38 335 13 348 22 360 7" fill="none" stroke="#8B5CF6" stroke-width="2.5" stroke-linecap="round"/>
                </svg>
              </div>
              <div class="art-footer"><span></span><span></span><span></span></div>
            </div>
          </div>
        </div>
        <div class="art-tag"><span class="tag-spark">✳</span> ideas en movimiento</div>
        <div class="art-index">01 <span>/</span> 04</div>
      </div>
      <a class="scroll-cue" href="#proyectos"><span></span> Deslizá para explorar</a>
    </section>

    <section class="projects section-wrap" id="proyectos">
      <div class="section-heading">
        <div><p class="eyebrow">Una selección de trabajo</p><h2>Proyectos <span class="muted-heading">destacados</span></h2></div>
        <span class="section-count">01 — 03</span>
      </div>
      <div class="project-grid">
        <article class="project-card project-large">
          <div class="project-visual visual-commerce">
            <div class="commerce-browser">
              <div class="mini-top"><span></span><span></span><span></span><i>atelier.shop</i></div>
              <div class="commerce-content">
                <div class="commerce-nav"><b>atelier</b><span>CATÁLOGO　 COLECCIÓN　 NOSOTROS</span><i>◌　⌕</i></div>
                <div class="commerce-hero"><div><small>NUEVA TEMPORADA / 2025</small><b>Menos, pero<br>mejor.</b><span>Objetos cotidianos con intención.</span><i>Explorar colección　↗</i></div><div class="vase vase-one"></div><div class="vase vase-two"></div></div>
              </div>
            </div>
          </div>
          <div class="project-info"><div><span class="project-type">E-commerce · UI/UX</span><h3>Atelier Objects</h3></div><span class="project-arrow" aria-hidden="true">↗</span></div>
        </article>
        <article class="project-card">
          <div class="project-visual visual-dashboard">
            <div class="dash-card">
              <div class="dash-title"><span>Resumen mensual</span><b>•••</b></div>
              <div class="dash-total">$ 24.680 <small>+12,8%</small></div>
              <div class="dash-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
              <div class="dash-legend"><span>Ingresos</span><span>Este mes</span></div>
            </div>
            <div class="dash-note"><b>↗</b><span>Todo en<br>un vistazo</span></div>
          </div>
          <div class="project-info"><div><span class="project-type">Producto digital · Dashboard</span><h3>Northstar Finance</h3></div><span class="project-arrow" aria-hidden="true">↗</span></div>
        </article>
        <article class="project-card">
          <div class="project-visual visual-mobile">
            <div class="phone-card">
              <div class="phone-notch"></div><div class="phone-greeting"><small>BUEN DÍA, SOFI</small><b>Tu espacio,<br>a tu ritmo.</b></div>
              <div class="phone-image"><div class="sun"></div><div class="hill hill-back"></div><div class="hill hill-front"></div></div>
              <div class="phone-bottom"><span>◉　◌　＋　⌂</span></div>
            </div>
            <div class="mobile-label">Pausa<br>con intención</div>
          </div>
          <div class="project-info"><div><span class="project-type">App mobile · Bienestar</span><h3>Pausa App</h3></div><span class="project-arrow" aria-hidden="true">↗</span></div>
        </article>
      </div>
      <p class="projects-note">Una muestra conceptual de distintas formas de resolver problemas digitales.</p>
    </section>

    <section class="about section-wrap" id="sobre-mi">
      <div class="about-intro">
        <p class="eyebrow">Un poco sobre mí</p>
        <h2>Mi camino en la <span class="gradient-text">tecnología.</span></h2>
      </div>
      <div class="about-copy">
        <p>Soy estudiante de Ingeniería en Informática y me interesa la programación y el desarrollo de software. Me gusta entender cómo funcionan las cosas, analizar problemas y buscar soluciones.</p>
        <p>Actualmente estoy ampliando mis conocimientos y poniendo en práctica lo que aprendo a través de distintos proyectos. Mi objetivo es seguir creciendo, adquirir experiencia y desarrollarme profesionalmente en el área IT.</p>
        <div class="skill-list"><span>HTML y CSS (en aprendizaje)</span><span>JavaScript (conocimientos básicos)</span><span>Python y C (conocimientos básicos)</span><span>Git y GitHub</span></div>
      </div>
    </section>

    <section class="contact section-wrap" id="contacto">
      <div class="contact-card">
        <div class="contact-orb"></div>
        <div class="contact-copy"><p class="eyebrow">¿Tenés algo en mente?</p><h2>Hagamos algo<br><span class="gradient-text">bueno juntos.</span></h2></div>
        <a class="button button-light" href="mari0212@gmail.com">Contactame <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  </main>

  <footer class="site-footer section-wrap">
    <a class="brand" href="#inicio" aria-label="Volver al inicio">MM<span>.</span></a>
    <p>Diseñado con intención. Desarrollado con cuidado.</p>
    <span>© <span id="year"></span></span>
  </footer>
`

document.querySelector('#year').textContent = new Date().getFullYear()
