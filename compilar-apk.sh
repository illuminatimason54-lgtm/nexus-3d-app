#!/bin/bash
set -e
echo "=== Instalando dependencias de NEXUS 3D Architect ==="
npm install

echo "=== Compilando aplicacion web ==="
npm run build

echo "=== Agregando plataforma Android con Capacitor ==="
if [ ! -d "android" ]; then
  npx cap add android
fi
npx cap sync android

echo "=== Compilando APK ==="
cd android
chmod +x gradlew
./gradlew assembleDebug

echo "=========================================="
echo "¡LISTO! Tu APK esta en:"
echo "android/app/build/outputs/apk/debug/app-debug.apk"
echo "=========================================="
