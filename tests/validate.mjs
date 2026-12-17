import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const pluginRoot = resolve(root, 'starry-bear')
const manifest = JSON.parse(await readFile(resolve(pluginRoot, 'package.json'), 'utf8'))

assert.equal(manifest.name, 'dsh-theme-starry-bear')
assert.equal(manifest.version, '0.4.9')
assert.equal(manifest.engines.dsh, '0.3.0-rc.1')
assert.equal(manifest.dsh.bundle.patch, './cordis.patch.yml')
assert.equal(manifest.dsh.client.platform, 'web')
assert.deepEqual(manifest.dsh.client.inject, ['@deepseek-ai/dsh-client-ui-theme'])
assert.equal(manifest.exports['./client'], './lib/client.js')

let descriptor
let strokes = 0
let fills = 0
let scheduled
let canvas
const pointerFlags = new Set()
const events = new EventTarget()
globalThis.MutationObserver = class { observe() {} disconnect() {} }
globalThis.requestAnimationFrame = callback => { scheduled = callback; return 1 }
globalThis.cancelAnimationFrame = () => { scheduled = undefined }
globalThis.window = {
  innerWidth: 1200,
  innerHeight: 800,
  matchMedia: () => new EventTarget(),
  setTimeout,
  clearTimeout,
  addEventListener: events.addEventListener.bind(events),
  removeEventListener: events.removeEventListener.bind(events),
  __ModuleLoader__: {
    load(value) { descriptor = value }
  }
}

const styles = []
globalThis.document = {
  body: Object.assign(new EventTarget(), {
    append(node) { canvas = node },
    setAttribute(name) { pointerFlags.add(name) },
    toggleAttribute(name, state) { if (state) pointerFlags.add(name); else pointerFlags.delete(name) },
    hasAttribute(name) { return pointerFlags.has(name) },
    removeAttribute(name) { pointerFlags.delete(name) }
  }),
  documentElement: new EventTarget(),
  head: {
    appendChild(node) {
      styles.push(node)
      node.parentNode = this
    }
  },
  createElement(tag) {
    if (tag === 'canvas') {
      return {
        setAttribute() {},
        getContext() { return {
          setTransform() {}, clearRect() {}, beginPath() {}, closePath() {},
          moveTo() {}, lineTo() {}, quadraticCurveTo() {}, stroke() { strokes++ }, fill() { fills++ }
        } },
        remove() { canvas = undefined }
      }
    }
    assert.equal(tag, 'style')
    return {
      dataset: {},
      remove() {
        const index = styles.indexOf(this)
        if (index >= 0) styles.splice(index, 1)
      }
    }
  },
  querySelector() { return null }
}

await import(`${new URL('../starry-bear/lib/client.js', import.meta.url).href}?validate=1`)
assert.equal(descriptor.id, 'dsh-theme-starry-bear')

const client = descriptor.factory()
assert.deepEqual(client.inject, ['theme'])
assert.equal(typeof client.apply, 'function')

const disposers = []
let override
const ctx = {
  theme: {
    overrideTokens(source, tokens) {
      override = { source, tokens }
      return () => { override.disposed = true }
    }
  },
  effect(callback) {
    const dispose = callback()
    if (typeof dispose === 'function') disposers.push(dispose)
  }
}

client.apply(ctx)
assert.equal(override.source, 'dsh-theme-starry-bear')
assert.ok(Object.keys(override.tokens).length >= 40)
for (const [name, value] of Object.entries(override.tokens)) {
  assert.ok(name.startsWith('--dsw-'))
  assert.equal(typeof value.light, 'string')
  assert.equal(typeof value.dark, 'string')
}
assert.equal(styles.length, 1)
assert.match(styles[0].textContent, /data:image\/png;base64,/)
assert.equal(new Set(styles[0].textContent.match(/data:image\/png;base64,[\w+/=]+/g)).size, 1)
assert.match(styles[0].textContent, /\[data-composer-card\]:focus-within/)
assert.match(styles[0].textContent, /--sb-sky:/)
assert.match(styles[0].textContent, /\.AnXs9G_panel\s*\{[^}]*background: var\(--sb-sky\)/)
assert.doesNotMatch(styles[0].textContent, /__REFERENCE_DATA_URI__/)

for (const clientX of [50, 62, 79]) {
  events.dispatchEvent(Object.assign(new Event('pointermove'), { pointerType: 'mouse', clientX, clientY: 100 }))
}
scheduled(performance.now())
assert.ok(strokes >= 5 && fills >= 1, 'meteor trail and head are painted')
const strokesBeforeFade = strokes
scheduled(performance.now() + 600)
assert.equal(strokes, strokesBeforeFade + 1, 'only the pointer head remains after the tail fades')
assert.ok(pointerFlags.has('data-sb-pointer'))
events.dispatchEvent(new Event('blur'))
assert.equal(pointerFlags.size, 0)

for (const dispose of disposers.reverse()) dispose()
assert.equal(override.disposed, true)
assert.equal(styles.length, 0)
assert.equal(canvas, undefined)

console.log('Starry Bear manifest, client bundle, theme tokens, asset embedding, and lifecycle cleanup: OK')

// Exercise the welcome lifecycle independently of the native editor.
const source = await readFile(resolve(pluginRoot,'src/welcome.js'),'utf8')
let sync, current, saved, reduce = false
globalThis.MutationObserver = class { constructor(fn){sync=fn} observe(){} disconnect(){} }
globalThis.localStorage = { getItem:()=>saved, setItem:(_,v)=>saved=v }
window.matchMedia=()=>({matches:reduce})
const host={prepend(v){current=v;v.parentNode=this}}
document.querySelector=()=>host
document.createElement=()=>Object.assign(new EventTarget(),{
  input:new EventTarget(),querySelector(){return this.input},
  setAttribute(k,v){this[k]=v},removeAttribute(k){delete this[k]},remove(){current=null}
})
const mount = new Function(source+';return mountWelcome')()
let stop=mount()
assert.equal(current['data-sb-intro'],'')
current.dispatchEvent(Object.assign(new Event('animationend'),{animationName:'sb-arrive'}))
assert.equal(current['data-sb-intro'],undefined)
current.parentNode=null
sync()
assert.equal(current['data-sb-intro'],undefined)
current.input.checked=false
current.input.dispatchEvent(new Event('change'))
assert.equal(saved,'off')
assert.ok(pointerFlags.has('data-sb-motion-off'))
stop()
stop=mount()
assert.equal(current.input.checked,false)
assert.equal(current['data-sb-intro'],undefined)
current.input.checked=true
current.input.dispatchEvent(new Event('change'))
assert.equal(current['data-sb-intro'],undefined)
assert.equal(saved,'on')
stop()
reduce=true
stop=mount()
assert.equal(current['data-sb-intro'],undefined)
stop()
assert.equal(pointerFlags.size,0)
console.log('Welcome intro, toggle, persistence and reduced motion: OK')

