#!/bin/bash
# Construye y firma Ignar.apk sin Gradle. Uso: bash android/build.sh
set -e; cd "$(dirname "$0")"
# La clave de firma y su contraseña (firma.local: KS_PASS=...) no se publican
[ -f firma.local ] && . ./firma.local; : "${KS_PASS:?Crea android/firma.local con KS_PASS=una-contraseña}"
SDK="$LOCALAPPDATA/Android/Sdk"; BT="$SDK/build-tools/35.0.0"; J="$SDK/platforms/android-35/android.jar"; export JAVA_HOME="C:/Program Files/Android/Android Studio/jbr"; export PATH="/c/Program Files/Android/Android Studio/jbr/bin:$PATH"
rm -rf build; mkdir -p build/classes build/pack/assets; cp -r ../www build/pack/assets/www
"$BT/aapt2" compile --dir res -o build/res.zip
"$BT/aapt2" link -o build/base.apk -I "$J" --manifest AndroidManifest.xml build/res.zip
javac -encoding UTF-8 --release 8 -Xlint:-options -cp "$J" -d build/classes src/com/ignar/game/MainActivity.java
(cd build/classes && jar cf ../classes.jar .)
java -cp "$BT/lib/d8.jar" com.android.tools.r8.D8 --min-api 26 --lib "$J" --output build build/classes.jar
# los assets se añaden aquí y no con aapt2 -A: en Windows guarda las rutas con '\\' y Android no las encuentra
mv build/classes.dex build/pack/; (cd build/pack && jar uf0 ../base.apk classes.dex assets)
"$BT/zipalign" -f 4 build/base.apk build/aligned.apk
[ -f ignar.keystore ] || keytool -genkeypair -keystore ignar.keystore -alias ignar -keyalg RSA -keysize 2048 -validity 20000 -storepass "$KS_PASS" -keypass "$KS_PASS" -dname "CN=Ignar"
java -jar "$BT/lib/apksigner.jar" sign --ks ignar.keystore --ks-pass "pass:$KS_PASS" --out ../Ignar.apk build/aligned.apk
java -jar "$BT/lib/apksigner.jar" verify --print-certs ../Ignar.apk | head -1; ls -la ../Ignar.apk
