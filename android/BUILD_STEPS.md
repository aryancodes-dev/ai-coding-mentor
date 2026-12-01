# AI Coding Mentor — Android (APK) build steps

App: **AI Coding Mentor** v2.0.0 · Package (appId): `dev.aryancodes.aicodingmentor`
Built with **Capacitor 7.6.11**. The app loads the local PWA files (the 18
HTML pages in this folder) inside a native Android shell, so it works as an
installed app. All API calls go to the Render backend URL in `js/config.js`
— the app already has the `INTERNET` permission in
`android/app/src/main/AndroidManifest.xml`.

> No `.apk` file is included in this delivery. The APK is produced by the
> build below — it was **not** built in the sandbox because Gradle could not
> run there (see "Why no APK was built in the sandbox" at the bottom).
> Follow these steps on your own computer (or in Android Studio) and the
> APK appears in about 2–5 minutes.

## 1. Install the tools (once)

| Tool | What you need |
|---|---|
| Node.js | 18 or newer (20 LTS recommended) — https://nodejs.org |
| Java (JDK) | 17 or 21 — https://adoptium.net (Temurin 21 works) |
| Android SDK | API level **35** platform + **34** platform, build-tools **34.0.0**, platform-tools. Easiest: install **Android Studio** (https://developer.android.com/studio) and let its SDK Manager install them. Or use the command-line tools (`sdkmanager "platform-tools" "platforms;android-34" "platforms;android-35" "build-tools;34.0.0"`). |
| Android phone | For installing the APK (optional — you can also use an emulator in Android Studio). |

Set the `ANDROID_HOME` environment variable to your SDK folder, e.g.:

- Windows (PowerShell): `$env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk"`
- macOS/Linux: `export ANDROID_HOME=$HOME/Android/Sdk` (or wherever your SDK is)

Check the tools are found:

```
node --version
java -version
```

## 2. Install the Capacitor packages (once, in the project root)

From **this folder** (the project root, where `index.html` and
`capacitor.config.json` live):

```
npm install @capacitor/cli@7 @capacitor/core@7 @capacitor/android@7
```

This creates `node_modules/` in the project root. **Do not zip or upload
`node_modules/`** — it is only needed on the build machine. (It is already
excluded by the `.gitignore` files.)

## 3. Copy the web files into the Android project

> ⚠️ Do **not** run plain `npx cap sync android` here. This project uses
> `webDir: "."` (the project root IS the web root), so a plain sync would
> also copy `backend/` (including its `node_modules`, ~23 MB) and the
> `android/` folder itself into the APK. Use the script below instead —
> it copies only the web files.

From the project root:

```
bash android/sync-web.sh
```

That copies every web file (HTML, CSS, JS, data, assets, manifest,
service worker) into `android/app/src/main/assets/public/` and refreshes
`android/app/src/main/assets/capacitor.config.json`. Run it again every
time you change a web file and want a fresh APK.

(Windows: run it from Git Bash, or copy the files by hand — same folders,
same exclusions: skip `backend/`, `android/`, `node_modules/`.)

## 4. Build the debug APK

```
cd android
./gradlew assembleDebug
```

- Windows: `gradlew.bat assembleDebug`
- The first run downloads Gradle 8.11.1 and the Android libraries — needs
  internet, takes a few minutes. Later builds are faster.
- If you open the project in Android Studio instead, use
  **Build → Build App Bundle(s) / APK(s) → Build APK(s)**.

## 5. Where the APK appears

```
android/app/build/outputs/apk/debug/app-debug.apk
```

That is the file to install and test. (File name is always
`app-debug.apk`; the version inside is 2.0.0, package
`dev.aryancodes.aicodingmentor`.)

## 6. Install it on your phone

**Option A — USB + adb (easiest):**

```
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
```

(Enable USB debugging on the phone first: Settings → About phone → tap
"Build number" 7 times, then Developer options → USB debugging.)

**Option B — copy the file:** send `app-debug.apk` to the phone
(WhatsApp, Drive, USB cable), tap it on the phone, allow
"Install unknown apps" when asked, then Install.

The app icon will be "AI Coding Mentor". It opens straight to the PWA
home page (`index.html`). First launch needs internet for the backend
(login, AI mentor); the lessons and pages themselves are bundled and
work offline.

## 7. Publishing to Google Play (when you are ready)

A debug APK **cannot** go on Google Play. For the store you need:

1. **Your own Google Play developer account** — $25 one-time fee, paid by
   you at https://play.google.com/console. **You** create the account and
   **you** press Publish; nobody else can publish for you.
2. A **signed release build**:
   - Create a signing key once (keep the file and its passwords safe —
     losing the key means you can never update the app):
     `keytool -genkey -v -keystore ai-coding-mentor.keystore -alias aicodingmentor -keyalg RSA -keysize 2048 -validity 10000`
   - Put the key details in `android/key.properties` (never commit this
     file) and build:
     `cd android && ./gradlew bundleRelease`
   - Upload the resulting `.aab` file
     (`android/app/build/outputs/bundle/release/app-release.aab`) in the
     Play Console.
3. The app's Play listing name, icon and screenshots come from this
   project (`assets/icon-512.png` is the 512 px store icon).

## Files in this Android project

```
capacitor.config.json            App id, name, webDir ("."), theme colour
android/
  BUILD_STEPS.md                 This file
  sync-web.sh                    Copies web files into the APK assets (step 3)
  gradlew / gradlew.bat          Gradle wrapper (downloads Gradle 8.11.1)
  build.gradle                   Android Gradle plugin 8.7.2, SDK 35
  settings.gradle                App + Capacitor modules
  variables.gradle               compileSdk 35, targetSdk 35, minSdk 23
  gradle.properties              Gradle settings
  app/
    build.gradle                 applicationId, versionCode 1, versionName 2.0.0
    src/main/AndroidManifest.xml Launcher activity + INTERNET permission
    src/main/java/dev/aryancodes/aicodingmentor/MainActivity.java
    src/main/assets/public/      The bundled PWA files (generated by sync-web.sh)
    src/main/assets/capacitor.config.json   (generated by sync-web.sh)
    src/main/res/                App icon + splash screen (from assets/icon-*.png)
```

Android version support: Android 6.0 (Marshmallow, API 23) and newer.
Target SDK 35 (Android 15).

## Why no APK was built in the sandbox

The Android SDK (platforms 34 + 35, build-tools 34.0.0) and Gradle 8.11.1
were installed in the sandbox and the project was fully configured, but
the build itself could not run: **Gradle needs its launcher process to
talk to its build daemon over a loopback TCP connection (127.0.0.1), and
this sandbox blocks TCP connections from Java processes** — every Java
socket connect is intercepted with "Other TCP connections is turned off
for this assistant … switch other_tcp from Deny to Ask" (verified with a
minimal Java client/server test; the same test in Python works). The
daemon starts, but the launcher can never reach it, so every
`./gradlew assembleDebug` fails with
"Could not receive a message from the daemon". This is a sandbox
permission, not a problem with the project: on any normal computer the
exact commands in steps 2–4 build the APK. Nothing was faked — no APK
file exists until those steps are run on a machine where Gradle can run.
