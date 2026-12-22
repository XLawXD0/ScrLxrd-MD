# 🤖 ScrLxrd-MD

WhatsApp multi-device bot built from scratch on top of [scrlxrd-baileys](https://github.com/XLawXD0/scrlxrd-baileys) — native buttons, AI icon, custom pairing codes, modular plugins, and **all features powered by the ScrLxrd restapi**.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Node.js](https://img.shields.io/badge/Node.js-%3E%3D20-339933)
![Base](https://img.shields.io/badge/base-scrlxrd--baileys-0A7EA4)
![Branch](https://img.shields.io/badge/branch-main-orange)

---

## 🚀 Steps to Deploy Bot

### Step 1: Fork the Repository

Fork [ScrLxrd-MD](https://github.com/XLawXD0/ScrLxrd-MD) to your GitHub account, then pick your branch:

- **`main`** — Baileys version ([scrlxrd-baileys](https://github.com/XLawXD0/scrlxrd-baileys))
- **`zapo`** — zapo version ([scrlxrd-zapo](https://github.com/XLawXD0/scrlxrd-zapo))

### Step 2: Get Pair Code

Set `global.pairingNumber` (and optionally `global.pairingCode`) in `config.js`, run the bot, and enter the pairing code in WhatsApp → Linked Devices → Link with phone number. Leave `PAIRING_NUMBER` empty to scan a QR code instead.

### Step 3: Deploy Now

Deploy on any VPS / panel that runs Node.js ≥ 20:

```bash
git clone -b main https://github.com/XLawXD0/ScrLxrd-MD.git
cd ScrLxrd-MD
npm install
# edit config.js: global.owner, global.pairingNumber, global.APIs.scrlxrd
npm start
```

---

## ⚙️ Features

- **Native buttons** — quick-reply and CTA buttons in menus (mod feature of scrlxrd-baileys)
- **AI icon** on bot replies
- **Custom pairing codes** — set your own 8-character code
- **Modular plugins** — drop a file in `plugins/<kategori>/`, it loads automatically
- **Full restapi powered** — downloader, search, and AI commands all call the ScrLxrd restapi through one central client (`lib/restapi.js`)
- **One-place restapi domain** — change `global.APIs.scrlxrd` in `config.js` and every plugin follows, no per-plugin edits
- **Persistent session** — multi-file auth state di `session/`, pair once and stay logged in
- **Public / self mode**, owner-only commands, per-user cooldown

### Commands

| Command | Description |
|---|---|
| `.menu` | Show the menu with native buttons |
| `.ping` | Check bot response speed |
| `.info` | Bot information |
| `.owner` | Owner contact (CTA button) |
| `.ai <text>` | Ask AI via restapi (`/ai/gpt`) |
| `.ytmp4 <url>` | Download YouTube video via restapi |
| `.tiktok <url>` | Download TikTok via restapi |
| `.ytsearch <query>` | Search YouTube via restapi |

---

## 📖 About

ScrLxrd-MD is a lightweight WhatsApp multi-device bot. The WhatsApp connection uses scrlxrd-baileys (a fork of Baileys with extra features not in upstream), while feature commands (downloader / search / AI) are served by the ScrLxrd restapi, so the bot stays small and features update server-side.

---

## 🛠️ Setup & Installation

### Prerequisites

- Node.js ≥ 20
- Git

### Step-by-Step Setup

1. **Clone the repository** (branch `main` shown; use `main` for Baileys):

   ```bash
   git clone -b main https://github.com/XLawXD0/ScrLxrd-MD.git
   cd ScrLxrd-MD
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Configure** — edit `config.js` / `settings.js`:

   ```env
   BOT_NAME=ScrLxrd-MD
   PREFIX=.
   OWNER=6281234567890
   PAIRING_NUMBER=6281234567890
   PAIRING_CODE=SCRLXRD1
   MODE=public
   AI_ICON=true
   # Domain restapi — ganti di sini saja, semua plugin ikut
   global.APIs = { scrlxrd: 'https://api.scrlxrd.pp.ua' }
   RESTAPI_API_KEY=
   ```

4. **Run the bot:**

   ```bash
   npm start
   ```

5. **Link WhatsApp** — enter the pairing code, or scan the QR code via Linked Devices.

### Restapi configuration

Every plugin calls the restapi through `lib/restapi.js`, which reads the base URL from `settings.js`:

```js
// settings.js
restapi: {
  scrlxrd: 'https://api.scrlxrd.pp.ua' // global.APIs di config.js
}
```

Changing the restapi domain = edit `global.APIs.scrlxrd` in `config.js` (settings.js follows). No .env needed. Plugins never hard-code a domain.

### Writing a plugin

```js
'use strict'

module.exports = {
  name: 'hello',
  description: 'Say hello',
  category: 'main',
  async run({ api, msg, reply }) {
    const data = await api.get('/ai/gpt', { text: 'halo' })
    await reply(String(data.result || 'Halo!'))
  }
}
```

Save it as `plugins/hello.js` and restart — `.hello` is live.

---

## ☕ Support

If this project helps you, consider supporting the developer so ScrLxrd-MD and its restapi keep running.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

## 🙌 Contributions

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/XLawXD0/ScrLxrd-MD/issues).

---

## 🌟 Show your support

If you like this project, please give it a ⭐️ star on GitHub!

## Credits

- [XLawXD](https://github.com/XLawXD0) — ScrLxrd-MD, scrlxrd-baileys, ScrLxrd restapi
- [Baileys](https://github.com/WhiskeySockets/Baileys) — upstream WhatsApp library

---

## ⚠️ Important Warning

**Note:** This bot is created for educational purposes only. This is NOT an official WhatsApp bot. Using this bot may lead to your WhatsApp account being banned. Use it at your own risk.

## 📝 Legal

- This project is not affiliated with, authorized, maintained, sponsored or endorsed by WhatsApp or any of its affiliates or subsidiaries.
- This is an independent and unofficial software. Use at your own risk.
- Do not spam people with this bot.
- Do not use this bot to send bulk messages or for illegal purposes.

## 📜 Copyright Notice

Copyright (c) 2026 XLawXD. Licensed under the MIT License.


## 🎮 Game (airich)

Game interaktif AI rich HTML (airich): satu perintah `.richgame` (alias `.game`, `.richgames`) menampilkan daftar pilihan 17 game — Snake, 2048, Breakout, Flappy Bird, Pong, Tetris, Memory, Sudoku, Simon Says, Minesweeper, Connect 4, Whack a Mole, Wordle, Tic Tac Toe, Dino Run, Hangman, Suit — richResponseMessage + unifiedResponse HTML primitive, helper dari library mod.

## 💰 Money, Exp, Limit & Premium

Data user tersimpan di `database.json` (dibuat otomatis, tidak ikut ter-push). Daftar dulu: ketik `.daftar`, isi nama, lalu pilih tombol rentang umur dan gender M/F, atau manual `.daftar nama.umur.gender`.

| Perintah | Fungsi |
|---|---|
| `.daftar` (tombol) / `.daftar nama.umur.gender` / `.unreg` | Daftar / hapus pendaftaran |
| `.profile` | Profil, level, exp, money, limit, premium |
| `.balance` | Saldo money/exp/limit |
| `.daily` | Klaim harian (Premium 2x) |
| `.claim` | Klaim tiap 1 jam |
| `.levelup` | Naik level pakai exp |
| `.leaderboard` | Top 10 user |
| `.buylimit <jumlah>` | Beli limit pakai money |
| `.transfer @user <jumlah>` | Transfer money |
| `.premium` | Info & status Premium |
| `.addprem @user 30d` / `.delprem @user` | Owner: beri/cabut Premium |

User gratis dapat limit harian (reset tiap hari), kategori ai/downloader/tools/sticker/maker/search/cecan/stalk/random kena 1 limit per perintah. Premium limit tanpa batas. Setiap perintah berhasil memberi exp.
