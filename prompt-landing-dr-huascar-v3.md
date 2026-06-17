# Prompt para Antigravity — Landing Dr. Huáscar Rodríguez Galbán
## Dirección: AUTORIDAD MÉDICA PREMIUM (Cleveland / Mayo Clinic)

> **Instrucción al agente:** Esta landing page debe transmitir, antes de leer una sola palabra, que el sujeto es un cirujano de la más alta categoría. Las referencias visuales no son sitios de "diseño web bonito". Son las páginas individuales de cirujanos de **Cleveland Clinic, Mayo Clinic, Mount Sinai, Memorial Sloan Kettering**. Calidad institucional con calidez humana. Autoridad sin frialdad. Lee el documento entero antes de escribir código.

---

## 0. Concepto rector

La página debe verse y sentirse como **la página oficial de un cirujano en un hospital top-10 mundial**, no como una landing freelance. El paciente que llega aquí debe pensar inconscientemente: *"esto se ve serio. Como las clínicas que mi médico tratante respeta."*

### Las tres armas visuales

Esta página descansa sobre tres pilares visuales que deben ejecutarse con calidad altísima:

1. **Fotografía editorial del doctor** (hero) — su rostro y presencia como ancla emocional.
2. **Fotografía del entorno quirúrgico** (sistema Da Vinci) — su tecnología como ancla tecnológica.
3. **Tipografía institucional con autoridad** — su lenguaje como ancla intelectual.

Si una de las tres falla, la página falla. Las tres deben estar al nivel.

### Anti-referencias

- ❌ No es una landing editorial minimalista (Pentagram-style).
- ❌ No es una landing tipo software/dashboard (la dirección anterior que rechazaste).
- ❌ No es una landing freelance con plantilla Wix.
- ❌ No usa azul corporativo claro tipo "doctor confianza". Usa navy profundo institucional.
- ❌ No tiene iconitos de Lucide.
- ❌ No tiene secciones numeradas `01 / 02 / 03`.
- ❌ No tiene foto del doctor en círculo.
- ❌ No tiene testimonios con comillas decorativas.

### Referencias visuales reales (estudia estas antes de empezar)

- Página de cirujanos individuales de **Cleveland Clinic** (`clevelandclinic.org/staff/...`)
- Página de cirujanos individuales de **Mayo Clinic** (`mayoclinic.org/biographies/...`)
- **Mount Sinai Robotic Surgery** y **MSK Surgery** páginas individuales
- **Hospital for Special Surgery** (HSS) — sección de cirujanos
- **NYU Langone** páginas de especialistas
- **Brigham and Women's Hospital** páginas de departamentos quirúrgicos

Lo que tienen en común: **fotografía real protagonista, navy institucional, serif con autoridad, secciones claras y densas, sensación de respaldo institucional aunque sea una sola persona.**

---

## 1. Información del sujeto

**Sujeto:** Dr. Huáscar Rodríguez Galbán
**Especialidades:** Cirugía de Tórax · Cirugía Robótica Torácica · Broncoscopia Intervencional · Trasplante Pulmonar
**Ubicación:** Santiago de Chile
**Audiencia:** Pacientes informados (muchos derivados por médico tratante) y médicos derivadores.
**Idioma:** Español de Chile.
**CTA único:** Agendar consulta (correo, WhatsApp, teléfono).

---

## 2. Sistema visual

### 2.1 Paleta — institucional con calidez

Inspirada en Cleveland Clinic, Mayo Clinic, y la sensación de hospitales privados americanos top-tier.

```
--cream:         #F5F1EA   /* fondo cálido base, no blanco frío */
--cream-light:   #FBF8F3   /* fondo más claro para paneles */
--paper:         #FFFFFF   /* blanco puro, usado en secciones de respiro */
--navy:          #0F2A44   /* navy institucional profundo, color principal */
--navy-deep:     #081A2C   /* navy más oscuro para énfasis */
--copper:        #A6602F   /* cobre apagado, acento metálico */
--copper-light:  #C68B5A   /* cobre claro para hovers */
--ink:           #1A1F2E   /* texto principal, casi negro azulado */
--text-muted:    #5A6677   /* metadatos, captions */
--border:        #D8D2C5   /* divisores cálidos */
```

