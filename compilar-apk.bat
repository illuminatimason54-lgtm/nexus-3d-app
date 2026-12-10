@echo off
echo === Instalando dependencias de NEXUS 3D Architect ===
call npm install

echo === Compilando aplicacion web ===
call npm run build

echo === Agregando plataforma Android con Capacitor ===
if not exist "android" (
  call npx cap add android
)
call npx cap sync android

echo === Compilando APK ===
cd android
call gradlew.bat assembleDebug

echo ==========================================
echo ¡LISTO! Tu APK esta en:
echo android\app\build\outputs\apk\debug\app-debug.apk
echo ==========================================
pause
