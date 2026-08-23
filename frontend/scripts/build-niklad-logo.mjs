import sharp from 'sharp'
import { mkdirSync } from 'fs'
import { join } from 'path'

const fullSrc =
  process.argv[2] ??
  'C:/Users/o_oni/.cursor/projects/c-projects-dev-trainer/assets/c__Users_o_oni_AppData_Roaming_Cursor_User_workspaceStorage_514ae75eb05ccea821fea6eeb2815965_images_image-15f41939-c49f-4362-b8cf-804b7c5187c3.png'

const iconSrc =
  process.argv[3] ??
  'C:/Users/o_oni/.cursor/projects/c-projects-dev-trainer/assets/c__Users_o_oni_AppData_Roaming_Cursor_User_workspaceStorage_514ae75eb05ccea821fea6eeb2815965_images_photo_2026-08-22_17-32-44-d632e6e5-b2a9-43f3-8c0f-46f62387c515.png'

const root = join(import.meta.dirname, '..')
const brandDir = join(root, 'src/shared/icons/assets/brand')
const imagesDir = join(root, 'public/images')
const publicDir = join(root, 'public')
const iconPath = join(brandDir, 'niklad-logo-icon.png')
const fullPath = join(imagesDir, 'niklad-logo.png')

mkdirSync(brandDir, { recursive: true })
mkdirSync(imagesDir, { recursive: true })

await sharp(fullSrc).png().toFile(fullPath)

await sharp(iconSrc)
  .resize(512, 512, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toFile(iconPath)

await sharp(iconPath).resize(64, 64).png().toFile(join(brandDir, 'logo.png'))

const raster = [
  ['apple-touch-icon.png', 180],
  ['pwa-192.png', 192],
  ['pwa-512.png', 512],
]

for (const [name, size] of raster) {
  await sharp(iconPath).resize(size, size).png().toFile(join(publicDir, name))
}

await sharp(iconPath).resize(512, 512).png().toFile(join(publicDir, 'favicon.png'))

console.log('Niklad logo assets updated')