**Reglas de uso:**

- Fondo dominante: `--cream`. Esto solo ya diferencia de cualquier landing médica chilena (todas son blanco frío).
- Paneles destacados sobre fondo `--cream-light` o `--paper`.
- Navy `--navy` es el color de marca: aparece en bloques completos de sección (ej. footer, banda de cifras), en CTAs, y en titulares de gran impacto.
- Cobre `--copper` es el acento metálico: usado en pequeños detalles tipográficos (números de cifras-ancla, líneas decorativas finas, hovers de links). No es decoración — es el "metal del instrumental quirúrgico" traducido a color.
- Sin gradientes excepto **uno**: un sutilísimo gradiente vertical de `--navy` a `--navy-deep` en la banda de cifras y en el footer. Casi imperceptible pero da profundidad.

### 2.2 Tipografía — serif con autoridad institucional

**Serif principal — Fraunces (display) o Source Serif 4** (cuerpo)

Si Antigravity puede acceder a fuentes premium (Adobe Fonts), usar **Lyon Display + Lyon Text**. Si solo Google Fonts, usar:
- Display: **Fraunces** (300, 400, 500, en variantes `opsz` para tamaños grandes).
- Cuerpo serif: **Source Serif 4** (regular y semibold).

**Sans complementaria — Inter** (400, 500, 600) o **IBM Plex Sans** para navegación, etiquetas, y textos técnicos.

Escala (mobile-first, modular):

```
--text-xs:   12px   /* labels, eyebrows, metadata */
--text-sm:   14px   /* navegación, captions */
--text-base: 16px   /* cuerpo en sans */
--text-lg:   19px   /* cuerpo grande, lead paragraphs */
--text-xl:   24px   /* subtítulos */
--text-2xl:  32px   /* títulos de sección */
--text-3xl:  48px   /* subtítulos grandes */
--text-4xl:  72px   /* títulos hero */
--text-5xl:  96px   /* cifras-ancla */
--text-6xl:  140px  /* solo si lo amerita visualmente */
```

**Reglas tipográficas:**

- Titulares serif con `letter-spacing: -0.02em` para tamaños grandes.
- Eyebrows (etiquetas sobre titulares) en sans, mayúsculas, `letter-spacing: +0.16em`, peso 500, text-xs, color `--copper`.
- Cuerpo serif (Source Serif 4) para párrafos descriptivos en bloques importantes — da gravedad. Cuerpo sans (Inter) para metadatos, listas, navegación.
- Line-height generoso: 1.65 en cuerpo, 1.15 en titulares grandes.
- `tabular-nums` en cifras.

### 2.3 Grid y espacio

- **Grid de 12 columnas**, gutter 24px en desktop, 16px en mobile.
- Max-width del contenido: `1280px` con padding lateral generoso (`64px` en desktop, `24px` en mobile).
- **Densidad media** — ni austera ni recargada. Las secciones tienen padding vertical `clamp(80px, 10vh, 160px)`.
- Asimetría deliberada en hero y secciones biográficas (foto + texto en proporciones 5/7).
- Secciones de pantalla completa para los pilares visuales (hero, banda de cifras, sistema Da Vinci).

### 2.4 Componentes característicos

**[A] Eyebrow + título de sección:**

```
PERFIL PROFESIONAL                         ← sans, --copper, mayúsculas
                                              tracking +0.16em, text-xs

Una práctica enfocada                      ← serif, --ink, text-3xl
en cirugía torácica compleja.                 letter-spacing -0.02em
```

Aparece al inicio de cada sección. La línea de cobre debajo del eyebrow tiene 32px de ancho, 1px de alto.

**[B] Cifra-ancla (dato grande):**

```
17                                          ← serif Fraunces, text-5xl o text-6xl
                                              color --navy, peso 300

AÑOS EN CIRUGÍA DE TÓRAX                    ← sans, mayúsculas, text-xs
                                              color --text-muted, tracking +0.12em
```

