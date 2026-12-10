# NEXUS 3D - AI Game Architect (Proyecto APK Completo)

Todo el proyecto ya está configurado con **React + Vite + Tailwind CSS + Capacitor Android + Modal de API Key integrado**.

## Opción A: Compilar el APK en la nube gratis (Sin instalar nada en tu PC)
1. Crea un repositorio nuevo en tu cuenta de **GitHub** y sube todos los archivos de esta carpeta.
2. Ve a la pestaña **Actions** de tu repositorio en GitHub.
3. Selecciona **"Compilar APK Android (NEXUS 3D)"** y haz clic en **Run workflow**.
4. Espera ~3 minutos y descarga el archivo **`NEXUS-3D-Architect-APK`** (dentro viene `app-debug.apk` listo para instalar en tu Android).

## Opción B: Compilar el APK con 1 clic en tu PC
- **En Windows:** Haz doble clic en `compilar-apk.bat` (requiere tener Node.js y Android SDK/Java 17 instalados).
- **En Linux/Mac:** Ejecuta `chmod +x compilar-apk.sh && ./compilar-apk.sh`.

## Uso en el teléfono
1. Instala `app-debug.apk` en tu Android.
2. Abre la app y toca el **botón amarillo con el ícono de llave** arriba a la derecha para pegar tu API Key gratuita de Google AI Studio.
