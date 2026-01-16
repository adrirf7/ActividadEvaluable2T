# MediaLab Accesible

> Demostrador técnico de buenas prácticas en el tratamiento e integración de contenidos multimedia para la web

[![Astro](https://img.shields.io/badge/Astro-5.16-FF5D01?style=flat&logo=astro&logoColor=white)](https://astro.build)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=flat&logo=react&logoColor=black)](https://reactjs.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38B2AC?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-Latest-3178C6?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org)

## 🎯 Descripción del Proyecto

**MediaLab Accesible** es una aplicación web desarrollada con Astro que demuestra la implementación correcta de contenidos multimedia siguiendo las mejores prácticas de accesibilidad web (WCAG AA), optimización de recursos y diseño responsivo.

### Características Principales

- ✅ **Galería de Imágenes Interactiva** con carrusel y lightbox
- ✅ **Reproductor de Video Accesible** con controles personalizados
- ✅ **Optimización de Imágenes** en formatos modernos (WebP, AVIF)
- ✅ **Accesibilidad WCAG AA** cumplida en todos los componentes
- ✅ **Diseño Responsivo** adaptado a móvil, tablet y escritorio
- ✅ **Componentes React Modulares** con TypeScript
- ✅ **Documentación de Licencias** y fuentes multimedia

---

## 🚀 Inicio Rápido

### Prerrequisitos

- **Node.js** v18 o superior
- **pnpm** (recomendado) o npm

### Instalación

```bash
# Clonar el repositorio
git clone <repository-url>
cd ActividadEvaluable2T

# Instalar dependencias
pnpm install

# Iniciar servidor de desarrollo
pnpm dev
```

El proyecto estará disponible en **http://localhost:4321**

---

## 📁 Estructura del Proyecto

```
ActividadEvaluable2T/
│
├── public/                          # Recursos estáticos
│   ├── images/                      # Imágenes optimizadas (WebP, AVIF, JPG)
│   ├── gifs/                        # GIFs optimizados
│   └── media/                       # Archivos multimedia (video, audio)
│       ├── video.mp4                # Video en formato MP4
│       └── video-subtitles.vtt      # Subtítulos del video
│
├── src/
│   ├── components/                  # Componentes reutilizables
│   │   ├── Gallery.tsx              # Galería con carrusel y lightbox
│   │   ├── VideoPlayer.tsx          # Reproductor de video React
│   │   └── Welcome.astro            # Componente de bienvenida
│   │
│   ├── layouts/
│   │   └── Layout.astro             # Layout base con navegación
│   │
│   ├── pages/                       # Páginas de la aplicación
│   │   ├── index.astro              # Página principal + guía de estilo
│   │   ├── galeria.astro            # Galería multimedia interactiva
│   │   └── multimedia.astro         # Página de video y audio
│   │
│   └── styles/
│       ├── global.css               # Estilos globales y variables
│       └── multimedia.css           # Estilos para página multimedia
│
├── astro.config.mjs                 # Configuración de Astro
├── tailwind.config.js               # Configuración de Tailwind
├── tsconfig.json                    # Configuración de TypeScript
└── package.json                     # Dependencias del proyecto
```

---

## 🧞 Comandos Disponibles

Todos los comandos se ejecutan desde la raíz del proyecto:

| Comando          | Descripción                                             |
| :--------------- | :------------------------------------------------------ |
| `pnpm install`   | Instala las dependencias del proyecto                   |
| `pnpm dev`       | Inicia el servidor de desarrollo en `localhost:4321`    |
| `pnpm build`     | Construye el sitio para producción en `./dist/`         |
| `pnpm preview`   | Previsualiza la build de producción localmente          |
| `pnpm astro ...` | Ejecuta comandos CLI de Astro como `astro add`, `check` |

---

## 🎨 Características Destacadas

### 1. Galería Multimedia Interactiva

- **Carrusel de imágenes** con navegación por flechas y dots
- **Lightbox modal** para visualización en pantalla completa
- **Navegación por teclado** (flechas, Escape, Tab)
- **Soporte táctil** para dispositivos móviles
- **Lazy loading** para optimización de carga

### 2. Reproductor de Video Accesible

- **Componente React modular** (`VideoPlayer.tsx`)
- **Controles personalizados** accesibles (play/pause, mute, fullscreen)
- **Subtítulos VTT** para accesibilidad auditiva
- **Navegación por teclado** completa
- **Atributos ARIA** correctamente implementados

### 3. Optimización de Imágenes

- **Formatos modernos:** WebP y AVIF con fallback a JPG
- **Responsive images** con `srcset` y `sizes`
- **Lazy loading** nativo del navegador
- **Textos alternativos** descriptivos en todas las imágenes
- **Licencias documentadas** para cada recurso

### 4. Accesibilidad WCAG AA

- ✅ Contraste de color mínimo 4.5:1
- ✅ Navegación completa por teclado
- ✅ Foco visible en todos los elementos interactivos
- ✅ Etiquetas ARIA en componentes dinámicos
- ✅ Estructura semántica HTML5
- ✅ Subtítulos en contenido multimedia
- ✅ Textos alternativos en todas las imágenes

### 5. Diseño Responsivo

- **Mobile First:** Optimizado para móviles desde 320px
- **Tablet:** Adaptado para tablets (768px - 1024px)
- **Desktop:** Diseño completo en escritorio (1280px+)
- **Touch-friendly:** Controles táctiles optimizados

---

## 🛠️ Tecnologías Utilizadas

### Framework y Librerías

- **[Astro 5.16](https://astro.build)** - Framework web moderno
- **[React 19.2](https://reactjs.org)** - Componentes interactivos
- **[TypeScript](https://www.typescriptlang.org)** - Tipado estático
- **[Tailwind CSS 4.1](https://tailwindcss.com)** - Framework CSS utility-first

### Herramientas de Desarrollo

- **pnpm** - Gestor de paquetes eficiente
- **Vite** - Build tool rápido
- **ESLint** - Linter de código

### Herramientas de Edición Multimedia

- **FFmpeg** - Conversión y optimización de video
- **Pixabay** - Fuente de contenido multimedia libre
- **Squoosh/Sharp** - Optimización de imágenes

---

## 📋 Páginas del Proyecto

### 🏠 Página Principal (`/`)

- **Hero section** con presentación del proyecto
- **Guía de estilo** con paleta de colores
- **Información de tipografía** y sistema de diseño
- **Documentación de accesibilidad** implementada

### 🖼️ Galería (`/galeria`)

- **Grid de imágenes** optimizadas
- **Carrusel interactivo** con React
- **Lightbox modal** para imágenes ampliadas
- **Información técnica** de optimizaciones

### 🎬 Multimedia (`/multimedia`)

- **Reproductor de video** con controles accesibles
- **Detalles técnicos** del formato de video
- **Documentación de licencias** y fuentes
- **Explicación de formatos** y códecs utilizados

---

## ♿ Accesibilidad

Este proyecto cumple con el nivel **WCAG 2.1 AA** en los siguientes aspectos:

### Contraste y Color

- Ratio mínimo de contraste 4.5:1 en texto normal
- Ratio mínimo de contraste 3:1 en texto grande

### Navegación por Teclado

- Todos los elementos interactivos accesibles con Tab
- Foco visible con anillo azul en todos los elementos
- Soporte para Escape, Enter y flechas en componentes

### Contenido Multimedia

- Subtítulos VTT en formato WebVTT para videos
- Textos alternativos descriptivos en todas las imágenes
- Controles accesibles con etiquetas ARIA

### Estructura Semántica

- Uso correcto de elementos HTML5 semánticos
- Jerarquía de encabezados apropiada (h1, h2, h3)
- Landmarks ARIA implícitos y explícitos

---

## 🎥 Recursos Multimedia

### Video

**Archivo:** `457019_United_States_Fish_And_Wildlife_Service_USFWS_1920x1080.mp4`

- **Fuente:** US Fish and Wildlife Service (Dominio Público)
- **Formato:** MP4 (H.264/AVC)
- **Resolución:** 1920x1080 píxeles (Full HD)
- **Tamaño:** 62.85 MB
- **Códecs:** H.264 video, AAC audio
- **Licencia:** Dominio Público
- **Plataforma:** Pixabay

### Imágenes

Todas las imágenes provienen de fuentes con licencia libre:

- **Pixabay** - Licencia Creative Commons CC0
- **Pexels** - Licencia gratuita para uso comercial y personal

Cada imagen está documentada con su fuente y licencia en el código HTML.

---

## 🚧 Desarrollo

### Añadir Nuevas Imágenes

1. Coloca la imagen original en `public/images/`
2. Optimiza con herramientas como Squoosh o Sharp
3. Genera versiones en WebP y AVIF
4. Añade texto alternativo descriptivo
5. Documenta la fuente y licencia

### Crear Nuevo Componente React

```tsx
// src/components/MiComponente.tsx
import { useState } from "react";

interface MiComponenteProps {
  titulo: string;
}

export default function MiComponente({ titulo }: MiComponenteProps) {
  const [estado, setEstado] = useState(false);

  return (
    <div>
      <h2>{titulo}</h2>
      {/* Tu código aquí */}
    </div>
  );
}
```

Úsalo en Astro con `client:load` o `client:visible`:

```astro
---
import MiComponente from "../components/MiComponente";
---

<MiComponente client:load titulo="Hola Mundo" />
```

---

## 📝 Licencia y Atribuciones

### Proyecto

Este proyecto es educativo y demostrativo.

### Recursos Multimedia

- Video: US Fish and Wildlife Service (Dominio Público)
- Imágenes: Pixabay, Pexels (CC0)

Todas las fuentes están documentadas en el código fuente.

---

## 🤝 Contribución

Este es un proyecto educativo. Para sugerencias:

1. Abre un issue describiendo la mejora
2. Fork el proyecto
3. Crea una rama con tu feature
4. Haz commit de tus cambios
5. Push a la rama
6. Abre un Pull Request

---

## 📞 Soporte

Si encuentras algún problema o tienes preguntas:

- Revisa la documentación en el código
- Consulta [Astro Docs](https://docs.astro.build)
- Revisa [React Docs](https://react.dev)

---

## 🎓 Objetivos de Aprendizaje Cumplidos

- ✅ Implementación de galería multimedia accesible
- ✅ Optimización de imágenes en múltiples formatos
- ✅ Integración de video con subtítulos
- ✅ Controles multimedia accesibles
- ✅ Diseño responsivo Mobile First
- ✅ Cumplimiento de WCAG 2.1 AA
- ✅ Documentación de licencias y fuentes
- ✅ Uso de componentes React modulares
- ✅ Aplicación de buenas prácticas de desarrollo web

---

**Desarrollado con ❤️ usando Astro, React y Tailwind CSS**