El número tiene un pequeño detalle: un `+` superíndice en `--copper` si aplica.

**[C] CTA principal (botón):**

Rectangular, esquina viva (border-radius 2px).
- Fondo `--navy`, texto `--cream`.
- Padding `18px 36px`.
- Tipografía sans, peso 500, text-sm, mayúsculas, tracking +0.1em.
- Hover: fondo cambia a `--navy-deep`, micro-shadow sutil aparece (0 4px 16px navy/0.15).
- Transición 300ms `cubic-bezier(0.4, 0, 0.2, 1)`.

**[D] CTA secundario (link con flecha):**

Texto serif con flecha en cobre que se desliza al hover.
```
Conocer la práctica  →
```
- Texto `--ink`, flecha `--copper`.
- Hover: la flecha se desplaza 4px a la derecha, underline aparece.

**[E] Card de centro médico:**

Panel con fondo `--cream-light`, borde inferior 1px `--border`, padding 32px.
- Sin sombra. Sin border-radius.
- Hover: borde inferior cambia a `--copper`, transición 400ms.

**[F] Bloque de cita (testimonio o frase del doctor):**

```
"                                           ← Comilla grande tipográfica
                                              serif, text-5xl, --copper, opacidad 0.3
                                              posicionada arriba a la izquierda

  Una práctica quirúrgica se construye
  con disciplina, no con improvisación.    ← serif, text-2xl italic, --ink

— Dr. Huáscar Rodríguez Galbán            ← sans, text-sm, --text-muted
```

---

## 3. Estructura de secciones

La página es un single-page largo, dividido en secciones bien definidas. Cada sección tiene una función clara.

### 3.0 Header sticky

Altura `72px`, fondo `--cream` con borde inferior 1px `--border`. Tres áreas:

**Izquierda — Logotipo:**

```
DR. HUÁSCAR RODRÍGUEZ GALBÁN
Cirugía de Tórax
```
- Línea 1: sans, peso 600, text-sm, `--ink`.
- Línea 2: serif italic, text-xs, `--text-muted`.
- (Sí, dos líneas en el logo. Es elegante y rara — la mayoría usa una sola línea.)

**Centro — Navegación:**

```
Práctica · Trayectoria · Tecnología · Centros · Contacto
```
Sans text-sm, peso 500, color `--ink`. Separadores en `--copper`. Cada link tiene un subrayado animado al hover (1px, `--copper`, aparece de izquierda a derecha en 300ms).

**Derecha — CTA:**

Botón secundario tipo [D]: `Agendar consulta →`

Al hacer scroll más de 100px, el header **NO se reduce**. Solo aparece una sombra sutilísima debajo (`0 1px 0 var(--border)`).

### 3.1 HERO — el momento de impacto

Esta es la decisión más importante de toda la página. Altura `100vh` con mínimo de `720px`.

**Layout: dos columnas (7 / 5 en desktop).**

**Columna izquierda (7 cols) — Texto:**

Alineado verticalmente al centro. Padding lateral `64px`.

```
[Eyebrow]
CIRUGÍA DE TÓRAX · SANTIAGO DE CHILE
─── (línea cobre 32px)

[Título principal — serif Fraunces, text-4xl o text-5xl, peso 300]
Dr. Huáscar Rodríguez
Galbán

[Subtítulo — serif italic, text-xl, color --text-muted, max-width 480px]
Cirujano de tórax con diecisiete años de experiencia clínica en
cirugía robótica, broncoscopia intervencional y trasplante pulmonar.

[Línea de credenciales — sans text-sm, peso 500, --text-muted]
CLÍNICA LAS CONDES · CLÍNICA INDISA · HOSPITAL SAN BORJA ARRIARÁN

[CTAs en grupo]
[ AGENDAR CONSULTA ]    Conocer la práctica →
```

**Columna derecha (5 cols) — Fotografía:**

**La fotografía es el elemento más importante de toda la página.** Especificaciones:

