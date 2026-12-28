import './style.css'

document.querySelector('#app').innerHTML = `
  <header class="site-header">
    <a class="brand" href="#inicio" aria-label="Maria Morán, inicio">MARIA <span>MORÁN</span></a>
    <nav class="main-nav" aria-label="Navegación principal">
      <a href="#proyectos">Proyectos</a>
      <a href="#sobre-mi">Sobre mí</a>
      <a class="nav-contact" href="#contacto">Contactame <span aria-hidden="true">↗</span></a>
    </nav>
  </header>

  <main>
    <section class="hero section-wrap" id="inicio">
      <div class="hero-copy">
        <p class="eyebrow"><span class="status-dot"></span> Programación y tecnología</p>
        <h1>HI, I'M <span class="gradient-text">MARIA.<span class="wave" aria-hidden="true">👋</span></span></h1>
        <h2>Aprendiendo, <span class="gradient-text">creando</span> y desarrollando.</h2>
        <p class="hero-description">Me interesa la programación, el desarrollo web y las nuevas tecnologías. Disfruto aprender cosas nuevas, resolver problemas y llevar mis ideas a proyectos.</p>
        <div class="hero-actions">
          <a class="button button-primary" href="#proyectos">Ver proyectos <span aria-hidden="true">↘</span></a>
          <a class="text-link" href="#sobre-mi">Conoceme un poco <span aria-hidden="true">→</span></a>
        </div>
        <div class="hero-meta">
          <span>Programación</span><span>Desarrollo web</span><span>Buenos Aires, AR</span>
        </div>
      </div>

      <div class="hero-art">
        <div class="hero-scene">
          <div class="hero-scene-glow" aria-hidden="true"></div>
          <img
            class="hero-image"
            src="${import.meta.env.BASE_URL}images/portfolio-hero.svg"
            alt="Ilustración 3D de una computadora con elementos de programación en tonos violetas y azules"
          />
          <div class="hero-code-window" aria-hidden="true">
            <div class="hero-window-bar"><i></i><i></i><i></i><span>main.js</span></div>
            <div class="hero-code-lines">
              <span>const create = () =&gt; {</span>
              <span>  buildIdeas();</span>
              <span>}</span>
            </div>
          </div>
          <div class="hero-code-chip" aria-hidden="true">&lt; / &gt;</div>
          <svg class="hero-gear" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />
            <path d="m19.4 15 .1.1a1.7 1.7 0 0 1-2.4 2.4l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a1.7 1.7 0 0 1-3.4 0v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1a1.7 1.7 0 1 1-2.4-2.4l.1-.1a1.7 1.7 0 0 0-1.2-2.9H4a1.7 1.7 0 0 1 0-3.4h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a1.7 1.7 0 1 1 2.4-2.4l.1.1a1.7 1.7 0 0 0 2.9-1.2V4a1.7 1.7 0 0 1 3.4 0v.2a1.7 1.7 0 0 0 2.9 1.2l.1-.1a1.7 1.7 0 1 1 2.4 2.4l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a1.7 1.7 0 0 1 0 3.4h-.2a1.7 1.7 0 0 0-1.2.9Z" />
          </svg>
          <span class="hero-cube hero-cube-violet" aria-hidden="true"></span>
          <span class="hero-cube hero-cube-blue" aria-hidden="true"></span>
        </div>
      </div>
      <a class="scroll-cue" href="#proyectos"><span></span> Deslizá para explorar</a>
    </section>

    <section class="about section-wrap" id="sobre-mi">
      <div class="about-intro">
        <p class="eyebrow">Un poco sobre mí</p>
        <h2>Mi camino en la <span class="gradient-text">tecnología.</span></h2>
      </div>
      <div class="about-copy">
        <p>Soy estudiante de Ingeniería en Informática y me interesa la programación y el desarrollo de software. Me gusta entender cómo funcionan las cosas, analizar problemas y buscar soluciones.</p>
        <p>Actualmente estoy ampliando mis conocimientos y poniendo en práctica lo que aprendo a través de distintos proyectos. Mi objetivo es seguir creciendo, adquirir experiencia y desarrollarme profesionalmente en el área IT.</p>
      </div>
    </section>

    <section class="tools-section section-wrap" id="herramientas">
      <div class="section-heading">
        <div><p class="eyebrow">Tecnología que uso</p><h2>Herramientas y tecnologías</h2></div>
      </div>
      <div class="tool-groups">
        <div class="tool-group">
          <h3 class="tool-category">Lenguajes y tecnologías</h3>
          <div class="tool-grid">
            <div class="tool-item">
              <svg class="tool-icon icon-html" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#E44D26" d="M1.5 0h21l-1.91 21.6L12 24l-8.59-2.4L1.5 0Z"/>
                <path fill="#F16529" d="M12 22.2l6.94-1.93L20.57 1.8H12v20.4Z"/>
                <path fill="#EBEBEB" d="M12 10.1H8.5l-.24-2.65H12V4.86H5.4l.71 7.94H12zm0 6.72h-.01l-2.93-.79-.19-2.1H6.21l.37 4.12 5.41 1.5H12z"/>
                <path fill="#FFF" d="M12 10.1v2.7h3.23l-.31 3.23-2.92.79v2.81l5.42-1.5.73-8.03H12zm0-5.24v2.59h6.36l.22-2.59H12z"/>
              </svg>
              <span>HTML</span>
            </div>
            <div class="tool-item">
              <svg class="tool-icon icon-css" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#1572B6" d="M1.5 0h21l-1.91 21.6L12 24l-8.59-2.4L1.5 0Z"/>
                <path fill="#33A9DC" d="M12 22.2l6.94-1.93L20.57 1.8H12v20.4Z"/>
                <path fill="#EBEBEB" d="M5.4 4.86h13.2l-.24 2.59H8.28l.24 2.65h9.6l-.71 7.94L12 19.54l-5.41-1.5-.37-4.12h2.66l.19 2.1 2.93.79 2.92-.79.31-3.23H6.11z"/>
              </svg>
              <span>CSS</span>
            </div>
            <div class="tool-item">
              <svg class="tool-icon icon-javascript" viewBox="0 0 24 24" aria-hidden="true">
                <rect width="24" height="24" rx="3" fill="#F7DF1E"/>
                <text x="4" y="19" fill="#171717" font-family="Arial, sans-serif" font-size="13" font-weight="700">JS</text>
              </svg>
              <span>JavaScript</span>
            </div>
            <div class="tool-item">
              <svg class="tool-icon icon-python" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#3776AB" d="M12 2c-5 0-5 2-5 2v3h5v1H5S2 8 2 12s3 4 3 4h3v-3c0-2 2-3 4-3h4c2 0 3-1 3-3V5c0-2-2-3-7-3Z"/>
                <path fill="#FFD43B" d="M12 22c5 0 5-2 5-2v-3h-5v-1h7s3 0 3-4-3-4-3-4h-3v3c0 2-2 3-4 3H8c-2 0-3 1-3 3v2c0 2 2 3 7 3Z"/>
                <circle cx="10" cy="5" r="1" fill="#FFF"/>
                <circle cx="14" cy="19" r="1" fill="#FFF"/>
              </svg>
              <span>Python</span>
            </div>
            <div class="tool-item">
              <svg class="tool-icon icon-c" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#659AD2" d="m12 1 10 5.5v11L12 23 2 17.5v-11L12 1Z"/>
                <text x="7" y="17" fill="#FFF" font-family="Arial, sans-serif" font-size="13" font-weight="700">C</text>
              </svg>
              <span>C</span>
            </div>
            <div class="tool-item">
              <svg class="tool-icon icon-sqlite" viewBox="0 0 24 24" aria-hidden="true">
                <ellipse cx="12" cy="5" rx="8" ry="3" fill="none" stroke="#78A9FF" stroke-width="2"/>
                <path d="M4 5v13c0 1.66 3.58 3 8 3s8-1.34 8-3V5M4 11c0 1.66 3.58 3 8 3s8-1.34 8-3" fill="none" stroke="#78A9FF" stroke-width="2"/>
                <path d="M14 4c1.4-2.1 3.2-2.4 4.6-2.1-1 1-1.6 2.1-2.2 3.2" fill="none" stroke="#B49AFF" stroke-width="1.5" stroke-linecap="round"/>
              </svg>
              <span>SQLite</span>
            </div>
          </div>
        </div>
        <div class="tool-group">
          <h3 class="tool-category">Herramientas</h3>
          <div class="tool-grid tool-grid-compact">
            <div class="tool-item">
              <svg class="tool-icon icon-vscode" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#007ACC" d="m17.1.1-9.8 8.9-4.5-3.5L.5 7.9 5.3 12l-4.8 4.1 2.3 2.4 4.5-3.5 9.8 8.9 5.9-2.4v-19L17.1.1Zm0 5.4v13L10.3 12l6.8-6.5Z"/>
              </svg>
              <span>Visual Studio Code</span>
            </div>
            <div class="tool-item">
              <svg class="tool-icon icon-git" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 5v14M7 8c0 4 10 1 10 7" fill="none" stroke="#F05032" stroke-width="2" stroke-linecap="round"/>
                <circle cx="7" cy="5" r="2.5" fill="#F05032"/>
                <circle cx="7" cy="19" r="2.5" fill="#F05032"/>
                <circle cx="17" cy="15" r="2.5" fill="#F05032"/>
              </svg>
              <span>Git</span>
            </div>
            <div class="tool-item">
              <svg class="tool-icon icon-github" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#F8FAFC" d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.9 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11 11 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.3 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3Z"/>
              </svg>
              <span>GitHub</span>
            </div>
            <div class="tool-item">
              <svg class="tool-icon icon-canva" viewBox="0 0 24 24" aria-hidden="true">
                <defs><linearGradient id="canva-gradient" x1="0" x2="1" y1="1" y2="0"><stop stop-color="#00C4CC"/><stop offset="1" stop-color="#7D2AE8"/></linearGradient></defs>
                <circle cx="12" cy="12" r="10" fill="none" stroke="url(#canva-gradient)" stroke-width="2.5"/>
                <path d="M15.5 8.2a5 5 0 1 0 0 7.6" fill="none" stroke="url(#canva-gradient)" stroke-linecap="round" stroke-width="2.5"/>
              </svg>
              <span>Canva</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="projects section-wrap" id="proyectos">
      <div class="section-heading">
        <div><p class="eyebrow">Proyectos</p><h2>Mis proyectos</h2></div>
        <span class="section-count">01 — 03</span>
      </div>
      <div class="project-grid">
        <article class="project-card">
          <div class="project-visual visual-hair" data-index="01" aria-hidden="true"></div>
          <div class="project-info">
            <div class="project-details">
              <span class="project-type">Proyecto individual · Fundación Pescar</span>
              <h3>Fashion Hair</h3>
              <p class="project-description">Sistema de gestión de turnos para una peluquería, donde los clientes pueden consultar servicios, precios y disponibilidad.</p>
              <div class="project-technologies" aria-label="Tecnologías">
                <span>HTML</span><span>CSS</span><span>JavaScript</span>
              </div>
            </div>
            <span class="project-status">En proceso</span>
          </div>
        </article>
        <article class="project-card">
          <div class="project-visual visual-taekwondo" data-index="02" aria-hidden="true"></div>
          <div class="project-info">
            <div class="project-details">
              <span class="project-type">Proyecto personal</span>
              <h3>Escuela de Taekwondo</h3>
              <p class="project-description">Sitio web informativo para una escuela de taekwondo, con secciones de clases, horarios y contacto.</p>
              <div class="project-technologies" aria-label="Tecnologías">
                <span>HTML</span><span>CSS</span><span>JavaScript</span>
              </div>
            </div>
            <span class="project-status">En proceso</span>
          </div>
        </article>
        <article class="project-card">
          <div class="project-visual visual-inventory" data-index="03" aria-hidden="true"></div>
          <div class="project-info">
            <div class="project-details">
              <span class="project-type">Proyecto individual</span>
              <h3>Gestión de inventario</h3>
              <p class="project-description">Sistema de gestión de inventario que permite registrar, visualizar, actualizar, eliminar y buscar productos, además de generar reportes de stock.</p>
              <div class="project-technologies" aria-label="Tecnologías">
                <span>Python</span><span>SQLite</span>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>

  </main>

  <footer class="site-footer section-wrap" id="contacto">
    <a class="brand" href="#inicio" aria-label="Volver al inicio">MM<span>.</span></a>
    <div class="footer-contact">
      <h2>Contactame</h2>
      <div class="contact-links" aria-label="Enlaces de contacto">
        <a class="contact-link" href="mailto:mari0212moran@gmail.com" aria-label="Email">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2"/>
            <path d="m3 7 9 6 9-6"/>
          </svg>
        </a>
        <a class="contact-link" href="https://www.linkedin.com/in/TU_PERFIL" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/>
            <rect x="2" y="9" width="4" height="12"/>
            <circle cx="4" cy="4" r="2"/>
          </svg>
        </a>
        <a class="contact-link" href="https://github.com/mmoran-dev" aria-label="GitHub" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.9 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11 11 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.3 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3Z"/>
          </svg>
        </a>
      </div>
      <p class="footer-copyright">© 2026 Maria Morán. Todos los derechos reservados.</p>
    </div>
  </footer>
`

