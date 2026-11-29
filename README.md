# NoriMori · Nohelia

Mini web tipo portafolio/CV. HTML + CSS puro, sin build.

- `index.html` → Home
- `sobre-mi/index.html` → Sobre mí (dirección: `/sobre-mi/`; `sobre-mi.html` solo redirige, por los enlaces viejos)
- `proyectos/index.html` → Proyectos (4 tarjetas)
- `proyectos/branding|ilustracion|arte|editorial/index.html` → cada portafolio, láminas en `assets/img/proyectos/<nombre>/NN.webp` (salen de los PDF)
- `contacto/index.html` → Contacto (correo, ubicación y redes; sin formulario)
- `css/styles.css` → todos los estilos (en escritorio replica el diseño de 1440px)
- `js/main.js` → menú hamburguesa en celular

## Pendientes
- [x] Ilustración del hero: en `index.html`, cambiar el `<span>Ilustración</span>` por un `<img>`.
- [ ] Link de Facebook (footer de las 2 páginas). Instagram y WhatsApp ya están.
- [x] Páginas de Proyectos y Contacto.
- [ ] Conectar el formulario de Contacto a Google Forms: pegar el enlace `/formResponse` en `data-google-form` y los `entry.…` de cada pregunta en `data-entry` (`contacto/index.html`).

## Publicar gratis en GitHub Pages (con tu cuenta)
1. Entrá a GitHub y creá un repositorio **público** nuevo (botón **New**).
   - Si le ponés de nombre `TU-USUARIO.github.io`, la página queda en `https://TU-USUARIO.github.io/`.
   - Si le ponés otro nombre (ej. `norimori`), queda en `https://TU-USUARIO.github.io/norimori/`.
2. En el repo nuevo: **Add file → Upload files**, arrastrá **todo el contenido** de esta carpeta
   (que `index.html` quede en la raíz, no dentro de otra carpeta) y dale **Commit changes**.
3. **Settings → Pages** → en *Source* elegí **Deploy from a branch**, rama `main`, carpeta `/ (root)` → **Save**.
4. Esperá 1 o 2 minutos y recargá esa misma pantalla: arriba aparece el link de la página.

Para cambiar algo después: abrís el archivo en GitHub, el lapicito para editar, guardás, y en un minuto se actualiza.