- Ratio: 4:5 vertical.
- Ocupa toda la altura del hero menos `64px` arriba y abajo.
- Tratamiento: fotografía editorial real, profesional. Idealmente con dirección de arte que recuerde a fotografía de retrato editorial (revista, no estudio comercial).
- Sugerencia de tratamiento: ligero ajuste de tono cálido, contraste medio-alto, grano sutil (`filter: contrast(1.05) saturate(0.92)`).
- Esquinas vivas, sin border-radius.
- Sin marco, sin sombra.

**Pie de imagen pequeño** abajo a la derecha (sans text-xs, `--text-muted`):
```
Fotografía: [PLACEHOLDER_FOTÓGRAFO] · Santiago, 2025
```

**Si la fotografía no es excelente, el hero entero se cae.** Si solo hay fotos posadas estándar, este briefing debe pausarse hasta tener una sesión fotográfica editorial real. No improvisar con stock.

### 3.2 BANDA DE CIFRAS — la autoridad numérica

Fondo `--navy` (con gradiente sutil hacia `--navy-deep`). Padding vertical `120px`. Texto en `--cream`.

Eyebrow centrado arriba (esta sección es la única centrada de toda la página):
```
UNA TRAYECTORIA RESPALDADA POR LOS NÚMEROS
─── (línea cobre 48px)
```

Cuatro cifras en grid horizontal (4 columnas en desktop, 2x2 en mobile). Cada cifra es un componente [B], pero con números en `--cream` y etiquetas en `--copper-light`:

```
17+              3                17+               1
AÑOS EN          CENTROS           PUBLICACIONES     PRIMER TRASPLANTE
CIRUGÍA DE       MÉDICOS DE        CIENTÍFICAS Y     PULMONAR EN PACIENTE
TÓRAX            REFERENCIA        PRESENTACIONES    COVID-19+ EN
                                                     LATINOAMÉRICA
```

Las cifras tienen `text-6xl` en serif Fraunces 300. Las etiquetas son sans text-xs, mayúsculas, máximo 4 líneas. Separadores verticales finos entre cifras (1px en `--copper/0.3`).

⚠️ **El hito COVID** aquí va con dignidad, no escondido. Es la cuarta cifra. El "1" tiene el mismo peso visual que los otros números. La etiqueta es la que carga la información — y el hecho de que sea un "1" en lugar de un número grande, paradójicamente, le da más peso.

### 3.3 PERFIL — la biografía con gravedad

Fondo `--cream`. Padding vertical generoso.

**Layout: dos columnas (5 / 7) — foto pequeña a la izquierda, texto a la derecha.**

**Columna izquierda (5 cols):**

Una segunda fotografía del doctor, más íntima — quizá retrato en el consultorio, en blanco y negro o desaturada. Ratio 4:5 vertical. Más pequeña que la del hero (`max-width: 360px`).

Debajo, una placa de identificación tipográfica:
```
DR. HUÁSCAR RODRÍGUEZ GALBÁN, MD
Médico Cirujano · Universidad de La Habana
Especialidad Cirugía de Tórax · Universidad de Los Andes
Cirugía Robótica · Hospital Albert Einstein, São Paulo
```
Sans, text-sm, line-height 1.6.

**Columna derecha (7 cols):**

Componente [A]:
```
PERFIL PROFESIONAL
─── (línea cobre)

Una práctica enfocada
en cirugía torácica compleja.
```

Tres párrafos en **serif Source Serif 4, text-lg, line-height 1.65**:

> El Dr. Huáscar Rodríguez Galbán es cirujano de tórax con diecisiete años de experiencia clínica. Su práctica se concentra en patologías quirúrgicas del tórax —cáncer pulmonar, tumores mediastínicos, enfermedades pleurales y de la vía aérea— con énfasis particular en abordajes mínimamente invasivos.

> Completó su formación de pregrado en la Universidad de La Habana, su especialidad en cirugía de tórax en la Universidad de Los Andes de Santiago, y su entrenamiento en cirugía robótica torácica en el Hospital Albert Einstein de São Paulo, uno de los centros de referencia más importantes de Latinoamérica.

