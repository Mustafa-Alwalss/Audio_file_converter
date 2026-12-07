> 🌐 **العربية** — [اقرأ هذا الدليل بالعربية](README.ar.md)

# Audio Converter

A full-stack web app that converts audio files between **aac, mp3, ogg and wav**. It is bilingual (English and Arabic with RTL support), dark-themed and responsive.

- **Front-end:** React + TypeScript + Tailwind CSS
- **Back-end:** Node.js + Express with `fluent-ffmpeg`

![Empty state](images/en/1.png)

## How it works

1. Add a file — **drag & drop** or click to browse on desktop, **tap** on mobile.
2. The file is validated **before anything is uploaded**:
   - **Format** — only `aac`, `mp3`, `ogg` and `wav` are accepted.
   - **Real audio** — the file's **signature (magic bytes)** is checked, so a renamed fake file (`audio.txt` renamed to `audio.mp3`) is rejected.
   - **Size** — files larger than **10 MB** are rejected.
3. Pick the target format. The option matching the current file is disabled.
4. Click **Convert** and the converted file downloads automatically.

![File selected and ready to convert](images/en/2.png)

## Feedback and error handling

- **Converting** — the button shows a spinner and an indeterminate progress bar.
- **Success** — a green banner confirms the download started.
- **Errors** — a popup explains the exact problem: unsupported format, not a real audio file, file too large, a failed conversion, or a server connection problem.

![Error popup](images/en/3.png)

## Usage

Install dependencies and run each part in dev mode:

```bash
cd audio_file_converter && npm install && npm run dev
cd backend && npm install && npm run dev
```
