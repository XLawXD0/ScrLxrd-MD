# 💫 ScrLxrd-MD

*A WhatsApp multi-device bot built from scratch on top of [scrlxrd-zapo](https://github.com/XLawXD0/scrlxrd-zapo) — native buttons, AI icon, custom pairing codes, and modular plugins.*

![version](https://img.shields.io/badge/version-1.0.0-blueviolet)
![license](https://img.shields.io/badge/license-MIT-success)
![Node.js](https://img.shields.io/badge/Node.js-%3E%3D20-339933?logo=node.js&logoColor=white)
![Base](https://img.shields.io/badge/base-scrlxrd--zapo-0A7EA4)

---

> [!NOTE]
> **Branches:** `main` = Baileys version · `zapo` = scrlxrd-zapo version (this branch). Other branches may use different WhatsApp libraries.
> **Note:** the library repo currently lives at [zapo-md-pro](https://github.com/XLawXD0/zapo-md-pro) and will be renamed to **scrlxrd-zapo**.

> [!IMPORTANT]
> **`ScrLxrd-MD`** is an unofficial WhatsApp bot. It is not affiliated with, authorized, maintained, sponsored, or endorsed by WhatsApp or Meta.
>
> Please use this project responsibly and ensure compliance with WhatsApp's Terms of Service and all applicable laws. Use a secondary number if possible — automation can get accounts restricted.

> [!NOTE]
> - **Library:** Built on [scrlxrd-zapo](https://github.com/XLawXD0/scrlxrd-zapo), a fork of [zapo-js](https://github.com/vinikjkkj/zapo) with extra features not in upstream.
> - **Session:** Credentials are stored locally in `session/state.sqlite`. Never share that folder.

---

## ✨ Features

- 🔘 **Native interactive buttons** — menu & owner contact use real WhatsApp buttons (quick reply + CTA URL)
- 🤖 **AI message icon** — bot replies carry the AI badge
- 🔑 **Custom pairing codes** — pair with your own 8-character code, or scan QR
- 🧩 **Modular plugins** — drop a file in `plugins/`, it becomes a command
- 👑 **Owner config** — owner numbers, public/self mode, custom prefix via `.env`
- 💾 **Persistent session** — SQLite store, pair once and stay logged in
- 🔄 **Auto reconnect** — reconnects on disconnect (except logout)

### Commands

| Command | Description |
| --- | --- |
| `.menu` | Show the menu with buttons |
| `.ping` | Check bot response speed |
| `.info` | Bot & server info |
| `.owner` | Owner contact |

---

## 📦 Install

Requires **Node.js >= 20**.

```bash
git clone https://github.com/XLawXD0/ScrLxrd-MD.git
cd ScrLxrd-MD
npm install
cp .env.example .env   # edit OWNER, PAIRING_NUMBER, PAIRING_CODE
npm start
```

---

## 🚀 Usage

### Pairing

Set these in `.env` for link-code pairing with a custom code:

```env
OWNER=6281234567890
PAIRING_NUMBER=6281234567890
PAIRING_CODE=ZAPOPRO1
```

Start the bot, then on your phone open **WhatsApp → Linked devices → Link with phone number** and enter the code shown in the terminal. Leave `PAIRING_NUMBER` empty to pair by scanning the QR string instead.

### Configuration

| Variable | Default | Description |
| --- | --- | --- |
| `BOT_NAME` | `ScrLxrd-MD` | Bot display name |
| `PREFIX` | `.` | Command prefix |
| `OWNER` | — | Owner numbers, comma separated |
| `PAIRING_NUMBER` | — | Bot number for pairing code |
| `PAIRING_CODE` | — | Custom 8-character pairing code |
| `MODE` | `public` | `public` or `self` (owner only) |
| `AI_ICON` | `true` | AI badge on bot replies |

### Writing a plugin

Create `plugins/hello.js`:

```js
'use strict'

module.exports = {
  name: 'hello',
  aliases: ['hi'],
  description: 'Say hello',
  category: 'main',
  // ownerOnly: true,
  async run({ msg, reply }) {
    await reply(`Halo ${msg.pushName || 'kak'}! 👋`)
  }
}
```

Restart the bot and `.hello` works. `reply()` accepts plain text or a button content object:

```js
await reply({
  text: 'Pilih menu:',
  footer: 'ScrLxrd-MD',
  buttons: [
    { type: 'reply', text: '🏓 Ping', id: '.ping' },
    { type: 'url', text: '🌐 GitHub', url: 'https://github.com/XLawXD0/scrlxrd-zapo' }
  ]
})
```

---

## 🐞 Found a Bug or Have Questions?

For bug reports, feature requests, or general support, please open an issue in this repository:

[![GitHub Issues](https://img.shields.io/badge/GitHub-Issues-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/XLawXD0/ScrLxrd-MD/issues)

---

## Contributors

Maintainer: [XLawXD0](https://github.com/XLawXD0)

Built on [scrlxrd-zapo](https://github.com/XLawXD0/scrlxrd-zapo), forked from [zapo-js](https://github.com/vinikjkkj/zapo) by [vinikjkkj](https://github.com/vinikjkkj).

## License

[MIT](LICENSE) — see [LICENSE](LICENSE) for details.
