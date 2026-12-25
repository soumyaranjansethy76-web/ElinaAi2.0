# Elena AI Assistant (for Xiaomi Pad 7)

An improved Android build based on [OpenUltron](https://github.com/codeWithNitish01/OpenUltron), rebranded as **Elena AI Assistant** — a warm, intelligent **female AI assistant** optimized for the **Xiaomi Pad 7** (`arm64-v8a` / HyperOS / split-screen & landscape ready).

## Download & Install on Xiaomi Pad 7 (No PC Needed)
1. Open the [**Releases**](https://github.com/soumyaranjansethy76-web/ElinaAi2.0/releases/latest) page on your Xiaomi Pad 7.
2. Download **`Elena-AI-Assistant-1.0.6-arm64.apk`**.
3. Tap the downloaded APK to install (allow "Install unknown apps" for your browser if prompted).
4. (Alternative) You can also download the APK from the **Actions → Build Elena Android APK → Artifacts** tab.

## What Was Improved & Fixed
- **Elena Female AI Persona & Voice:**
  - App name, package ID (`com.elena.assistant`), Android strings, Pilot accessibility service (`Elena Pilot`), speech recognizer biasing (`Elena`, `Elina`), and HUD UI all rebranded to Elena.
  - Fixed the few-shot persona prompt in [`UltronPage.tsx`](frontend/src/pages/UltronPage.tsx) that previously forced the LLM to answer as "Ultron".
  - Fixed `cleanForSpeech()` so leaked model names (`Nemotron`, `Ultron`) are normalized to `Elena`.
  - Defaulted TTS voice to `bf_emma` (female) in both frontend and Kotlin (`VoicePlugin.kt`), softened the fallback female pitch (`1.14f`), updated browser voice picker to prefer natural female voices, and expanded `VoiceRules.kt` speaker detection.
  - Wake words, instant commands, routines, memory, teach tasks, camera, and look commands all recognize `"Elena"` and `"Elina"` (as well as `"on my tablet"` / `"on my pad"`).
- **Xiaomi Pad 7 & Tablet Optimizations:**
  - Responsive tablet layouts for HUD, dock, idea chips, bottom sheets, and setup screens (centered `max-width` on 720px+ screens and landscape tuning for the 3:2 display).
  - Enabled `android:resizeableActivity="true"` for HyperOS split-screen and floating window support.
  - Dynamic Pilot overlay bar width resizing on orientation and split-screen changes (`PilotService.kt`).
  - Camera fallback from `exact` to `ideal` `facingMode` in `PhoneVision.tsx` to avoid `OverconstrainedError` in tablet WebView.
  - Graceful handling when placing calls on Wi-Fi tablets without a phone dialer app (`CommandPlugin.kt`), plus fallback to main Settings on HyperOS intents.
- **Android Bug Fixes:**
  - Fixed `DownloadManager.COLUMN_LOCAL_URI` null/content-URI crash risk and overwrite rename bug in `BrainPlugin.kt` (offline Gemma download).
  - Added `destroyed` lifecycle guard in `VoicePlugin.kt` to prevent recreating `SpeechRecognizer` after `onDestroy()`, cleared `sentences` map on `stop()`, and wrapped `Base64.decode` in `try/catch` for QR scanning.
  - Expanded native cloud host allowlist (`BrainPlugin.kt` + `brain.ts`) to include `api.openai.com` so WebView CORS doesn't break OpenAI streaming.
  - Fixed `tryKey()` in `brain.ts` to use `errorText(e)` for Tauri plugin rejections.
  - Updated self-updater (`UpdatePlugin.kt` + `update.ts`) to point to this repository's GitHub Releases and fixed the boolean negation bug on APK overwrite rename.
- **Automated Cloud APK Build:**
  - Fixed GitHub Actions `EBADENGINE` failure by installing `npm@11.19.0` (matching upstream OpenUltron).
  - Automatically matches `compileSdk`/`targetSdk` to the installed Android platform (37/36/35).
  - Publishes both an Actions Artifact and a direct GitHub Release APK.

## License & Credits
Based on [OpenUltron](https://github.com/codeWithNitish01/OpenUltron) (see [LICENSE](LICENSE) and [android/CREDITS.md](android/CREDITS.md)).
