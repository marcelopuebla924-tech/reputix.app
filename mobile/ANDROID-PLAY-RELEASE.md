# Reputix — preparación de publicación Android en Google Play

## Estado y alcance

- La aplicación Android ya se instaló y se probó en un teléfono Motorola.
- El flujo de APK debug es independiente del flujo de publicación.
- El workflow `.github/workflows/android-release-aab.yml` prepara un AAB firmado, pero solo se ejecuta manualmente.
- No publica automáticamente en Google Play ni modifica producción.
- El PR móvil sigue aislado en la rama `mobile/capacitor-foundation-20261210`.

## Firma: conservar una sola clave de carga

La clave de carga es crítica. Guarde una copia cifrada y segura fuera del repositorio. No la envíe por chat, no la suba a GitHub como archivo y no la pierda. Si se pierde, la recuperación puede requerir un proceso con Google Play.

En un equipo confiable con Java/keytool, genere la clave una sola vez. Sustituya los valores de ejemplo y elija una contraseña fuerte:

```bash
keytool -genkeypair -v \
  -keystore reputix-upload-key.jks \
  -alias reputix-upload \
  -keyalg RSA -keysize 2048 -validity 10000
```

Responda las preguntas de identidad que muestra keytool. No comparta el archivo ni las contraseñas. Haga una copia de seguridad cifrada.

## Configurar GitHub Actions

En el repositorio de GitHub, abra Settings → Secrets and variables → Actions → New repository secret y cree estos cuatro secretos:

| Nombre del secreto | Valor |
|---|---|
| `RELEASE_KEYSTORE_BASE64` | Contenido Base64 del archivo JKS |
| `RELEASE_STORE_PASSWORD` | Contraseña del keystore |
| `RELEASE_KEY_ALIAS` | `reputix-upload` (o el alias elegido) |
| `RELEASE_KEY_PASSWORD` | Contraseña de la clave |

Para obtener el Base64 en macOS/Linux: `base64 -w 0 reputix-upload-key.jks` (en macOS, use `base64 reputix-upload-key.jks | tr -d '\\n'`). Copie el resultado directamente en el secreto, no en un archivo del repositorio.

Nunca cree secretos con valores de ejemplo. Nunca publique contraseñas o el contenido Base64 en incidencias, commits, registros o chats.

## Generar el AAB

Una vez configurados y verificados los cuatro secretos:

1. Abra GitHub → Actions → Build Reputix signed Android App Bundle.
2. Seleccione Run workflow sobre la rama móvil de trabajo.
3. Si termina correctamente, descargue el artefacto `reputix-android-play-aab`.
4. Mantenga el AAB como artefacto de entrega; no lo confunda con el APK debug.

El workflow verifica la firma y conserva el artefacto por 7 días. No sube nada a Google Play.

## Antes de enviar a Google Play

Todavía hay que completar la cuenta de Play Console, ficha de tienda, icono y capturas, política de privacidad pública, formulario Data safety, clasificación de contenido, público objetivo, permisos y pruebas requeridas por Google. Revisar también los requisitos vigentes de nivel de API y de pruebas de cuentas personales nuevas.

No enviar a producción hasta que el propietario lo autorice expresamente.
