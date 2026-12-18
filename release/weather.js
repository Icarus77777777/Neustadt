import { tone } from './scanner.js'
let step = 0,
  rain = 0
let chorus = 0,
  lastHour = -1,
  previousDoor = false
function soundAt(s, x, z, hz, end, life, strength, type = 'sine') {
  const audio = globalThis.sound
  if (!audio || audio.state !== 'running') return
  const listener = s.driving ? s.v : s,
    dx = x - listener.x,
    dz = z - listener.z,
    d = Math.hypot(dx, dz)
  if (d > 90) return
  const now = audio.currentTime,
    osc = audio.createOscillator(),
    amp = audio.createGain(),
    pan = audio.createStereoPanner()
  const angle = listener.a + (s.driving ? s.a : 0)
  pan.pan.value = Math.max(-1, Math.min(1, (dx * Math.cos(angle) - dz * Math.sin(angle)) / Math.max(1, d)))
  osc.type = type
  osc.frequency.value = hz
  osc.frequency.exponentialRampToValueAtTime(end, now + life)
  const level =
    (((globalThis.volume ?? 0.6) * strength) / (1 + d * 0.17)) * (s.driving && !s.v.windowOpen ? 0.23 : 1)
  if (level < 0.0002) return
  amp.gain.setValueAtTime(level, now)
  amp.gain.exponentialRampToValueAtTime(0.0001, now + life)
  osc.connect(amp)
  amp.connect(pan)
  pan.connect(audio.destination)
  osc.start()
  osc.stop(now + life)
}
export function ambience(s, dt) {
  const pos = s.driving ? s.v : s
  chorus -= dt
  if (previousDoor !== !!s.doors) {
    previousDoor = !!s.doors
    soundAt(s, s.v.x, s.v.z, 170, 54, 0.31, 0.16, 'triangle')
  }
  if (chorus <= 0) {
    chorus = 0.7 + Math.random() * 0.42
    if (s.inside) tone(84, 0.5, 0.006)
    if (s.cart && s.moving) soundAt(s, s.x + 1, s.z, 344, 198, 0.124, 0.044, 'triangle')
    if (!s.inside && !s.flat && s.time < 1150) {
      if (!s.rain && !s.ice && Math.random() < 0.25) soundAt(s, pos.x + 8, pos.z - 4, 1860, 2940, 0.26, 0.039)
      soundAt(s, 64, -220, 235, 93, 0.22, 0.12, 'triangle')
      soundAt(s, -2, 9, 92, 79, 0.9, 0.07, 'triangle')
      const hr = Math.floor(s.time / 60)
      if (hr !== lastHour && s.time % 60 < 1) {
        lastHour = hr
        soundAt(s, -136, -318, 521, 517, 2.4, 0.62)
        soundAt(s, -136, -318, 1038, 1032, 1.8, 0.22)
      }
    }
  }
  if (s.mode === 'Gewitter') {
    s.flash = Math.max(0, (s.flash || 0) - dt)
    s.thunder = (s.thunder ?? 6) - dt
    if (s.thunder <= 0) {
      s.thunder = 11 + Math.random() * 15
      s.flash = 0.22
      tone(54, 2, 0.18)
      tone(83, 1.4, 0.11)
    }
  }
  let v = s.v,
    wet = s.wet || 0
  if (s.driving && v.wipe) {
    v.swing = (v.swing || 0) + dt * (v.fastWipe ? 9 : 5)
    if (v.swing > Math.PI * 2) {
      v.swing -= Math.PI * 2
      tone(240, 0.12, 0.021)
    }
  }
  if (s.driving && v.motor) {
    step += dt
    if (step > 0.14) {
      if (v.kind === 'electric') {
        if (Math.abs(v.s) > 0.12) tone(134 + Math.abs(v.s) * 12, 0.22, 0.012)
      } else tone(54 + Math.abs(v.s) * 3, 0.34, 0.035)
      step = 0
    }
  } else if (!s.driving) {
    if (s.moving && step <= 0) {
      tone(s.inside ? 189 : Math.abs(s.x) > 9 ? 145 : 98, s.inside ? 0.19 : 0.07, 0.045)
      step = 0.38
    }
    step -= dt
  }
  if (wet > 0.2 && s.driving) {
    rain -= dt
    if (rain <= 0) {
      tone(1450 + Math.random() * 800, 0.032, 0.009)
      rain = 0.1
    }
  }
}
