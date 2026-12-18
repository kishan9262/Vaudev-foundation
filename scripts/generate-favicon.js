import { deflateSync } from 'node:zlib'
import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

function crc32(buffer) {
  let crc = ~0
  for (let index = 0; index < buffer.length; index += 1) {
    crc ^= buffer[index]
    for (let bit = 0; bit < 8; bit += 1) {
      crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1))
    }
  }
  return ~crc >>> 0
}

function chunk(type, data) {
  const length = Buffer.alloc(4)
  length.writeUInt32BE(data.length, 0)
  const body = Buffer.concat([Buffer.from(type), data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(body), 0)
  return Buffer.concat([length, body, crc])
}

function distanceToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1
  const dy = y2 - y1
  const length = dx * dx + dy * dy
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / length))
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy))
}

function insideRoundedRect(x, y, size, radius) {
  const max = size - 1
  const left = x < radius
  const right = x > max - radius
  const top = y < radius
  const bottom = y > max - radius
  if (left && top) return (x - radius) ** 2 + (y - radius) ** 2 <= radius ** 2
  if (right && top) return (x - (max - radius)) ** 2 + (y - radius) ** 2 <= radius ** 2
  if (left && bottom) return (x - radius) ** 2 + (y - (max - radius)) ** 2 <= radius ** 2
  if (right && bottom) return (x - (max - radius)) ** 2 + (y - (max - radius)) ** 2 <= radius ** 2
  return true
}

function pixels(size) {
  const data = Buffer.alloc(size * size * 4)
  const radius = size * 0.22
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const offset = (y * size + x) * 4
      if (!insideRoundedRect(x, y, size, radius)) continue
      data[offset] = 0x17
      data[offset + 1] = 0x6b
      data[offset + 2] = 0x45
      data[offset + 3] = 255
      const onV = distanceToSegment(x, y, size * 0.28, size * 0.32, size * 0.5, size * 0.72) < size * 0.07
        || distanceToSegment(x, y, size * 0.72, size * 0.32, size * 0.5, size * 0.72) < size * 0.07
      if (onV) {
        data[offset] = 255
        data[offset + 1] = 255
        data[offset + 2] = 255
      }
      if (Math.hypot(x - size * 0.76, y - size * 0.24) < size * 0.08) {
        data[offset] = 0xf4
        data[offset + 1] = 0xa3
        data[offset + 2] = 0x40
        data[offset + 3] = 255
      }
    }
  }
  return data
}

function png(size) {
  const rgba = pixels(size)
  const raw = Buffer.alloc((size * 4 + 1) * size)
  for (let y = 0; y < size; y += 1) {
    rgba.copy(raw, y * (size * 4 + 1) + 1, y * size * 4, (y + 1) * size * 4)
  }
  const header = Buffer.alloc(13)
  header.writeUInt32BE(size, 0)
  header.writeUInt32BE(size, 4)
  header[8] = 8
  header[9] = 6
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

function ico(entries) {
  const header = Buffer.alloc(6)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(entries.length, 4)
  let offset = 6 + entries.length * 16
  const parts = [header]
  entries.forEach((entry) => {
    const row = Buffer.alloc(16)
    row[0] = entry.size >= 256 ? 0 : entry.size
    row[1] = entry.size >= 256 ? 0 : entry.size
    row.writeUInt16LE(1, 4)
    row.writeUInt16LE(32, 6)
    row.writeUInt32LE(entry.png.length, 8)
    row.writeUInt32LE(offset, 12)
    offset += entry.png.length
    parts.push(row)
  })
  entries.forEach((entry) => parts.push(entry.png))
  return Buffer.concat(parts)
}

const root = dirname(fileURLToPath(import.meta.url))
const publicDir = join(root, '../public')
const icon16 = png(16)
const icon32 = png(32)
const icon180 = png(180)
writeFileSync(join(publicDir, 'favicon.ico'), ico([
  { size: 16, png: icon16 },
  { size: 32, png: icon32 },
]))
writeFileSync(join(publicDir, 'apple-touch-icon.png'), icon180)
console.log('Wrote favicon.ico and apple-touch-icon.png')
