/**
 * PORTAFOLIO v2.0 — MILEIDYS AGAMEZ OSPINO
 * Logica: Filtros, Modal, Terminal CLI, Canvas Ambiental, Nav scroll
 * Paleta: Sage Green + Warm Amber (sin cyan/purple IA genericos)
 */

document.addEventListener('DOMContentLoaded', () => {
  initAmbientCanvas();
  initAmbientGlow();
  initThemeToggle();
  initNavScroll();
  initProjects();
  initTerminal();
  initContactForm();
  initNavigation();
  initMobileMenu();
});

/* ==========================================================================
   1. Data Model de Proyectos
   ========================================================================== */
const PROJECTS = [
  {
    id: 'tinder-app',
    title: 'TinderApp Mobile',
    category: 'mobile',
    badge: 'Mobile & Cloud',
    image: 'assets/images/tinder_app_preview.jpg',
    summary: 'Aplicación móvil de citas cross-platform con física táctil de tarjetas, Supabase en tiempo real, chat interactivo y soporte Android nativo.',
    tags: ['Ionic', 'Angular', 'TypeScript', 'Capacitor', 'Supabase', 'Android'],
    github: 'https://github.com/Mileidys10/TinderApp',
    architecture: 'Arquitectura modular en Angular con servicios desacoplados para Auth, Query y Realtime. Persistencia en Supabase BaaS con políticas RLS (Row Level Security).',
    challenges: [
      'Animación de deslizamiento de cartas a 60 FPS con rotación angular proporcional.',
      'Sincronización en vivo de salas de chat y detección inmediata de matches mutuos.',
      'Carga y optimización de fotografías de perfil en cliente antes del guardado en Supabase Storage.'
    ],
    features: [
      'Deck táctil swipeable (Like, Pass, SuperLike)',
      'Modal de Match festivo con apertura inmediata a chat',
      'Salas de mensajería con actualización en tiempo real',
      'Soporte bilingüe y exportación nativa a Android APK'
    ]
  },
  {
    id: 'perfume-store',
    title: 'Aeterna Perfumes Luxury E-Commerce',
    category: 'fullstack',
    badge: 'Enterprise Fullstack',
    image: 'assets/images/perfume_store_preview.jpg',
    summary: 'Plataforma e-commerce de fragancias exclusivas con Spring Boot 3, Spring Security 6 (JWT), PostgreSQL, Docker y frontend reactivo en Angular.',
    tags: ['Java 17', 'Spring Boot', 'Spring Security', 'JWT', 'PostgreSQL', 'Docker', 'Angular'],
    github: 'https://github.com/Mileidys10/Tienda-de-Perfumes',
    architecture: 'Arquitectura en capas (Controller, Service, Repository, DTO) con validación Jakarta, envío transaccional de correos con Thymeleaf y contenedorización completa con Docker Compose.',
    challenges: [
      'Diseño de seguridad stateless con JWT y filtrado de autorización por perfiles (RBAC).',
      'Pipeline de moderación automática de reseñas y almacenamiento de imágenes.',
      'Gestión de estados del pedido (Pending, Paid, Shipped, Delivered) y transacciones ACID.'
    ],
    features: [
      'Catálogo de lujo con filtros por notas olfativas y marcas',
      'Carrito de compras reactivo con checkout simulado',
      'Correos HTML transaccionales automatizados con Thymeleaf',
      'Despliegue unificado con Docker Compose'
    ]
  },
  {
    id: 'devcards-ai',
    title: 'DevCards AI — EdTech Platform',
    category: 'ai',
    badge: 'AI & Fullstack',
    image: 'assets/images/devcards_ai_preview.jpg',
    summary: 'Plataforma de estudio con 1.295 tarjetas técnicas en 10 materias de ingeniería, quizzes interactivos, analogías y motor dual de IA (Gemini + Offline).',
    tags: ['FastAPI', 'Python', 'Google Gemini', 'Docker', 'Pydantic'],
    github: 'https://github.com/Mileidys10/devcards_ai',
    demo: 'https://mileidys10.github.io/devcards_ai/',
    architecture: 'Backend en FastAPI con validación estricta de esquemas JSON con Pydantic. Motor de inferencia dual con Google Gemini API y generador sintético determinista offline.',
    challenges: [
      'Filtrado instantáneo en memoria para 1.295 tarjetas sin recarga de página.',
      'Diseño de prompts estructurados para quizzes de 4 opciones válidos con Gemini.',
      'Arquitectura de fallback automático ante fallas o falta de API keys.'
    ],
    features: [
      '1.295 flashcards en 10 disciplinas (Java, Python, Docker, SQL, IA, etc.)',
      'Efectos 3D de volteo de tarjeta y quizzes con feedback visual',
      'Generación en caliente de tarjetas técnicas mediante Google Gemini',
      'Pruebas automatizadas para validación de esquemas y generación de tarjetas'
    ]
  },
  {
    id: 'videogame-pose',
    title: 'VideoGame Pose Combat',
    category: 'ai',
    badge: 'Computer Vision & Gaming',
    image: 'assets/images/videogame_pose_preview.jpg',
    summary: 'Videojuego de combate multijugador por visión computacional en tiempo real donde los jugadores disparan rayos usando poses corporales frente a la cámara.',
    tags: ['Python', 'YOLOv8-Pose', 'MediaPipe', 'Docker', 'OpenCV'],
    github: 'https://github.com/Mileidys10/videogame_pose',
    architecture: 'Patrón Strategy desacoplado con soporte intercambiable entre YOLOv8-Pose y MediaPipe Tasks API. Motor de física de proyectiles continuos y sintetizador de audio procedimental offline.',
    challenges: [
      'Estimación y seguimiento de poses corporales múltiples a 60 FPS en resolución 1080p.',
      'Filtro de estabilización biomecánica con debounce temporal para evitar falsos positivos.',
      'Detección precisa de gestos: Kamehameha, escudo defensivo y recarga de Ki.'
    ],
    features: [
      'Modo combate multijugador local de 2 a 4 jugadores',
      'Mecánica de choque de rayos energéticos (Beam Struggle)',
      'Audio procedimental sintetizado sin archivos externos',
      'HUD reactivo con esqueletos cibernéticos superpuestos'
    ]
  },
  {
    id: 'telegram-erp',
    title: 'Telegram ERP Agent',
    category: 'backend',
    badge: 'AI & Enterprise Automation',
    image: 'assets/images/telegram_erp_preview.jpg',
    summary: 'Agente conversacional empresarial para Telegram conectado a BD relacionales para consultar stock, registrar movimientos Kardex y emitir reportes PDF.',
    tags: ['Python', 'SQLAlchemy', 'Telegram API', 'Docker', 'ReportLab'],
    github: 'https://github.com/Mileidys10/telegram_erp_agent',
    architecture: 'Bot asíncrono con control de acceso por roles (RBAC), transacciones ACID en SQLAlchemy, reportes ejecutivos PDF con ReportLab y consultas en lenguaje natural con Gemini Function Calling.',
    challenges: [
      'Aislamiento de permisos estrictos por usuario de Telegram (Almacén, Ventas, Gerencia).',
      'Auditoría y trazabilidad completa de cada movimiento de stock en Kardex.',
      'Generación de PDFs con tablas y gráficos vectoriales generados dinámicamente.'
    ],
    features: [
      'Consultas de inventario y stock en tiempo real por chat',
      'Registro de compras, traslados y mermas con teclado interactivo',
      'Notificaciones push para alertas de reorden',
      'Reportes ejecutivos en PDF generados al instante'
    ]
  },
  {
    id: 'cinemastellar',
    title: 'CinemaStellar Movie Platform',
    category: 'fullstack',
    badge: 'Web & Media',
    image: 'assets/images/cinemastellar_preview.jpg',
    summary: 'Portal multimedia para cartelera cinematográfica, selección visual de butacas en tiempo real y emisión de boletos digitales con código QR.',
    tags: ['HTML5', 'CSS3', 'JavaScript ES6+', 'Docker', 'Nginx'],
    github: 'https://github.com/Mileidys10/CINEMASTELLAR',
    architecture: 'Single Page Application (SPA) ligera con diseño cinematográfico inmersivo, mapa de butacas reactivo en SVG y persistencia en cliente.',
    challenges: [
      'Selector de asientos con estados interactivos (Libre, Ocupado, Seleccionado).',
      'Generación de boleto digital imprimible con canvas HTML5 y código QR.',
      'Optimización de medios y streaming de trailers en ventanas modales.'
    ],
    features: [
      'Catálogo de películas organizado por géneros y estrenos',
      'Mapa interactivo de sala de cine para reserva de butacas',
      'Carrito de combos y confitería integrado',
      'Boleto digital descargable con confirmación de compra'
    ]
  },
  {
    id: 'minddump',
    title: 'MindDump Cognitive Capturer',
    category: 'mobile',
    badge: 'PWA & Offline-First',
    image: 'assets/images/minddump_preview.jpg',
    summary: 'Capturador de pensamientos y notas de voz local-first con PWA, IndexedDB (Dexie.js), sincronización a la nube y estética Quiet Luxury.',
    tags: ['Angular', 'Ionic', 'IndexedDB', 'PWA', 'TypeScript', 'Firebase Hosting'],
    github: 'https://github.com/Mileidys10/minddump',
    architecture: 'Arquitectura Local-First con almacenamiento reactivo en IndexedDB mediante Dexie.js, Service Workers para funcionamiento sin conexión y despliegue continuo en Firebase Hosting.',
    challenges: [
      'Garantizar persistencia local sin conexión y sincronización no destructiva con resolución de conflictos.',
      'Soporte de grabación de audio y formas de onda fluidas en dispositivos móviles y navegadores de escritorio.',
      'Evolución estética hacia diseño Quiet Luxury sin saturación de emojis, con tipografía de precisión e iconos vectoriales SVG.'
    ],
    features: [
      'Captura rápida de notas de texto y grabaciones de audio',
      'Persistencia robusta en IndexedDB con baja latencia',
      'Despliegue activo en Firebase Hosting con soporte PWA instalable',
      'Estética minimalista en modo oscuro con paleta titanio y ámbar'
    ]
  },
  {
    id: 'agente-enfermeria',
    title: 'Agente Clínico de Enfermería',
    category: 'ai',
    badge: 'Medical AI & Triage',
    image: 'assets/images/agente_enfermeria_preview.jpg',
    summary: 'Sistema asistencial de valoración clínica y triage asistido por IA multimodal, digitalización de prescripciones manuscritas, extracción estructurada de signos vitales (JSON-LD) y reportes médicos en PDF.',
    tags: ['Python', 'Streamlit', 'Google Gemini', 'Docker', 'ReportLab'],
    github: 'https://github.com/Mileidys10/agente_enfermeria',
    architecture: 'Pipeline multimodal con extracción estructurada de signos vitales mediante visión computacional y modelos Gemini. Normalización semántica a estándares clínicos interoperables JSON-LD y generación transaccional de reportes clínicos en PDF con ReportLab.',
    challenges: [
      'Digitalización y OCR contextual de recetas y notas clínicas manuscritas de médicos.',
      'Extracción determinista de constantes vitales (frecuencia, presión, saturación O2) en esquemas JSON-LD.',
      'Generación automatizada de reportes médicos en PDF para la historia clínica hospitalaria.'
    ],
    features: [
      'Dashboard clínico interactivo en Streamlit con telemetría de signos vitales',
      'Digitalización y transcripción de notas clínicas manuscritas con IA multimodal',
      'Normalización médica a especificación JSON-LD y persistencia en SQLite',
      'Generador instantáneo de reportes de triage y valoración en PDF'
    ]
  }
];