> Actualmente ejerce en Clínica Las Condes, Clínica Indisa y el Hospital Clínico San Borja Arriarán. Forma parte del equipo que realizó el primer trasplante pulmonar a un paciente con COVID-19 en Chile y Latinoamérica, y ha presentado trabajos científicos en sociedades nacionales sobre cáncer pulmonar, tumores de pared torácica y malignidades tímicas.

Debajo del texto, un componente [F] de cita en pull-quote (frase del doctor — placeholder, ajustar con frase real):

> *"La cirugía torácica no admite improvisación. Cada caso se estudia antes de operar."*
> — DR. HUÁSCAR RODRÍGUEZ GALBÁN

### 3.4 TECNOLOGÍA — el sistema Da Vinci

**Esta es la segunda arma visual de la página.** Sección de impacto.

Layout: full-bleed (pantalla completa edge-to-edge). Fondo `--paper` (blanco puro, contraste con el cream del resto).

**Estructura: imagen grande arriba, texto debajo.**

Imagen ocupa todo el ancho, altura `60vh`. Es una fotografía del **sistema robótico Da Vinci** — idealmente en uso real en quirófano, con iluminación profesional. Si no se consigue foto real, considerar:
- Fotografía editorial del doctor operando con el sistema.
- Detalle macro de los brazos del robot.
- Foto cenital de quirófano con el sistema preparado.

**No usar foto de stock del Da Vinci en blanco aséptico.** Si la única opción es eso, mejor omitir esta sección.

Pie de imagen pequeño (sans text-xs, `--text-muted`):
```
Sistema Da Vinci Xi · [PLACEHOLDER_HOSPITAL] · 2024
```

Debajo de la imagen, padding vertical `120px`, layout de dos columnas (5 / 7):

**Columna izquierda (5 cols):**

Componente [A]:
```
TECNOLOGÍA QUIRÚRGICA
─── (línea cobre)

Cirugía robótica torácica.
```

**Columna derecha (7 cols):**

Párrafo en serif Source Serif 4, text-lg:

> El Dr. Rodríguez Galbán es uno de los pocos cirujanos de tórax en Chile entrenados en cirugía robótica con sistema Da Vinci, formación que completó en el Hospital Albert Einstein de São Paulo. La cirugía robótica permite realizar resecciones pulmonares y mediastínicas complejas a través de pequeñas incisiones, con menor trauma quirúrgico, menos dolor postoperatorio, y recuperación más rápida que las técnicas tradicionales.

Lista breve debajo, en sans text-base con bullet en cobre:

```
·  Resección de tumores pulmonares
·  Cirugía mediastinal (tumores tímicos)
·  Lobectomías y segmentectomías
·  Procedimientos diagnósticos complejos
```

Cada bullet `·` es en `--copper`. Padding entre items 12px.

### 3.5 ÁREAS DE PRÁCTICA — sin cards, lista editorial

Fondo `--cream`. Padding vertical generoso.

Eyebrow + título:
```
ÁREAS DE PRÁCTICA
─── (línea cobre)

Patologías que trato.
```

Lista vertical de 6 áreas. **No son cards.** Es una lista editorial tipo índice de libro.

Cada área es una fila con grid de 12 columnas:

```
[Cols 1-1: número en cobre, serif, text-xl]
[Cols 2-5: nombre del área en serif --ink, text-xl]
[Cols 6-12: descripción en sans --text-muted, text-base]
```

Las filas se separan por línea horizontal 1px `--border`. Hover: la fila completa cambia el color del número y el nombre a `--copper`, en transición 300ms. **No expandible.** La información ya está visible.

Las 6 áreas:

```
01   Cáncer pulmonar              Diagnóstico, estadificación y tratamiento
                                  quirúrgico del cáncer de pulmón primario
                                  y metastásico.

02   Cirugía robótica torácica    Resección de tumores pulmonares y
                                  mediastínicos con sistema Da Vinci.

03   Tumores mediastinales         Cirugía de tumores tímicos, neurogénicos
                                  y otros tumores del mediastino.

04   Trasplante pulmonar           Evaluación, procedimiento y seguimiento
                                  de pacientes en lista de trasplante.

05   Broncoscopia intervencional   Diagnóstico y tratamiento endoscópico
                                  de la vía aérea.

06   Cirugía de pared torácica    Tumores y deformidades de la pared
                                  torácica, hernias pulmonares, mesotelioma.
```

