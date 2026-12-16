export const clock = (t) =>
  [Math.floor(t / 60) % 24, Math.floor(t) % 60].map((n) => String(n).padStart(2, '0')).join(':')
export function label(p) {
  return '<b>' + p.id + '</b> · ' + p.kg + ' kg · ' + p.size + ' cm<br>' + p.type
}
export function tone(f = 660, d = 0.12, vol = 0.09) {
  let c = globalThis.sound
  if (!c) return
  let o = c.createOscillator(),
    g = c.createGain()
  o.connect(g)
  g.connect(c.destination)
  o.frequency.value = f
  g.gain.value = vol * (window.volume ?? 0.6)
  g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + d)
  o.start()
  o.stop(c.currentTime + d)
}
// Code 39 subset used by parcel IDs. Each symbol has nine alternating
// bars and spaces. Read the actual ink runs back from the printed label.
const alphabet = '0123456789NRS*'
const patterns = [
  0x034, 0x121, 0x061, 0x160, 0x031, 0x130, 0x070, 0x025, 0x124, 0x064, 0x019, 0x10c, 0x04c, 0x094,
]
export function printCode(ctx, id) {
  const symbols = '*' + id + '*',
    unit = 442 / (symbols.length * 13 - 1)
  let pos = 35
  for (const char of symbols) {
    const pattern = patterns[alphabet.indexOf(char)]
    for (let i = 8; i >= 0; i--) {
      const end = pos + unit * (((pattern >> i) & 1) + 1)
      if (i % 2 === 0)
        ctx.fillRect(
          Math.round(pos),
          ctx.canvas.height * 0.46,
          Math.round(end) - Math.round(pos),
          ctx.canvas.height * 0.42,
        )
      pos = end
    }
    pos += unit
  }
}
export function readCode(canvas) {
  const row = canvas.getContext('2d').getImageData(0, Math.floor(canvas.height * 0.65), canvas.width, 1).data
  let runs = [],
    ink = false,
    duration = 0
  for (let x = 0; x < canvas.width; x++) {
    const black = row[x * 4] < 120
    if (ink !== black) {
      if (ink || runs.length) runs.push(duration)
      ink = black
      duration = 0
    }
    duration++
  }
  if ((runs.length + 1) % 10 || !runs.length) return ''
  const unit = runs.reduce((a, b) => a + b, 0) / ((runs.length + 1) * 1.3 - 1)
  let out = ''
  for (let i = 0; i < runs.length; i += 10) {
    const bits = runs.slice(i, i + 9).reduce((a, b) => a * 2 + Number(b > unit * 1.5), 0)
    const char = alphabet[patterns.indexOf(bits)]
    if (!char) return ''
    out += char
  }
  return /^\*R?NS\d+\*$/.test(out) ? out.slice(1, -1) : ''
}
