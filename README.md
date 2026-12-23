# eSijil — Laman Web Rasmi (Ultimate Edition)

Website statik dwibahasa BM/English untuk GitHub Pages. Tiada framework atau build step diperlukan.

## Cara kemas kini GitHub Pages
1. Extract ZIP ini.
2. Buka folder `eSijil-Website`.
3. Upload kandungan folder tersebut ke root repositori `esijil-website` (pastikan `index.html` berada di root).
4. Pastikan folder `assets` dan `assets/logo.svg` turut dimuat naik.
5. Commit changes dan tunggu GitHub Pages selesai deploy.
6. Buka `https://m-12614783.github.io/esijil-website/` dan tekan Ctrl+F5.

## Ciri dalam Ultimate Edition
- BM/English language switch.
- Light/dark theme (pilihan disimpan pada browser).
- Scroll progress dan back-to-top.
- Scroll reveal dan stagger animation.
- Magnetic buttons, ripple, 3D tilt demo.
- Interactive progress demo dan toast notification.
- Search ciri, FAQ dan pautan bantuan.
- Share website (Web Share API atau salin pautan).
- Changelog / timeline.
- Reduced-motion control dan sokongan `prefers-reduced-motion`.
- Responsive layout untuk telefon dan desktop.

## Perkara penting
- Demo pada bahagian Interactive Experience ialah contoh interaksi website, bukan data sebenar aplikasi.
- Ciri produk yang belum tersedia dalam APK hendaklah dianggap sebagai perancangan.
- Butang muat turun masih menuju GitHub Releases. APK sebenar perlu dimuat naik ke Releases.
- Carian hanya mencari kandungan yang terdapat pada halaman ini.
- Kongsi website menggunakan fungsi share browser atau clipboard; tiada backend.
- Tiada analitik, akaun pengguna, borang backend, atau pangkalan data dalam versi statik ini.

## Struktur
```text
eSijil-Website/
├── index.html
├── styles.css
├── script.js
├── README.md
└── assets/
    └── logo.svg
```

## Inspiration reviewed (23 December 2026)
These sites were reviewed for interaction ideas; their code, branding, and proprietary assets are not copied.
- [Kinetics by Colorion](https://kinetics.colorion.co/) — 162 motion patterns, CSS examples and selected React examples.
- [Forma UI](https://forma-ui-mocha.vercel.app/) — interactive component ideas such as stacked notifications, hold-to-confirm, animated charts and optional sound controls. The project page was surfaced through its creator's public announcement (133 free components at review time).
- [Earshot](https://github.com/Leonxlnx/earshot) — sound-design tooling, not a drop-in website component library; no generated sound assets are bundled here.
- [Concat](https://github.com/jub0t/concat) — keyframe, effect and transition concepts from a video editor; its application code is not included in this static website.
- [Design Spells](https://designspells.com/) — interaction, motion, confetti, transition and easter-egg inspiration (358 indexed examples surfaced at review time).

## Validation performed
- JavaScript syntax check with Node.js (`node --check`).
- DOM smoke harness executed initialization and the language, theme, progress, toast, card, reduced-motion, mobile-menu and search handlers.
- HTML structure check for duplicate IDs, local image references and in-page anchor targets.
- ZIP contents and logo path verified.

A full visual test against the live GitHub Pages deployment has not been performed from this environment. Recheck the live page after committing the files.