### 3.6 CENTROS — dónde atiende

Fondo `--paper` (blanco puro). Padding vertical generoso.

Eyebrow + título:
```
CENTROS DE EJERCICIO
─── (línea cobre)

Tres centros en Santiago.
```

Grid de 3 columnas (1 en mobile). Cada centro es un componente [E]:

```
[Imagen pequeña del centro — opcional, ratio 16:9]

CLÍNICA LAS CONDES
─── (línea cobre 24px)

Lo Fontecilla 441
Las Condes, Santiago

Consultas    [PLACEHOLDER_OFICINA]
Horario      [PLACEHOLDER_HORARIO]

Ver en el mapa →
```

Tres centros: Las Condes, Indisa, San Borja Arriarán. El link "Ver en el mapa" abre Google Maps en pestaña nueva.

### 3.7 PRODUCCIÓN CIENTÍFICA — opcional pero recomendado

Fondo `--cream`. Padding más moderado.

Eyebrow + título:
```
PRODUCCIÓN ACADÉMICA
─── (línea cobre)

Investigación y publicaciones.
```

Lista en formato bibliográfico, sans text-sm, line-height 1.7. Cada entrada separada por línea fina:

```
2020
Undurraga F, Rodríguez Galbán H, Vega J, et al.
Trasplante pulmonar en paciente COVID-19 positivo: primera
experiencia en Chile y Latinoamérica.
Congreso Chileno de Cirugía.

2020
Morel B, Pedraza B, Rodríguez Galbán H, et al.
Osteomielitis costal por Salmonella en paciente inmunocompetente.
Sociedad de Cirujanos de Chile.

[PLACEHOLDER_PUB_3]
[PLACEHOLDER_PUB_4]
```

Al final, link en cobre:
```
Ver perfil completo en Google Scholar  →
```

### 3.8 CTA FINAL — agendar consulta

Fondo `--navy` (con el gradiente sutil). Padding vertical `160px`.

Layout centrado pero alineado a la izquierda en cols 1-7.

Eyebrow en `--copper-light`:
```
CONSULTA Y AGENDAMIENTO
─── (línea cobre)
```

Título en serif Fraunces 300, text-4xl, color `--cream`:
```
Solicitar una hora.
```

Párrafo en serif italic, text-lg, color `--cream/0.85`:

> Las consultas se coordinan directamente con la secretaria del Dr. Rodríguez. Si usted llega derivado por su médico tratante, traiga consigo informes previos, imágenes y exámenes recientes. La consulta inicial dura entre 30 y 45 minutos.

Tres canales de contacto en columna vertical, separados por línea fina cobre:

```
TELÉFONO        [PLACEHOLDER]            →
─────────────────────────────────────────
WHATSAPP        [PLACEHOLDER]            →
─────────────────────────────────────────
CORREO          [PLACEHOLDER]            →
─────────────────────────────────────────
```

Etiquetas en sans `--copper-light` mayúsculas. Valores en serif `--cream`. Cada fila es un link clickeable. Hover: la fila completa se ilumina sutilmente (background `--navy-deep`), la flecha se mueve.

Debajo, el CTA principal de toda la página (componente [C], pero invertido para contraste con fondo navy):

Fondo `--cream`, texto `--navy`, padding `20px 48px`, peso 600.

```
[ AGENDAR POR WHATSAPP  → ]
```

### 3.9 FOOTER

Fondo `--navy-deep`. Padding vertical `64px`. Texto en `--cream/0.7`.

Tres columnas:

**Columna 1 — Identificación:**
```
DR. HUÁSCAR RODRÍGUEZ GALBÁN
Cirugía de Tórax · Cirugía Robótica

RUT: [PLACEHOLDER]
Reg. SIS: [PLACEHOLDER]
```

