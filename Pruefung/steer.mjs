export function command(v, points, back = false) {
  let [x, z] = points[0],
    distance = Math.hypot(x - v.x, z - v.z)
  if (points.length > 1 && distance < 6.15) {
    points.shift()
    return command(v, points, back)
  }
  const da = Math.atan2(v.x - x, v.z - z) - v.a - (back ? Math.PI : 0)
  const err = Math.atan2(Math.sin(da), Math.cos(da))
  let turn = (back ? -1 : 1) * err - 0.13 * (v.steer || 0)
  const speed = Math.abs(v.s),
    brake = points.length === 1 && distance < 0.42 + (speed * speed) / 17
  if (brake || v.park) return ['B']
  return [
    speed < (points.length > 1 ? 5 : 3.6) ? (back ? 'S' : 'W') : '',
    turn > 0.053 ? 'A' : turn < -0.053 ? 'D' : '',
  ].filter(Boolean)
}
export const routes = {
  two: [[0, -65]],
  three: [
    [0, -88],
    [-54, -88],
    [-54, -55],
  ],
  four: [
    [-54, -26],
    [0, -26],
    [0, -150],
    [-54, -150],
    [-54, -117],
  ],
  five: [
    [-54, -88],
    [54, -88],
    [54, -54],
  ],
  six: [
    [54, -26],
    [0, -26],
    [0, -150],
    [54, -150],
    [54, -118],
  ],
  seven: [
    [54, -88],
    [108, -88],
    [108, -118],
  ],
  direct: [[0, -43]],
  alt: [
    [0, -26],
    [54, -26],
    [54, -88],
    [0, -88],
    [0, -43],
  ],
  home: [
    [0, -88],
    [-54, -88],
    [-54, -26],
    [-18, -26],
    [-18, -9],
    [0, -9],
    [0, -16.5],
  ],
  dock: [[0, 0]],
  pack: [
    [108, -150],
    [54, -150],
    [0, -150],
    [0, -119],
  ],
  finish: [
    [0, -88],
    [-54, -88],
    [-54, -26],
    [-18, -26],
    [-18, -9],
    [0, -9],
    [0, -16.5],
  ],
}