const starField = document.createElement('div')
starField.className = 'starfield'
starField.setAttribute('aria-hidden', 'true')

for (let index = 0; index < 100; index += 1) {
  const star = document.createElement('span')
  const size = 1 + Math.random() * 2

  star.classList.add('star')
  if (index % 17 === 0) star.classList.add('star-purple')
  if (index % 19 === 0) star.classList.add('star-blue')
  if (index % 7 === 0) star.classList.add('star-drifting')

  star.style.setProperty('--star-x', `${Math.random() * 100}%`)
  star.style.setProperty('--star-y', `${Math.random() * 100}%`)
  star.style.setProperty('--star-size', `${size}px`)
  star.style.setProperty('--star-opacity', `${0.45 + Math.random() * 0.55}`)
  star.style.setProperty('--star-opacity-low', `${0.15 + Math.random() * 0.25}`)
  star.style.setProperty('--twinkle-duration', `${3 + Math.random() * 5}s`)
  star.style.setProperty('--twinkle-delay', `${Math.random() * -8}s`)
  star.style.setProperty('--drift-duration', `${18 + Math.random() * 22}s`)
  star.style.setProperty('--drift-delay', `${Math.random() * -20}s`)
  star.style.setProperty('--drift-x', `${Math.random() * 12 - 6}px`)
  star.style.setProperty('--drift-y', `${Math.random() * 12 - 6}px`)

  starField.append(star)
}

document.querySelector('#app').prepend(starField)
