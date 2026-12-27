// Fills public/images. For each picture in image-list.mjs, uses your file from
// assets-original/images (png, jpg or webp) or draws a plain stand-in if there is none yet.
import { mkdir, readdir } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'
import { images } from './image-list.mjs'

const from = 'assets-original/images'
const to = 'public/images'
await mkdir(from, { recursive: true })
await mkdir(to, { recursive: true })
const files = (await readdir(from)).filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
const base = (f) => path.parse(f).name.toLowerCase()

function standIn({ w, h, colours: [sky, hill, ground] }) {
  const ridge = (y, a, fill, o) => `<path d="M0 ${h * y}Q${w * 0.25} ${h * (y - a)} ${w * 0.5} ${h * y}T${w} ${h * (y - a / 2)}V${h}H0Z" fill="${fill}" opacity="${o}"/>`
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="${sky}"/>
    ${ridge(0.48, 0.12, hill, 0.45)}${ridge(0.58, -0.1, hill, 1)}${ridge(0.74, 0.1, ground, 1)}</svg>`)
}

const waiting = []
for (const image of images) {
  const file = files.find((f) => base(f) === image.name)
  if (!file) waiting.push(image.name)
  const source = file ? path.join(from, file) : standIn(image)
  // image.w is the largest size the page shows, so phones never download more than they need
  await Promise.all([[image.w, ''], [900, '-900']].map(([width, suffix]) =>
    sharp(source).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 76 }).toFile(path.join(to, `${image.name}${suffix}.webp`))))
}

const unknown = files.filter((f) => !images.some((i) => i.name === base(f)))
console.log(`${images.length - waiting.length} of ${images.length} pictures are yours.`)
if (waiting.length) console.log(`Still stand-ins: ${waiting.join(', ')}`)
if (unknown.length) console.log(`Names not recognised, please rename: ${unknown.join(', ')}`)
