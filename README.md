# cv-nore

> **Perfil Profesional Sanitario y Currículum Vitae Interactivo**  
> **Dra. Norelkis Maribel Jaimes Farfán**  
> Médica Especialista en Medicina Crítica (UCI) y Medicina de Urgencias Hospitalarias  
> Título homologado en España (noviembre de 2025) · Convalidado en Argentina (2022)

[![Estado](https://img.shields.io/badge/Estado-Activo%20y%20Disponible-006699?style=flat-square)](https://cyberenterados.github.io/cv-nore/)
[![Homologación España](https://img.shields.io/badge/Homologación%20España-Noviembre%202025-c5a059?style=flat-square)](https://cyberenterados.github.io/cv-nore/)
[![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages-22c55e?style=flat-square)](https://cyberenterados.github.io/cv-nore/)

---

## 🌐 Demo & Despliegue en Vivo

- **Sitio Web Oficial**: [https://cyberenterados.github.io/cv-nore/](https://cyberenterados.github.io/cv-nore/)
- **Candidatura InfoJobs**: [Perfil Curricular InfoJobs España](https://www.infojobs.net/candidate/cv/view/index.xhtml)
- **Contacto Directo por WhatsApp**: [Iniciar chat directo](https://wa.me/5491125631548?text=Hola%20Dra.%20Norelkis%2C%20le%20contacto%20respecto%20a%20su%20perfil%20profesional)

---

## 📋 Resumen del Perfil Médico

Médica intensivista con más de **18 años de experiencia ininterrumpida** en la atención integral del paciente crítico adulto en unidades de cuidados intensivos (UCI) polivalentes y servicios de urgencias y emergencias hospitalarias de alta complejidad.

- **Homologación oficial en España**: Resolución ministerial favorable de noviembre de 2025 para el ejercicio médico pleno.
- **Convalidación en Argentina**: Homologación ministerial a través de la Universidad Nacional del Nordeste (UNNE), mayo de 2022.
- **Especialidad de origen**: Médica Cirujana (2004) y Especialista en Medicina de Emergencias (2008), Universidad Centroccidental Lisandro Alvarado (UCLA).
- **Competencias clave**: Soporte vital cardiovascular avanzado (ACLS), ventilación mecánica invasiva y no invasiva, accesos vasculares centrales ecoguiados, ecografía clínica POCUS a pie de cama, monitorización hemodinámica invasiva y liderazgo de equipos de reanimación.
- **Disponibilidad**: Incorporación inmediata en Málaga y la comunidad autónoma de Andalucía.

---

## 🚀 Características Técnicas del Proyecto

- **Diseño Institucional Sanitario**: Estética visual de alta categoría inspirada en los estándares de la Organización Mundial de la Salud (OMS) y portales hospitalarios de primer nivel (Ministerio de Sanidad, SAS, SERGAS).
- **Emblema Médico Oficial**: Vectorización SVG de la Vara de Esculapio integrada de forma discreta y solemne en la identidad de marca, sellos de verificación y pie de firma institucional.
- **Motor Biomédico Canvas (HTML5)**: 
  - Red neuronal de telemetría y constelación de partículas interactivas reactivas al cursor.
  - Simulación continua de pulso electrocardiográfico (trazo EKG con complejo P-Q-R-S-T) a 60 FPS.
  - En versión PC (`> 1024px`), la línea base se mantiene en la cota inferior (`height * 0.78`).
  - En versión móvil responsive (`<= 1024px`), el EKG se ajusta dinámicamente para transitar de manera continua e interactiva justo por debajo de la fotografía de perfil.
  - Bucle autosuficiente resistente a cambios de orientación y eventos de scroll.
- **Experiencia 100% Responsive & Mobile-First**: 
  - Tipografías fluidas con funciones CSS `clamp()`.
  - Tarjetas y grillas adaptativas para visualización óptima en cualquier tamaño de smartphone (desde 320px).
  - Barra flotante inferior de contacto rápido (WhatsApp directo e InfoJobs).
- **Web Workers del Navegador & Rendimiento**:
  - `telemetry-worker.js`: Dedicated Web Worker que desacopla del hilo principal (main thread) los cálculos de simulación fisiológica, ondas EKG y métricas de constantes vitales.
  - `sw.js`: Service Worker para almacenamiento en caché de activos estáticos, funcionamiento offline y tiempos de carga instantáneos (PWA caching).
- **SEO Profesional & Open Graph Avanzado**:
  - Protocolo Open Graph completo (`og:image:width`, `og:image:height`, `og:image:secure_url`, `profile:first_name`, `profile:last_name`, `profile:gender`).
  - Twitter Cards (`summary_large_image`) y metadatos para aplicaciones web móviles.
  - Marcado semántico Schema.org (`Physician` / `MedicalBusiness`) en JSON-LD para motores de búsqueda.
  - Archivos `sitemap.xml` y `robots.txt` incluidos.
- **Descarga Directa de Dossier**: Acceso inmediato al currículum oficial en formato PDF.

---

## 📁 Estructura del Repositorio

```text
cv-nore/
├── 575834.jpeg                                                    # Retrato profesional de la Dra. Norelkis Jaimes
├── CV_Norelkis_Jaimes_actualizado_Malaga_UCI_Urgencias_v2-5.pdf  # Documento curricular oficial en PDF
├── index.html                                                    # Página principal optimizada para Vercel y GitHub Pages
├── medical-emblem.svg                                            # Emblema oficial de la medicina (Vara de Esculapio)
├── norelkis-cv.html                                              # Código fuente del perfil interactivo
├── README.md                                                     # Documentación del proyecto
├── robots.txt                                                    # Configuración de rastreo para motores de búsqueda
├── script.js                                                     # Motor de canvas biomédico, filtros y orquestación
├── sitemap.xml                                                   # Mapa del sitio para indexación SEO
├── styles.css                                                    # Sistema de diseño con variables BEM y responsive
├── sw.js                                                         # Service Worker para caché PWA y carga ultra rápida
└── telemetry-worker.js                                           # Web Worker para telemetría fisiológica en segundo plano
```

---

## 🛠️ Tecnologías Utilizadas

- **HTML5 Semántico**: `<header>`, `<main>`, `<section>`, `<article>`, `<nav>`, `<footer>`.
- **CSS3 Moderno**: CSS Custom Properties (variables), Flexbox, CSS Grid, Glassmorphism (`backdrop-filter`), Scroll Snap, Media Queries fluidas.
- **JavaScript Moderno (ES6+)**: HTML5 Canvas API, High-DPI Retina scaling, `requestAnimationFrame`, `IntersectionObserver`, DOM dinámico.
- **Web Workers API**: Multi-hilo en el navegador (`Worker` y `ServiceWorker`).
- **Schema.org & Microdata**: JSON-LD para indexación médica sanitaria.

---

## 📄 Licencia y Confidencialidad

© 2026 Dra. Norelkis Maribel Jaimes Farfán. Todos los derechos reservados.  
Documento curricular preparado con fines de selección profesional y evaluación sanitaria.