/* ==========================================================================
   2. Renderizado y Filtro de Proyectos
   ========================================================================== */
function initProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;
  const filterBtns = document.querySelectorAll('.filter-btn');

  function render(filter = 'all') {
    grid.innerHTML = '';
    const filtered = filter === 'all'
      ? PROJECTS
      : PROJECTS.filter(p => p.category === filter);

    filtered.forEach(p => {
      const card = document.createElement('article');
      card.className = 'project-card';
      card.setAttribute('data-category', p.category);
      card.innerHTML = `
        <div class="project-thumbnail">
          <img src="${p.image}" alt="${p.title}" loading="lazy" />
          <span class="project-badge-corner">${p.badge}</span>
        </div>
        <div class="project-body">
          <h3 class="project-title">${p.title}</h3>
          <p class="project-desc">${p.summary}</p>
          <div class="project-tags">
            ${p.tags.map(t => `<span class="tag-badge">${t}</span>`).join('')}
          </div>
          <div class="project-footer">
            <button type="button" class="btn-case-study" onclick="openCaseStudy('${p.id}')">
              Ver Caso de Estudio
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
            <div class="project-links">
              ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener noreferrer" class="btn-demo"><span>Ver demo</span><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg></a>` : ''}
              <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="icon-btn" title="GitHub" aria-label="Ver ${p.title} en GitHub">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
              </a>
            </div>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      render(btn.dataset.filter);
    });
  });

  render();
}

