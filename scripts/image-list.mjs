/** Every picture the site uses: name, stand-in size, and the sky, hill and ground colours of its stand-in. */
const dawn = ['#e9c3a0', '#7f9c94', '#29463c']
const noon = ['#a8cdd2', '#5d8f78', '#275442']
const rain = ['#8b9c9d', '#4f6b66', '#1f3a33']
const night = ['#16243c', '#1b2f3a', '#0d1b1c']

export const images = [
  ...Object.entries({ dawn, noon, rain, night }).flatMap(([t, c]) => [
    [`porch-${t}`, 1920, 1080, c],
    [`porch-${t}-tall`, 1080, 1920, c],
  ]),
  ['porch-coffee', 1500, 1200, ['#d8b48f', '#8a5a42', '#7e2e1f']],
  ['room-jagali', 1600, 1200, dawn],
  ['room-thota', 1600, 1200, noon],
  ['room-atta', 1600, 1200, ['#c79468', '#8a5a3a', '#4a2a1e']],
  ['food-leaf', 1400, 1400, ['#8fb765', '#6f9a4a', '#3f6b34']],
  ['near-farm', 1200, 1600, noon],
  ['near-stream', 1200, 1600, rain],
  ['near-rafting', 1200, 1600, noon],
  ['near-safari', 1200, 1600, dawn],
].map(([name, w, h, colours]) => ({ name, w, h, colours }))
