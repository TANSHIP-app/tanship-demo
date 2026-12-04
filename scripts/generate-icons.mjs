import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import sharp from 'sharp'

const SOURCE = resolve(import.meta.dirname, '../public/material/icon-color.png')
const OUT_DIR = resolve(import.meta.dirname, '../public/icons')
const ROOT_OUT = resolve(import.meta.dirname, '../public')

mkdirSync(OUT_DIR, { recursive: true })

const sizes = [
  { name: 'favicon-16x16.png', size: 16 },
  { name: 'favicon-32x32.png', size: 32 },
  { name: 'apple-touch-icon.png', size: 180 },
  { name: 'logo192.png', size: 192 },
  { name: 'logo512.png', size: 512 },
]

for (const { name, size } of sizes) {
  const outPath = resolve(OUT_DIR, name)
  await sharp(SOURCE).resize(size, size).png().toFile(outPath)
  console.log(`  ✓ ${outPath}`)
}

const icoSizes = [16, 32, 48]
const pngBuffers = await Promise.all(
  icoSizes.map((size) => sharp(SOURCE).resize(size, size).png().toBuffer()),
)

const numImages = icoSizes.length
const headerSize = 6
const dirEntrySize = 16
const dirSize = numImages * dirEntrySize

const offsets = []
let currentOffset = headerSize + dirSize

const dirEntries = icoSizes.map((size, i) => {
  offsets.push(currentOffset)
  currentOffset += pngBuffers[i].length

  const w = size >= 256 ? 0 : size
  const h = size >= 256 ? 0 : size
  const entry = Buffer.alloc(16)
  entry.writeUInt8(w, 0)
  entry.writeUInt8(h, 1)
  entry.writeUInt8(0, 2)
  entry.writeUInt8(0, 3)
  entry.writeUInt16LE(1, 4)
  entry.writeUInt16LE(32, 6)
  entry.writeUInt32LE(pngBuffers[i].length, 8)
  entry.writeUInt32LE(offsets[i], 12)
  return entry
})

const header = Buffer.alloc(6)
header.writeUInt16LE(0, 0)
header.writeUInt16LE(1, 2)
header.writeUInt16LE(numImages, 4)

const icoIconsPath = resolve(OUT_DIR, 'favicon.ico')
writeFileSync(icoIconsPath, Buffer.concat([header, ...dirEntries, ...pngBuffers]))
console.log(`  ✓ ${icoIconsPath}`)

const rootIcoPath = resolve(ROOT_OUT, 'favicon.ico')
writeFileSync(rootIcoPath, Buffer.concat([header, ...dirEntries, ...pngBuffers]))
console.log(`  ✓ ${rootIcoPath}`)

console.log('\nDone — all icons generated.')