/* ==========================================================================
   3. Modal de Caso de Estudio
   ========================================================================== */
window.openCaseStudy = function(projectId) {
  const project = PROJECTS.find(p => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById('case-study-modal');
  document.getElementById('modal-img').src = project.image;
  document.getElementById('modal-img').alt = project.title;
  document.getElementById('modal-tags').innerHTML = project.tags.map(t => `<span class="tag-badge">${t}</span>`).join('');
  document.getElementById('modal-title').textContent = project.title;
  document.getElementById('modal-desc').textContent = project.summary;
  document.getElementById('modal-arch').textContent = project.architecture;

  document.getElementById('modal-challenges').innerHTML = project.challenges.map(c => `
    <li class="modal-feature-item">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6L9 17l-5-5"/></svg>
      <span>${c}</span>
    </li>
  `).join('');

  document.getElementById('modal-features').innerHTML = project.features.map(f => `
    <li class="modal-feature-item">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="M12 8v8M8 12h8"/></svg>
      <span>${f}</span>
    </li>
  `).join('');

  const demoBtn = document.getElementById('modal-demo');
  if (demoBtn) {
    if (project.demo) {
      demoBtn.href = project.demo;
      demoBtn.hidden = false;
    } else {
      demoBtn.href = '#';
      demoBtn.hidden = true;
    }
  }

  document.getElementById('modal-github').href = project.github;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
};

window.closeCaseStudy = function() {
  document.getElementById('case-study-modal')?.classList.remove('open');
  document.body.style.overflow = '';
};

window.addEventListener('keydown', e => { if (e.key === 'Escape') closeCaseStudy(); });
document.getElementById('case-study-modal')?.addEventListener('click', e => {
  if (e.target.id === 'case-study-modal') closeCaseStudy();
});

/* ==========================================================================
   4. Terminal CLI
   ========================================================================== */
function initTerminal() {
  const input = document.getElementById('cli-input');
  const history = document.getElementById('cli-history');
  if (!input || !history) return;

  const COMMANDS = {
    help: () => `
<span class="term-highlight">Comandos disponibles:</span>
  <span class="term-highlight">bio</span>          Resumen profesional y filosofía técnica
  <span class="term-highlight">skills</span>       Inventario de tecnologías y stacks
  <span class="term-highlight">projects</span>     Lista de proyectos insignia
  <span class="term-highlight">contact</span>      Datos de contacto directo
  <span class="term-highlight">github</span>       Enlace oficial de GitHub
  <span class="term-highlight">clear</span>        Limpiar la pantalla
  <span class="term-highlight">secret</span>       Filosofía técnica y easter egg
`,
    bio: () => `
<span class="term-highlight">Mileidys Agamez Ospino</span> — Ingeniera de Software & Arquitecta Fullstack.
Especializada en desarrollo móvil híbrido (Ionic/Angular),
backends corporativos en Java/Spring Boot y Python/FastAPI, e integración de
modelos de IA (Gemini) y Visión Computacional (YOLOv8/MediaPipe).
`,
    skills: () => `
<span class="term-prompt">[Mobile & Frontend]:</span>  Angular, Ionic, TypeScript, Capacitor, SCSS, HTML5.
<span class="term-prompt">[Backend & Cloud]:</span>    Java 17/21, Spring Boot 3, Python, FastAPI, Docker, PostgreSQL.
<span class="term-prompt">[AI & Vision]:</span>        Google Gemini API, Ultralytics YOLOv8, MediaPipe, OpenCV.
<span class="term-prompt">[QA & DevOps]:</span>        JUnit 5, Pytest, Git, Arquitectura Hexagonal, OWASP.
`,
    projects: () => `
Proyectos Insignia:
  1. <span class="term-highlight">TinderApp</span>: App móvil swipeable en Ionic/Angular con Supabase.
  2. <span class="term-highlight">Aeterna Perfumes</span>: E-commerce Spring Boot + Angular + Docker.
  3. <span class="term-highlight">DevCards AI</span>: Plataforma EdTech con 1.295 tarjetas en 10 materias.
  4. <span class="term-highlight">VideoGame Pose Combat</span>: Lucha en tiempo real con YOLOv8/MediaPipe.
  5. <span class="term-highlight">Telegram ERP Agent</span>: Bot empresarial con IA y reportes PDF.
  6. <span class="term-highlight">CinemaStellar</span>: Portal de cine con selector de butacas SVG.
  7. <span class="term-highlight">MindDump</span>: Capturador cognitivo PWA local-first con IndexedDB y audio.
  8. <span class="term-highlight">Agente Clínico de Enfermería</span>: Triage asistido con IA multimodal, JSON-LD y PDF.
`,
    contact: () => `
Conectemos:
  - Email:  <a href="mailto:agamezmileidys@gmail.com" class="term-highlight">agamezmileidys@gmail.com</a>
  - GitHub: <a href="https://github.com/Mileidys10" target="_blank" class="term-highlight">github.com/Mileidys10</a>
`,
    github: () => `Abriendo GitHub: <a href="https://github.com/Mileidys10" target="_blank" class="term-highlight">https://github.com/Mileidys10</a>`,
    secret: () => `
<span class="term-highlight">[FILOSOFÍA DE INGENIERÍA]:</span>
"El software de excelencia combina rigor arquitectónico, aceleración inteligente con IA y cuidado por la calidad."
Pruebas automatizadas &bull; Código limpio y tipado &bull; Enfoque en calidad.
`, 
    clear: () => { history.innerHTML = ''; return null; }
  };

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const val = input.value.trim().toLowerCase();
      input.value = '';
      if (!val) return;

      const line = document.createElement('div');
      line.className = 'term-line';
      line.innerHTML = `<span class="term-prompt">mileidys@eng:~$</span> <span class="term-cmd">${val}</span>`;
      history.appendChild(line);

      const handler = COMMANDS[val];
      if (handler) {
        const out = handler();
        if (out !== null) {
          const resp = document.createElement('div');
          resp.className = 'term-output';
          resp.innerHTML = out;
          history.appendChild(resp);
        }
      } else {
        const err = document.createElement('div');
        err.className = 'term-output';
        err.innerHTML = `<span style="color:#d4956a">Comando no reconocido: '${val}'. Escribe <span class="term-highlight">help</span> para ver la lista.</span>`;
        history.appendChild(err);
      }

      const screen = document.querySelector('.terminal-full-screen');
      screen.scrollTop = screen.scrollHeight;
    }
  });
}

