"""
test_portfolio.py - Suite de pruebas automatizadas del portafolio de Mileidys Agamez Ospino
"""

import http.server
import os
import re
import socketserver
import sys
import threading
import time
import unittest
import urllib.request

sys.stdout.reconfigure(encoding="utf-8")

PORTFOLIO_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))

EXPECTED_PROJECTS = {
    "agente-tutor": {
        "demo": "https://agente-tutor-persistente.onrender.com/",
        "github": "https://github.com/Mileidys10/agente-tutor-persistente",
        "image": "tutor.jpg",
    },
    "devcards-ai": {
        "demo": "https://mileidys10.github.io/devcards_ai/",
        "github": "https://github.com/Mileidys10/devcards_ai",
        "image": "devcards.jpg",
    },
    "minddump": {
        "demo": "https://minddump-app-agamez.web.app",
        "github": "https://github.com/Mileidys10/minddump",
        "image": "minddump.jpg",
    },
    "cinemastellar": {
        "demo": "https://mileidys10.github.io/CINEMASTELLAR/",
        "github": "https://github.com/Mileidys10/CINEMASTELLAR",
        "image": "cinemastellar.jpg",
    },
}

REMOVED_TERMS = [
    "videogame pose",
    "videogame_pose",
    "telegram erp",
    "telegram_erp",
    "tinderapp",
    "tinder-app",
    "aeterna",
    "tienda-de-perfumes",
    "perfume_store",
    "agente de enfermería",
    "agente de enfermeria",
    "agente clínico",
    "agente clinico",
    "agente_enfermeria",
    "agente-enfermeria",
    "yolov8",
    "mediapipe",
]

REMOVED_IMAGES = [
    "mileidys_profile.jpg",
    "agente_enfermeria_preview.jpg",
    "perfume_store_preview.jpg",
    "telegram_erp_preview.jpg",
    "tinder_app_preview.jpg",
    "videogame_pose_preview.jpg",
    "cinemastellar_preview.jpg",
    "devcards_ai_preview.jpg",
    "minddump_preview.jpg",
]


def _read(rel_path):
    with open(os.path.join(PORTFOLIO_DIR, rel_path), "r", encoding="utf-8") as f:
        return f.read()


