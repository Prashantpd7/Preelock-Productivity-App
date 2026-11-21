# Preelock Landing Page & Download Hub

Official high-converting landing page, multi-platform download center, and founder contact hub for **Preelock** — the local-first focus, productivity, and screen time desktop app for macOS & Windows.

Designed with an indie-hacker aesthetic inspired by Screen Forge, themed in Preelock's signature obsidian black (`#101211`) and vibrant matcha green (`#c3ed9b`) brand colors.

---

## 🚀 Key Features of the Landing Page

1. **Screen Forge-Style Hero & OS Detection:**
   - Bold, high-converting typography & value proposition.
   - Dynamic OS detection badge (Apple Silicon arm64, Intel x86_64, Windows 10/11).
   - High-contrast download CTA pill.
   - macOS application showcase window mockup with interactive feature tabs.

2. **Video & Media Showcase Section:**
   - Dedicated interactive walkthrough slot prepared for embedding product demos, MP4 video files, YouTube tours, or Loom videos.

3. **Dedicated Downloads Hub (`/#/download`):**
   - **macOS Apple Silicon (ARM64):** M1 / M2 / M3 / M4 native `.dmg`.
   - **macOS Intel (x86_64):** Intel-based Mac `.dmg`.
   - **Windows 10 / 11 (64-bit):** Standalone `.exe` installer.
   - **Chrome Web Store Extension:** Direct link and offline `.zip` for Preelock Focus.
   - **Microsoft Store App:** Direct link to Store ID `9NCZGZM843N5` (MSIX).
   - SHA-256 verification hashes, file sizes, and step-by-step installation guides (Gatekeeper, Task Scheduler, Extension pairing).

4. **Direct Founder Contact Page (`/#/contact`):**
   - Direct message form with real-time validation, category selection, and `mailto:` integration.
   - Founder profile card with direct email, response time indicator, and GitHub repository links.

---

## 🛠 Tech Stack

- **Framework:** React 19 + TypeScript
- **Bundler & Dev Server:** Vite 6
- **Styling:** Tailwind CSS v4 + Custom Preelock Theme (`src/index.css`)
- **Icons:** Lucide React + Custom Brand SVGs (Apple, Windows, Chrome, GitHub)
- **Deployment Ready:** Zero backend required; 100% static asset output in `dist/`.

---

## 💻 Getting Started

### Prerequisites

- Node.js >= 20.0.0
- npm >= 9.0.0

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` (or the port shown in your terminal).

### Production Build

```bash
npm run build
```

The optimized static files will be generated in `dist/`.

### Preview Build

```bash
npm run preview
```

---

## 🎨 Brand Colors

- **Background:** `#101211`
- **Cards / Panels:** `#191c1a`
- **Sidebar / Deep Dark:** `#141715`
- **Borders:** `#2b302c`
- **Text Primary:** `#e8ece8`
- **Text Muted:** `#9ba69e`
- **Accent (Matcha Green):** `#c3ed9b`
- **Accent Hover:** `#b2e485`
- **Accent Dark (Button text):** `#172213`

---

## 📹 How to Add Your Video or Images

When you are ready to add your video or product screenshots:
1. **Video Walkthrough:** Open `src/pages/HomePage.tsx` at line ~280 (Section 3: `VIDEO / MEDIA SHOWCASE SECTION`). Replace the placeholder modal or player container with an `<iframe>` (e.g. YouTube / Loom) or a native HTML5 `<video src="/assets/your-video.mp4" controls />`.
2. **Screenshots:** Add your images into `public/assets/` and update the references in `src/pages/HomePage.tsx` or `src/pages/DownloadPage.tsx`.

---

## 📬 How to Update Founder Details

In `src/pages/ContactPage.tsx`:
- Update `founder@preelock.com` to your personal or work email.
- Update social links (GitHub, Twitter/X, Discord) as desired.

---

## 📄 License

Open-source under the MIT License.