/* ==========================================================================
   5. Canvas Ambiental — Sage Green particles
   ========================================================================== */
function initAmbientCanvas() {
  const canvas = document.getElementById('ambient-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  const count = 40;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.35;
      this.vy = (Math.random() - 0.5) * 0.35;
      this.radius = Math.random() * 1.4 + 0.8;
      // sage green or amber tint
      this.isSage = Math.random() > 0.25;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0) this.x = width;
      if (this.x > width) this.x = 0;
      if (this.y < 0) this.y = height;
      if (this.y > height) this.y = 0;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.isSage ? 'rgba(107,158,122,0.4)' : 'rgba(212,149,106,0.3)';
      ctx.fill();
    }
  }

  for (let i = 0; i < count; i++) particles.push(new Particle());

  function animate() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 110) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(107,158,122,${0.12 * (1 - dist/110)})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animate);
  }
  animate();
}

/* ==========================================================================
   6. Mouse Ambient Glow (sage)
   ========================================================================== */
function initAmbientGlow() {
  const glow = document.querySelector('.ambient-glow');
  if (!glow) return;
  window.addEventListener('mousemove', e => {
    glow.style.transform = `translate(${e.clientX}px,${e.clientY}px) translate(-50%,-50%)`;
  });
}

/* ==========================================================================
   7. Theme Toggle
   ========================================================================== */
function initThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  const saved = localStorage.getItem('mileidys_portfolio_theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const target = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', target);
    localStorage.setItem('mileidys_portfolio_theme', target);
    showToast(`Modo ${target === 'dark' ? 'Oscuro' : 'Claro'} activado`);
  });
}

/* ==========================================================================
   8. Nav Scroll Effect
   ========================================================================== */
function initNavScroll() {
  const nav = document.getElementById('site-nav');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  });
}

/* ==========================================================================
   9. Formulario de Contacto
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const submitBtn = document.getElementById('contact-submit-btn') || form.querySelector('button[type="submit"]');
  const originalBtnHTML = submitBtn ? submitBtn.innerHTML : '<span>Enviar Mensaje</span>';

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const msg = document.getElementById('contact-msg').value.trim();

    if (!name || !email || !msg) {
      showToast('Por favor completa todos los campos.', 'error');
      return;
    }

    const consent = document.getElementById('contact-consent');
    if (consent && !consent.checked) {
      showToast('Debes aceptar el uso de tus datos para responder este mensaje.', 'error');
      consent.focus();
      return;
    }

    // Indicador visual de envío
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="animation: spin 1s linear infinite;"><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/></svg>
        <span>Enviando mensaje...</span>
      `;
    }

    try {
      // Envío real y asíncrono a FormSubmit.co
      const response = await fetch('https://formsubmit.co/ajax/agamezmileidys@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: name,
          email: email,
          message: msg,
          _subject: `Nuevo mensaje de ${name} desde tu Portafolio Web`,
          _template: 'table',
          _captcha: 'false'
        })
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && (data.success === 'true' || data.success === true || response.status === 200)) {
        showToast(`¡Gracias ${name}! Tu mensaje fue enviado con éxito a mi correo.`, 'success');
        form.reset();
      } else if (data.message && data.message.includes('Activation')) {
        showToast(`¡Mensaje enviado! (Activa el enlace de verificación en agamezmileidys@gmail.com)`, 'info');
        form.reset();
      } else {
        throw new Error(data.message || 'Error en endpoint');
      }
    } catch (err) {
      console.warn('FormSubmit endpoint aviso, ejecutando enlace directo:', err);
      // Fallback seguro: Redirigir a mailto
      const subject = encodeURIComponent(`Contacto de ${name} - Portafolio Web`);
      const body = encodeURIComponent(`Hola Mileidys,\n\nMi nombre es ${name} (${email}).\n\nMensaje:\n${msg}\n\n--\nEnviado desde tu portafolio web.`);
      window.open(`mailto:agamezmileidys@gmail.com?subject=${subject}&body=${body}`, '_blank');
      showToast('Abriendo tu gestor de correo para enviar directamente...', 'info');
      form.reset();
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;
      }
    }
  });
}

window.copyToClipboard = function(text, label = 'Texto') {
  navigator.clipboard.writeText(text).then(() => {
    showToast(`${label} copiado al portapapeles!`, 'success');
  }).catch(() => {
    showToast('Error al copiar', 'error');
  });
};

/* ==========================================================================
   10. Toast Notifications
   ========================================================================== */
function showToast(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = 'toast';
  const color = type === 'success' ? '#6b9e7a' : type === 'error' ? '#d4956a' : '#8bbf9a';
  toast.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
    <span>${message}</span>
  `;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.transition = 'all 0.3s ease-out';
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

/* ==========================================================================
   11. Navigation Active State
   ========================================================================== */
function initNavigation() {
  const links = document.querySelectorAll('.nav-link');
  links.forEach(link => {
    link.addEventListener('click', () => {
      links.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });
}

/* ==========================================================================
   12. Mobile Menu (clase .is-open + cierre automático)
   ========================================================================== */
function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  const siteNav = document.getElementById('site-nav');
  if (!btn || !navLinks) return;

  function setMenuOpen(open) {
    navLinks.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  }

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = navLinks.classList.contains('is-open');
    setMenuOpen(!isOpen);
  });

  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('is-open')) {
      setMenuOpen(false);
    }
  });

  document.addEventListener('click', (e) => {
    if (navLinks.classList.contains('is-open') && siteNav && !siteNav.contains(e.target)) {
      setMenuOpen(false);
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 820 && navLinks.classList.contains('is-open')) {
      setMenuOpen(false);
    }
  });
}
