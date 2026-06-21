import { readFileSync, existsSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')

const registry = JSON.parse(readFileSync(join(root, 'registry.json'), 'utf8'))

let errors = 0

console.log(`Validating registry: ${registry.name}`)
console.log(`Items: ${registry.items.length}`)

for (const item of registry.items) {
  for (const file of item.files) {
    const filePath = join(root, file.path)
    if (!existsSync(filePath)) {
      // Also check for .tsx variant when JSON references .tsx
      console.error(`  MISSING: ${file.path}`)
      errors++
    } else {
      console.log(`  OK: ${file.path}`)
    }
  }
}

if (errors > 0) {
  console.error(`\n${errors} missing file(s). Fix before publishing.`)
  process.exit(1)
} else {
  console.log(`\nAll ${registry.items.length} registry items valid.`)
}
