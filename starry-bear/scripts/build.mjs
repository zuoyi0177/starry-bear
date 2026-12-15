import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const template = await readFile(resolve(root, 'src/client.template.js'), 'utf8')
const atlas = await readFile(resolve(root, 'assets/bear-atlas.png'))
if (atlas.readUInt32BE(16) !== 1536 || atlas.readUInt32BE(20) !== 1024) {
  throw new Error('Sticker atlas dimensions do not match its sprite coordinates')
}
const layout = await readFile(resolve(root, 'src/welcome.js'), 'utf8')
const css = await readFile(resolve(root, 'src/welcome.css'), 'utf8')
const output = template
  .replace('__REFERENCE_DATA_URI__', () => `data:image/png;base64,${atlas.toString('base64')}`)
  .replace('/* WELCOME_CODE */', () => layout)
  .replace('/* WELCOME_CSS */', () => css)

await writeFile(resolve(root, 'lib/client.js'), output)