**Columna 2 — Navegación:**
```
Práctica
Trayectoria
Tecnología
Centros
Contacto
```

**Columna 3 — Enlaces externos:**
```
LinkedIn ↗
Google Scholar ↗
```

Línea horizontal 1px `--cream/0.1` separa el contenido del copyright al fondo:

```
© 2026 Dr. Huáscar Rodríguez Galbán. Todos los derechos reservados.   ·   Diseño: [PLACEHOLDER]
```

Sans text-xs, `--cream/0.4`.

---

## 4. Animaciones e interacción

**Filosofía:** la página es seria, no espectacular. Los movimientos son suaves y deliberados, nunca llamativos.

Permitidas:
1. **Reveal del hero al cargar:**
   - El eyebrow aparece primero (opacity 0→1, 600ms).
   - El título principal aparece línea por línea con stagger de 100ms.
   - La fotografía hace fade-in con un sutil scale (1.02 → 1.0), 800ms ease-out.
2. **Cifras del bloque banda:** cuentan desde 0 hasta el valor final en 1.5s al entrar al viewport. easing `cubic-bezier(0.22, 1, 0.36, 1)`. Solo una vez.
3. **Hover en navegación:** subrayado cobre se desliza de izquierda a derecha, 300ms.
4. **Hover en lista de áreas:** el número y nombre cambian a `--copper`, 250ms.
5. **Hover en CTA principal:** fondo se oscurece sutilmente, micro-shadow aparece.
6. **Smooth scroll** activado.

**Prohibidas:**
- AOS fade-up-on-scroll en cada sección.
- Parallax.
- Animaciones de "ondas" o "flow".
- Cursor custom.
- Loading screen.

---

## 5. Responsive

Breakpoints:
- Mobile: `< 768px`
- Tablet: `768px – 1024px`
- Desktop: `> 1024px`

Reglas:
- En mobile, el hero pasa a una sola columna: foto arriba, texto debajo. La foto mantiene su ratio 4:5 pero se reduce a `max-height: 60vh`.
- La banda de cifras pasa a grid 2x2 en mobile.
- Las áreas de práctica se simplifican: en mobile, número y nombre van en una línea, descripción debajo.
- Los centros se apilan verticalmente.
- La navegación del header se convierte en menú hamburguesa simple (drawer lateral con los mismos links).
- Tipografía escala con `clamp()`.
- Padding lateral se reduce a `24px` en mobile.

---

## 6. Stack técnico

- **HTML semántico** estricto.
- **CSS puro** o **Tailwind 4** con configuración custom de tokens para forzar la paleta y tipografía exactas.
- **JavaScript mínimo**: counters de cifras, reveal del hero, drawer menu mobile, smooth scroll.
- **Sin frameworks pesados**. Vanilla HTML/CSS/JS o Astro si se prefiere.
- **Tipografías** con `preload` y `font-display: swap`.
- **Imágenes**: WebP/AVIF con fallback JPG. Lazy loading excepto para hero (eager). Tamaños responsive con `srcset`.
- **Performance**: Lighthouse 95+, LCP < 1.5s, CLS < 0.05.
- **SEO**: meta tags completos, JSON-LD de tipo `Physician` para SEO local.
- **Accesibilidad**: WCAG AA mínimo. Navegación por teclado. ARIA labels.

---

## 7. Meta tags

```html
<title>Dr. Huáscar Rodríguez Galbán — Cirujano de Tórax · Cirugía Robótica · Santiago</title>
<meta name="description" content="Cirujano de tórax con 17 años de experiencia en cirugía robótica torácica, broncoscopia intervencional y trasplante pulmonar. Clínica Las Condes, Indisa, San Borja Arriarán.">
<meta property="og:image" content="[PLACEHOLDER_OG_IMAGE]">
```

JSON-LD:
```json
{
  "@context": "https://schema.org",
  "@type": "Physician",
  "name": "Dr. Huáscar Rodríguez Galbán",
  "medicalSpecialty": "Cirugía de Tórax",
  "alumniOf": ["Universidad de La Habana", "Universidad de Los Andes", "Hospital Albert Einstein"],
  "worksFor": ["Clínica Las Condes", "Clínica Indisa", "Hospital Clínico San Borja Arriarán"]
}
```

