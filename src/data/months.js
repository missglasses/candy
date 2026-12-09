// Drop photos into src/assets/months/<oct|nov|dec|jan|...>/ and they show up automatically.
// Frames are sorted by filename, so name them 01.jpg, 02.jpg, ...
const modules = import.meta.glob(
  '/src/assets/months/*/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG}',
  { eager: true, import: 'default' }
)

const byFolder = {}
Object.keys(modules)
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
  .forEach((path) => {
    const folder = path.split('/').slice(-2, -1)[0].toLowerCase()
    ;(byFolder[folder] ||= []).push(modules[path])
  })

// Start with Oct-Dec. Uncomment more months later (and add a matching folder).
const NAMES = [
  'October',
  'November',
  'December',
  // 'January', 'February', 'March', 'April', 'May', 'June',
  // 'July', 'August', 'September',
]

export const MONTHS = NAMES.map((name, i) => {
  const id = name.slice(0, 3).toLowerCase()
  return {
    id,
    name,
    number: String(i + 1).padStart(2, '0'),
    photos: byFolder[id] || [],
  }
})

export const allImageUrls = MONTHS.flatMap((m) => m.photos)
