# Portafolio — Mileidys Agamez Ospino

Portafolio web personal de **Mileidys Agamez Ospino**, desarrolladora de software Full Stack e IA aplicada. Reúne cuatro proyectos desplegados en vivo con su código fuente en GitHub.

## Proyectos incluidos

| Proyecto | Descripción | Tecnologías | Demo en vivo | Código |
| :--- | :--- | :--- | :--- | :--- |
| **Agente Tutor Persistente** | Agente autónomo de estudio con memoria en PostgreSQL, repetición espaciada SM-2, banco de 1.295 tarjetas DevCards y servidor MCP. | Python, FastAPI, PostgreSQL, SQLAlchemy, Gemini, MCP, Render | [Abrir demo](https://agente-tutor-persistente.onrender.com/) | [GitHub](https://github.com/Mileidys10/agente-tutor-persistente) |
| **DevCards AI** | Plataforma de repaso con 1.295 tarjetas técnicas y de inglés profesional, repetición espaciada Leitner, modo quiz e IA dual (Gemini, Ollama y generador local). | Python, FastAPI, JavaScript, Pydantic, Gemini, Docker, GitHub Pages | [Abrir demo](https://mileidys10.github.io/devcards_ai/) | [GitHub](https://github.com/Mileidys10/devcards_ai) |
| **MindDump** | PWA de notas, tareas y audio con persistencia local en IndexedDB (Dexie.js), modo demo y modo local, y respaldo opcional en Firestore. | Angular 20, TypeScript, IndexedDB (Dexie), PWA, Firebase Hosting | [Abrir demo](https://minddump-app-agamez.web.app) | [GitHub](https://github.com/Mileidys10/minddump) |
| **CinemaStellar** | SPA de cartelera con filtros, buscador en vivo, selector interactivo de butacas, confitería y boleto digital con código QR en Canvas. | HTML5, CSS3, JavaScript, Canvas API, Docker, Nginx | [Abrir demo](https://mileidys10.github.io/CINEMASTELLAR/) | [GitHub](https://github.com/Mileidys10/CINEMASTELLAR) |

## Ejecución local

Con el servidor estático incluido:

```bash
python serve.py
```

Disponible en `http://localhost:3000`.

## Despliegue con Docker

```bash
docker compose up -d --build
```

Disponible en `http://localhost:8080`.

## Pruebas automatizadas

```bash
python -m unittest discover -s tests
```

## Estructura del repositorio

```text
portafolio/
├── assets/
│   └── images/         # Capturas reales de las cuatro demos (JPG < 250 KB)
├── css/
│   ├── variables.css   # Tokens de color y tipografía (claro y oscuro)
│   └── style.css       # Estilos responsivos del sitio
├── js/
│   └── app.js          # Datos de proyectos, tema, menú móvil y contacto
├── tests/
│   └── test_portfolio.py
├── index.html          # Página principal
├── privacy.html        # Política de privacidad del formulario
├── Dockerfile
├── docker-compose.yml
├── nginx.conf
├── serve.py
└── README.md
```

## Contacto

- **Autora**: Mileidys Agamez Ospino
- **Correo**: agamezmileidys@gmail.com
- **GitHub**: [@Mileidys10](https://github.com/Mileidys10)
- **Ubicación**: Remoto · Colombia (GMT-5)