---

## 8. Placeholders críticos

Sin estos datos la landing no se publica:

- `[PLACEHOLDER_FOTO_HERO]` — **CRÍTICO**. Fotografía editorial del doctor, ratio 4:5, calidad alta, dirección de arte real. Si no se tiene, agendar sesión fotográfica antes de continuar.
- `[PLACEHOLDER_FOTO_PERFIL]` — Segunda foto del doctor, más íntima (consultorio).
- `[PLACEHOLDER_FOTO_DAVINCI]` — Fotografía del sistema Da Vinci, idealmente con el doctor.
- `[PLACEHOLDER_FOTÓGRAFO]`
- `[PLACEHOLDER_TELÉFONO]`
- `[PLACEHOLDER_WHATSAPP]`
- `[PLACEHOLDER_CORREO]`
- `[PLACEHOLDER_OFICINA_LAS_CONDES]`, `[PLACEHOLDER_HORARIO_LAS_CONDES]`
- `[PLACEHOLDER_OFICINA_INDISA]`, `[PLACEHOLDER_HORARIO_INDISA]`
- `[PLACEHOLDER_OFICINA_SAN_BORJA]`, `[PLACEHOLDER_HORARIO_SAN_BORJA]`
- `[PLACEHOLDER_RUT]`
- `[PLACEHOLDER_REGISTRO_SIS]`
- `[PLACEHOLDER_PUB_3]`, `[PLACEHOLDER_PUB_4]` — Publicaciones adicionales validadas con el doctor.
- `[PLACEHOLDER_HOSPITAL]` para el pie de foto del Da Vinci.
- `[PLACEHOLDER_FRASE_DOCTOR]` — Frase real del doctor para el pull-quote, no inventada.
- `[PLACEHOLDER_OG_IMAGE]` — Imagen para preview en redes sociales (1200x630px).

---

## 9. Checklist de verificación

Antes de entregar:

- [ ] La fotografía del hero es editorial real, no stock.
- [ ] El fondo dominante es `--cream` (#F5F1EA), no blanco frío.
- [ ] El navy `--navy` (#0F2A44) es profundo, no azul claro corporativo.
- [ ] El cobre `--copper` aparece como acento metálico en pequeños detalles, no como decoración masiva.
- [ ] El hero tiene foto del doctor ocupando 5/12 columnas a la derecha.
- [ ] La banda de cifras tiene fondo navy con gradiente sutil.
- [ ] La sección Da Vinci tiene fotografía grande (full-bleed o casi).
- [ ] No hay iconos de Lucide o similares en ninguna parte.
- [ ] No hay border-radius mayor a 2px.
- [ ] La tipografía serif (Fraunces o Lyon) aparece en titulares, no solo en logos.
- [ ] El pull-quote del doctor está en serif italic con comilla decorativa grande en cobre.
- [ ] El CTA final está sobre fondo navy, no sobre cream.
- [ ] El footer es navy-deep, denso, institucional.
- [ ] Hay JSON-LD de Physician para SEO.
- [ ] El sitio se siente como una página de Cleveland Clinic, no como una landing freelance.

---

## 10. Filosofía final

Esta página debe lograr una sola cosa: **que el paciente, después de cinco segundos en la home, decida agendar con este doctor antes de leer un párrafo completo.** La decisión se toma por gravedad visual, no por argumentación.

Para que eso pase, tres cosas tienen que estar perfectas:
1. La fotografía del doctor.
2. La paleta navy/cream/cobre ejecutada con disciplina.
3. La tipografía serif con autoridad institucional.

Si una de las tres falla, no hay landing. Si las tres están bien, no hace falta que el copy sea brillante — la página vende sola.

El paciente no debe pensar "qué linda página". Debe pensar **"este es el cirujano que quiero. ¿Cómo lo contacto?"**

Esa es toda la estrategia.