class TestPortfolioIntegrity(unittest.TestCase):

    def test_01_html_structure_and_cleanup(self):
        content = _read("index.html")

        self.assertIn("<!DOCTYPE html>", content)
        self.assertIn('<html lang="es"', content)
        self.assertIn("<title>Mileidys Agamez Ospino", content)
        self.assertIn('name="viewport"', content)
        self.assertIn('name="description"', content)
        self.assertIn('property="og:image" content="assets/images/tutor.jpg"', content)
        self.assertNotIn("mileidys_profile.jpg", content)

        for sec in ['id="hero"', 'id="projects"', 'id="skills"', 'id="contact"']:
            self.assertIn(sec, content, f"Falta sección obligatoria: {sec}")

        self.assertIn('id="contact-consent"', content)
        self.assertIn("privacy.html", content)
        self.assertIn("Desarrolladora de software", content)

        removed_html = [
            "ambient-canvas",
            "ambient-glow",
            'id="terminal"',
            'id="milestones"',
            "case-study-modal",
            "project-filters",
            "hero-metrics",
            "hero-code-card",
            "float-badge",
            "100% Testing",
            "0 vulnerabilidades",
            "284+",
            "skill-bar-track",
            "liderazgo técnico",
            "📱",
            "⚙️",
            "🧠",
            "🚀",
            "🌟",
            "💻",
        ]
        for item in removed_html:
            self.assertNotIn(item, content, f"No debe aparecer en index.html: {item}")

    def test_02_css_design_system(self):
        css = _read(os.path.join("css", "style.css"))
        vars_css = _read(os.path.join("css", "variables.css"))
        combined = vars_css + "\n" + css

        self.assertIn(":root", combined)
        self.assertIn('[data-theme="light"]', combined)
        self.assertIn('[data-theme="dark"]', combined)
        self.assertIn("--font-display", combined)
        self.assertIn("--font-body", combined)
        self.assertIn("--accent", combined)
        self.assertIn("@media", combined)
        self.assertIn("prefers-reduced-motion", combined)
        self.assertIn("grid-template-columns: repeat(2, minmax(0, 1fr))", css)

        forbidden_css = [
            "backdrop-filter",
            "linear-gradient",
            "radial-gradient",
            "#ambient-canvas",
            ".ambient-glow",
            ".hero-code-card",
            ".float-badge",
            ".filter-btn",
            ".modal-overlay",
            ".timeline-wrapper",
            ".terminal-full-wrapper",
            "@keyframes pulse-dot",
        ]
        for item in forbidden_css:
            self.assertNotIn(item, combined, f"CSS sin uso o no permitido encontrado: {item}")

    def test_03_exactly_four_projects_with_demo_and_code(self):
        content = _read(os.path.join("js", "app.js"))

        # Contar entradas de proyectos por sus campos obligatorios
        ids = re.findall(r"id:\s*'([^']+)'", content)
        demos = re.findall(r"demo:\s*'([^']+)'", content)
        githubs = re.findall(r"github:\s*'([^']+)'", content)

        self.assertEqual(len(ids), 4, f"Deben existir exactamente 4 proyectos, encontrados: {ids}")
        self.assertEqual(set(ids), set(EXPECTED_PROJECTS.keys()))
        self.assertEqual(len(demos), 4, "Cada proyecto debe tener exactamente un enlace demo")
        self.assertEqual(len(githubs), 4, "Cada proyecto debe tener exactamente un enlace github")

        for proj_id, meta in EXPECTED_PROJECTS.items():
            self.assertIn(meta["demo"], demos, f"Falta demo de {proj_id}: {meta['demo']}")
            self.assertIn(meta["github"], githubs, f"Falta repo de {proj_id}: {meta['github']}")
            self.assertIn(f"assets/images/{meta['image']}", content, f"Falta imagen de {proj_id}")

        self.assertIn("1.295", content)
        self.assertIn("SM-2", content)
        self.assertIn("PostgreSQL", content)
        self.assertIn("MCP", content)
        self.assertIn("Dexie", content)

        for unused_js in ["initAmbientCanvas", "initAmbientGlow", "initTerminal", "openCaseStudy", "closeCaseStudy"]:
            self.assertNotIn(unused_js, content, f"JS sin uso encontrado: {unused_js}")

    def test_04_no_removed_projects_anywhere(self):
        for rel in ["index.html", os.path.join("js", "app.js"), "README.md"]:
            lowered = _read(rel).lower()
            for term in REMOVED_TERMS:
                self.assertNotIn(term, lowered, f"Término eliminado '{term}' encontrado en {rel}")

    def test_05_image_assets_exist_and_old_deleted(self):
        images_dir = os.path.join(PORTFOLIO_DIR, "assets", "images")
        self.assertTrue(os.path.exists(images_dir))

        for meta in EXPECTED_PROJECTS.values():
            img_path = os.path.join(images_dir, meta["image"])
            self.assertTrue(os.path.exists(img_path), f"Imagen faltante: {meta['image']}")
            size = os.path.getsize(img_path)
            self.assertGreater(size, 10000, f"Imagen {meta['image']} demasiado pequeña ({size} bytes)")
            self.assertLess(size, 256000, f"Imagen {meta['image']} supera 250 KB ({size} bytes)")

        for old_img in REMOVED_IMAGES:
            self.assertFalse(
                os.path.exists(os.path.join(images_dir, old_img)),
                f"Imagen antigua debe eliminarse: {old_img}",
            )

    def test_06_readme_lists_four_projects(self):
        readme = _read("README.md")
        for meta in EXPECTED_PROJECTS.values():
            self.assertIn(meta["demo"], readme)
            self.assertIn(meta["github"], readme)

    def test_07_http_server_and_asset_serving(self):
        test_port = 8899
        handler = lambda *args: http.server.SimpleHTTPRequestHandler(*args, directory=PORTFOLIO_DIR)

        server = None
        for p in range(8890, 8920):
            try:
                server = socketserver.TCPServer(("127.0.0.1", p), handler)
                test_port = p
                break
            except OSError:
                continue

        self.assertIsNotNone(server, "No se pudo enlazar el servidor de pruebas")

        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        time.sleep(0.2)

        try:
            base_url = f"http://127.0.0.1:{test_port}"
            endpoints = [
                "/index.html",
                "/privacy.html",
                "/css/variables.css",
                "/css/style.css",
                "/js/app.js",
                "/assets/images/tutor.jpg",
                "/assets/images/devcards.jpg",
                "/assets/images/minddump.jpg",
                "/assets/images/cinemastellar.jpg",
            ]
            for ep in endpoints:
                req = urllib.request.Request(base_url + ep, headers={"User-Agent": "PortfolioTester/1.0"})
                with urllib.request.urlopen(req, timeout=3) as resp:
                    self.assertEqual(resp.status, 200, f"Error cargando {ep}: {resp.status}")
                    self.assertGreater(len(resp.read()), 0, f"Contenido vacío en {ep}")
        finally:
            server.shutdown()
            server.server_close()

    def test_08_privacy_page_and_consent(self):
        privacy_html = _read("privacy.html")
        index_html = _read("index.html")

        for expected in [
            "Política de Privacidad",
            "Nombre",
            "Correo electrónico",
            "Mensaje",
            "FormSubmit",
            "https://formsubmit.co/privacy.pdf",
            "agamezmileidys@gmail.com",
            "index.html",
        ]:
            self.assertIn(expected, privacy_html, f"Falta en privacy.html: {expected}")

        idx = index_html.index('id="contact-consent"')
        self.assertIn("required", index_html[idx : idx + 120])
        self.assertIn("Acepto que mis datos se usen solo para responder este mensaje", index_html)


if __name__ == "__main__":
    unittest.main()
