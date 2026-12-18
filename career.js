import { canFinish } from './tour.js'
export function settle(s) {
  if (s.phase >= 6 || !canFinish(s)) return false
  let ok = s.parcels.filter((p) => p.loc !== 'Depot' && !p.ret && !p.secure),
    expr = ok.filter((p) => p.timely !== undefined)
  s.bill = [
    ['Grundlohn', 80],
    ['Zugestellt · ' + ok.length, ok.length * 3],
    ...expr.map((p) => [p.id + (p.timely ? ' pünktlich' : ' verspätet'), p.timely ? 8 : -5]),
    [
      'Überstunden',
      -Math.max(0, Math.floor((s.time - (s.mode === 'Nachtschicht' ? 1200 : 480) - 480) / 60)) * 4,
    ],
  ]
  for (const p of ok.filter((p) => p.type === 'Kühlpaket')) {
    const deadline = s.gear?.includes('Kühlbox') ? 660 : 570
    const receipt = s.proof.find((e) => e.id === p.id && !e.kind.startsWith('Schaden'))
    s.bill.push(['Kühlfrist · ' + p.id, receipt?.time <= deadline ? 10 : -4])
  }
  if (s.offences) s.bill.push(['Verkehrsverstöße', -Math.min(25, s.offences * 2)])
  s.money += s.bill.reduce((a, b) => a + b[1], 0)
  s.xp += ok.length * 10
  s.phase = 6
  return true
}
