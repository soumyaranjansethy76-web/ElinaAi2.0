# Elena AI Assistant (for Xiaomi Pad 7)

An improved Android build based on [OpenUltron](https://github.com/codeWithNitish01/OpenUltron), rebranded as **Elena AI Assistant** — a warm, intelligent **female AI assistant** tuned for the **Xiaomi Pad 7** (aarch64 / HyperOS / split-screen ready).

## What's Changed from OpenUltron
- **Rebranded to Elena AI Assistant:** App name, package ID (`com.elena.assistant`), Android strings, Pilot accessibility service label, and speech recognition biasing strings.
- **Female AI Persona & Voice:** Updated both on-device and cloud system prompts to Elena's female persona, and defaulted TTS voice to `bf_emma` (female) so Android TTS automatically picks a female voice.
- **Xiaomi Pad 7 Support:** Enabled `android:resizeableActivity="true"` for HyperOS split-screen and floating window support, and targeted `aarch64` builds for the Snapdragon 7+ Gen 3.
- **Automated Cloud APK Build:** Built automatically via GitHub Actions (no PC required).

## Download the APK
1. Open the **Actions** tab in this GitHub repository.
2. Click the latest **Build Elena Android APK** workflow run.
3. Download **`Elena-AI-Assistant-APK`** from the **Artifacts** section.
4. Unzip and install the APK on your Xiaomi Pad 7.

## License
See [LICENSE](LICENSE).
