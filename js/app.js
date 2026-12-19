/**
 * Portafolio de Mileidys Agamez Ospino
 * Renderizado de los 4 proyectos verificados, cambio de tema, menú móvil y contacto.
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initNavScroll();
  initProjects();
  initContactForm();
  initNavigation();
  initMobileMenu();
});

/* ==========================================================================
   1. Datos de proyectos (respaldados por README y código de cada repositorio)
   ========================================================================== */
const PROJECTS = [
  {
    id: 'agente-tutor',
    title: 'Agente Tutor Persistente',
    image: 'assets/images/tutor.jpg',
    alt: 'Captura del panel web de Agente Tutor Persistente desplegado en Render',
    summary: 'Agente de estudio en segundo plano que recuerda el progreso en PostgreSQL y programa repasos con repetición espaciada SM-2.',
    points: [
      'Ciclo autónomo en FastAPI (percibir, decidir y actuar) con bitácora auditable de decisiones.',
      'Banco integrado de 1.295 tarjetas DevCards en 42 categorías y evaluación con Gemini o motor local.',
      'Desplegado en Render con PostgreSQL y servidor MCP (Streamable HTTP en /mcp y stdio local).'
    ],
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Gemini', 'MCP', 'Render'],
    demo: 'https://agente-tutor-persistente.onrender.com/',
    github: 'https://github.com/Mileidys10/agente-tutor-persistente'
  },
  {
    id: 'devcards-ai',
    title: 'DevCards AI',
    image: 'assets/images/devcards.jpg',
    alt: 'Captura de la interfaz de estudio de DevCards AI en GitHub Pages',
    summary: 'Plataforma de tarjetas de estudio para ingeniería de software e inglés profesional con repetición espaciada Leitner y modo quiz.',
    points: [
      'Banco de 1.295 tarjetas: 284 de ciencias de la computación y arquitectura, y 1.011 de inglés profesional.',
      'Volteo de tarjetas, calificación por cajas Leitner, modo quiz y atajos de teclado.',
      'Backend en FastAPI con Pydantic y motor dual (Gemini, Ollama o generador local), más versión web en GitHub Pages.'
    ],
    tags: ['Python', 'FastAPI', 'JavaScript', 'Pydantic', 'Gemini', 'Docker', 'GitHub Pages'],
    demo: 'https://mileidys10.github.io/devcards_ai/',
    github: 'https://github.com/Mileidys10/devcards_ai'
  },
  {
    id: 'minddump',
    title: 'MindDump',
    image: 'assets/images/minddump.jpg',
    alt: 'Captura de la aplicación web MindDump desplegada en Firebase Hosting',
    summary: 'Aplicación web progresiva (PWA) para capturar pensamientos, notas, tareas y audio con persistencia local en IndexedDB.',
    points: [
      'Almacenamiento local-first con IndexedDB mediante Dexie.js, con modo demo y modo local.',
      'Arquitectura en Angular 20 de cuatro capas: componentes, servicios, repositorios y persistencia.',
      'Desplegada en Firebase Hosting con Service Worker instalable y respaldo opcional en Firestore.'
    ],
    tags: ['Angular', 'TypeScript', 'IndexedDB (Dexie)', 'PWA', 'Firebase Hosting'],
    demo: 'https://minddump-app-agamez.web.app',
    github: 'https://github.com/Mileidys10/minddump'
  },
  {
    id: 'cinemastellar',
    title: 'CinemaStellar',
    image: 'assets/images/cinemastellar.jpg',
    alt: 'Captura de la cartelera interactiva de CinemaStellar en GitHub Pages',
    summary: 'Aplicación de una sola página (SPA) en HTML, CSS y JavaScript para explorar cartelera, reservar butacas y emitir boletos digitales.',
    points: [
      'Filtros por género, buscador en vivo y reproducción de avances en ventana modal.',
      'Mapa interactivo de sala (filas A–H, columnas 1–12) y módulo de confitería con cálculo de subtotales.',
      'Boleto digital con código QR en Canvas, descarga en PNG e historial guardado en localStorage.'
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Canvas API', 'Docker', 'Nginx'],
    demo: 'https://mileidys10.github.io/CINEMASTELLAR/',
    github: 'https://github.com/Mileidys10/CINEMASTELLAR'
  }
];

/* ==========================================================================
   2. Renderizado de proyectos
   ========================================================================== */
function initProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  grid.innerHTML = '';

  PROJECTS.forEach((p) => {
    const card = document.createElement('article');
    card.className = 'project-card';
    card.innerHTML = `
      <div class="project-thumbnail">
        <img src="${p.image}" alt="${p.alt}" width="1440" height="900" loading="lazy" />
      </div>
      <div class="project-body">
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.summary}</p>
        <ul class="project-points">
          ${p.points.map((pt) => `<li>${pt}</li>`).join('')}
        </ul>
        <div class="project-tags">
          ${p.tags.map((t) => `<span class="tag-badge">${t}</span>`).join('')}
        </div>
        <div class="project-footer">
          <a href="${p.demo}" target="_blank" rel="noopener noreferrer" class="btn-primary btn-sm">
            <span>Ver demo</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          </a>
          <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="btn-secondary btn-sm">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
            <span>Código</span>
          </a>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

/* ==========================================================================
   3. Cambio de tema (claro / oscuro)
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
    showToast(`Modo ${target === 'dark' ? 'oscuro' : 'claro'} activado`);
  });
}

/* ==========================================================================
   4. Borde en barra de navegación al desplazarse
   ========================================================================== */
function initNavScroll() {
  const nav = document.getElementById('site-nav');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 24);
  });
}

/* ==========================================================================
   5. Formulario de contacto
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const submitBtn = document.getElementById('contact-submit-btn') || form.querySelector('button[type="submit"]');
  const originalBtnHTML = submitBtn ? submitBtn.innerHTML : '<span>Enviar mensaje</span>';

  form.addEventListener('submit', async (e) => {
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

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Enviando mensaje...</span>';
    }

    try {
      const response = await fetch('https://formsubmit.co/ajax/agamezmileidys@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name,
          email,
          message: msg,
          _subject: `Nuevo mensaje de ${name} desde tu Portafolio Web`,
          _template: 'table',
          _captcha: 'false'
        })
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && (data.success === 'true' || data.success === true || response.status === 200)) {
        showToast(`Gracias, ${name}. Tu mensaje fue enviado.`, 'success');
        form.reset();
      } else if (data.message && data.message.includes('Activation')) {
        showToast('Mensaje enviado. Activa el enlace de verificación en agamezmileidys@gmail.com.', 'info');
        form.reset();
      } else {
        throw new Error(data.message || 'Error al enviar');
      }
    } catch (err) {
      console.warn('No se pudo usar FormSubmit, abriendo correo:', err);
      const subject = encodeURIComponent(`Contacto de ${name} - Portafolio Web`);
      const body = encodeURIComponent(`Hola Mileidys,\n\nMi nombre es ${name} (${email}).\n\nMensaje:\n${msg}`);
      window.open(`mailto:agamezmileidys@gmail.com?subject=${subject}&body=${body}`, '_blank');
      showToast('Abriendo tu aplicación de correo para enviar el mensaje.', 'info');
      form.reset();
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;
      }
    }
  });
}

window.copyToClipboard = function (text, label = 'Texto') {
  navigator.clipboard.writeText(text).then(() => {
    showToast(`${label} copiado al portapapeles.`, 'success');
  }).catch(() => {
    showToast('No se pudo copiar al portapapeles.', 'error');
  });
};

/* ==========================================================================
   6. Notificaciones breves
   ========================================================================== */
function showToast(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    container.setAttribute('role', 'status');
    container.setAttribute('aria-live', 'polite');
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = type === 'error' ? 'toast toast-error' : 'toast';
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 200);
  }, 3200);
}

/* ==========================================================================
   7. Estado activo en la navegación
   ========================================================================== */
function initNavigation() {
  const links = document.querySelectorAll('.nav-link');
  links.forEach((link) => {
    link.addEventListener('click', () => {
      links.forEach((l) => l.classList.remove('active'));
      link.classList.add('active');
    });
  });
}

/* ==========================================================================
   8. Menú móvil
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
    setMenuOpen(!navLinks.classList.contains('is-open'));
  });

  navLinks.querySelectorAll('.nav-link').forEach((link) => {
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
