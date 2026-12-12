# Reputix — auditoría visual y traspaso de diseño
**Fecha:** 2026-12-11  
**Alcance:** revisión de `main`, propuesta visual #51 y preparación móvil #48. Documento de especificación; no modifica la interfaz ejecutable.

## Dirección visual
- Base negra/azul noche; azul eléctrico como acento de acción y foco, no como decoración constante.
- Texto principal blanco frío y secundario azul grisáceo con contraste suficiente.
- Bordes finos azul medio; resplandores limitados a CTA, foco y elementos de marca.
- Mantener marca y lenguaje visual; no introducir una segunda paleta.

## Hallazgos comprobados
1. `styles.css` usa variables raíz (`--bg`, `--panel`, `--border`, `--blue`, `--light`, `--muted`) y Arial. La base cromática es reconocible, pero hay bloques CSS añadidos sucesivamente; conviene consolidar tokens en una iteración posterior, no reescribir estilos ahora.
2. La portada tiene breakpoints 900/540 px y componentes con scroll horizontal/scroll-snap. La navegación se comprime en móvil; validar controles en 320–390 px, sobre todo idioma y accesos de cuenta.
3. El botón flotante Reputix AI tiene un pulso continuo en CSS inline de `index.html`. La propuesta #51 incorpora `prefers-reduced-motion: reduce` global; conservarlo como requisito.
4. La propuesta #51 añade foco visible, hover contenido y sección «Cómo funciona» bilingüe de cuatro tarjetas; la cuadrícula pasa a 4, 2 y 1 columnas según viewport.
5. La portada mezcla estilos/scripts inline y externos. Evitar más CSS inline; preferir tokens y bloques de componentes delimitados.

## Recomendaciones priorizadas
### P0 — antes de integrar
- Revisar capturas escritorio ES/EN y móvil ES del artefacto `reputix-design-preview`, workflow #616.
- Probar en Android y iPhone reales: selector de idioma, búsqueda, scroll de tarjetas, formularios, modal AI, teclado virtual y safe areas.
- Confirmar que el botón flotante no tape CTA/campos y probar zoom de texto del sistema.
- Mantener contraste AA para texto normal y foco visible que no dependa solo del resplandor azul.

### P1 — siguiente iteración
- Consolidar colores, radios, sombras, espaciado y tipografía en tokens CSS y documentar su uso.
- Definir estados coherentes de carga, vacío, error, éxito, deshabilitado y foco en búsqueda, formularios, tarjetas y acciones.
- Mantener áreas táctiles de 44–48 px y separación suficiente en pantallas estrechas.
- Conservar Arial por ahora para evitar descargas; evaluar otra fuente solo con pruebas de legibilidad y rendimiento.
- Limitar transiciones a color/sombra/transformación breve; suprimirlas con reduced-motion.

### P2 — Android/iPhone
- La base Capacitor del PR #48 es un contenedor compartido, no una interfaz nativa terminada. Revisar safe areas, teclado, navegación atrás, permisos y enlaces externos.
- Mantener el mismo sistema visual web/móvil; reservar ajustes nativos para navegación y comportamiento del sistema.
- Solicitar permisos solo cuando una función concreta los necesite y explicar el motivo.

## Validación y evidencia
- PR #51: workflows #615 y #616 concluyeron correctamente. Pasaron contratos de diseño, reduced-motion, generación de perfiles aprobados y Playwright browser smoke.
- Workflow #616 generó `reputix-design-preview`; GitHub indica expiración 2026-12-18.
- #51 cubre Playwright en escritorio 1365 px, tablet 800 px y móvil 390 px, con ES/EN. Es QA automatizado, no reemplaza pruebas físicas.
- PR #48: workflows de bundle móvil, APK Android debug y browser QA para su commit concluyeron correctamente. APK debug no equivale a paquete firmado listo para Google Play; iOS y dispositivos reales siguen pendientes.
- No se inspeccionaron físicamente dispositivos ni se descargaron/visualizaron las capturas en este turno.

## Traspaso
**Programación**
- Mantener #51 separado hasta revisión humana; no duplicar sus cambios visuales.
- Integrar primero diseño/reduced-motion tras aprobación y continuar con QA físico; no mezclar con secretos, pagos o configuración productiva.
- Para #48, preparar matriz de QA Android/iOS antes de distribuir.

**Marketing**
- Usar «Cómo funciona» para explicar el producto, sin prometer resultados ni usar métricas no verificadas.
- Alinear significado ES/EN y asegurar que CTA/tono coincidan con la experiencia real.
- No publicar creatividades ni campañas sin revisión de marca y producto.

## Límites
No se modificó `main`, no se fusionó ni desplegó PR, no se publicó contenido y no se tocaron Supabase, Stripe, DNS, datos, credenciales, secretos, cuentas ni configuración de producción. Documento de revisión para el siguiente turno.
