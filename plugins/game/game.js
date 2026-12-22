'use strict'

// Satu perintah untuk semua game airich: .richgame menampilkan daftar pilihan,
// memilih salah satu langsung menjalankan game-nya.
const GAMES = [
  { cmd: 'snake', title: 'Snake', description: 'Ular makan apel, jangan nabrak' },
  { cmd: '2048', title: '2048', description: 'Gabungkan angka sampai 2048' },
  { cmd: 'breakout', title: 'Breakout', description: 'Pantulkan bola hancurkan bata' },
  { cmd: 'flappy', title: 'Flappy Bird', description: 'Terbang lewati pipa' },
  { cmd: 'pong', title: 'Pong', description: 'Pingpong lawan komputer' },
  { cmd: 'tetris', title: 'Tetris', description: 'Susun balok jangan penuh' },
  { cmd: 'memory', title: 'Memory', description: 'Cocokkan pasangan kartu' },
  { cmd: 'sudoku', title: 'Sudoku', description: 'Isi angka 1-9' },
  { cmd: 'simon', title: 'Simon Says', description: 'Ingat urutan warna' },
  { cmd: 'minesweeper', title: 'Minesweeper', description: 'Hindari ranjau' },
  { cmd: 'connect4', title: 'Connect 4', description: 'Susun 4 keping segaris' },
  { cmd: 'whack', title: 'Whack a Mole', description: 'Pukul tikus tanah' },
  { cmd: 'wordle', title: 'Wordle', description: 'Tebak kata 5 huruf' },
  { cmd: 'tictactoe', title: 'Tic Tac Toe', description: 'X lawan O' },
  { cmd: 'dino', title: 'Dino Run', description: 'Lari lompat rintangan' },
  { cmd: 'hangman', title: 'Hangman', description: 'Tebak kata sebelum habis' },
  { cmd: 'suit', title: 'Suit', description: 'Batu gunting kertas' }
]

let handler = async (m, { conn, usedPrefix }) => {
  const sections = [{
    title: 'Game Airich',
    rows: GAMES.map(g => ({ id: usedPrefix + g.cmd, title: g.title, description: g.description }))
  }]
  const text = '🎮 *Game Airich*\nPencet tombol di bawah, lalu pilih game yang mau dimainkan:'
  try {
    const { sendListMessage } = await import('scrlxrd-baileys')
    await sendListMessage(conn, m.chat, text, 'Pilih Game', sections, global.wm, { quoted: m })
  } catch {
    await m.reply(text + '\n\n' + GAMES.map(g => '• ' + usedPrefix + g.cmd + ' — ' + g.title).join('\n'))
  }
}
handler.help = ['richgame']
handler.tags = ['game']
handler.command = /^(richgame|game|richgames)$/i
module.exports = handler
