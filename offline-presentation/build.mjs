import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { build } from 'esbuild'
import { compile } from '@tailwindcss/node'
import { Scanner } from '@tailwindcss/oxide'
import { places, photos } from './places.js'

const root = join(import.meta.dirname, '..')
const output = join(import.meta.dirname, 'USB')
const read = name => readFileSync(join(root, name), 'utf8')
const asset = (name, type) => 'data:' + type + ';base64,' + readFileSync(join(root, name)).toString('base64')
const font = 'offline-presentation/node_modules/@fontsource-variable/noto-sans-devanagari'
const images = {}
for (let row = 12; row <= 15; row++) {
  for (let col = 21; col <= 24; col++) {
    const name = '/images/map/blue-marble/' + row + '-' + col + '.jpeg'
    images[name] = asset('public' + name, 'image/jpeg')
  }
}
const data = read('lib/sacred-map-data.ts')
for (const [, name] of data.matchAll(/"image": "([^"]+)"/g)) {
  images[name] = asset('public' + name, 'image/jpeg')
}
if (Object.keys(images).length !== 25) throw Error('Review the offline image inventory')
const names = [...data.matchAll(/"attractions": \[([\s\S]*?)\],\s*"image"/g)]
  .flatMap(([, list]) => [...list.matchAll(/"en": "([^"]+)"/g)].map(match => match[1]))
if (JSON.stringify(names) !== JSON.stringify(Object.values(places).flat().map(row => row[0]))) {
  throw Error('Update the offline guides to match the website listings')
}
for (const key of Object.keys(photos)) {
  images[key] = asset('offline-presentation/photos/' + key + '.jpg', 'image/jpeg')
}

const css = read('app/globals.css').replace(/^@import .*$/gm, '')
const compiler = await compile('@import "tailwindcss" source(none);\n' + css, { base: root, onDependency() {} })
const scanner = new Scanner({})
const classes = scanner.scanFiles(['components/map/map-place-detail.tsx', 'offline-presentation/presentation.jsx']
  .map(name => ({ content: read(name), extension: 'tsx' })))
const fonts = ['Regular', 'Medium', 'SemiBold', 'Bold'].map((name, i) =>
  '@font-face{font-family:Poppins;font-weight:' + (400 + i * 100) + ';src:url(' +
  asset('public/fonts/Poppins/Poppins-' + name + '.ttf', 'font/ttf') + ')}').join('\n')
const devanagari = asset(font + '/files/noto-sans-devanagari-devanagari-wght-normal.woff2', 'font/woff2')
const styles = fonts + '\n@font-face{font-family:Devanagari;font-weight:100 900;src:url(' + devanagari + ')}\n' +
  compiler.build(classes) + '\n' + read('offline-presentation/presentation.css')
const adapter = join(import.meta.dirname, 'browser.jsx')
const bundle = await build({
  entryPoints: [join(import.meta.dirname, 'presentation.jsx')],
  bundle: true, write: false, minify: true, format: 'iife', jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' },
  alias: { 'next/image': adapter, 'next/link': adapter, '@/components/language-provider': adapter, '@': root },
})
const notices = [
  ...Object.values(photos).map(([author, file]) => file + ' — ' + author + ' · Wikimedia Commons · https://commons.wikimedia.org/wiki/File:' + file + ' · https://creativecommons.org/licenses/by-sa/4.0/ · Original JPEG, displayed at reduced size.'),
  'Satellite imagery from NASA’s Global Imagery Browse Services (GIBS), part of the Earth Science Data and Information System (ESDIS). Blue Marble Next Generation, Web Mercator level 5. https://nasa-gibs.github.io/gibs-api-docs/',
  'Journey illustrations and destination text from RAMVERSE. Confirm rights to distribute the artwork before public distribution.',
  ...['react', 'react-dom', 'scheduler', 'lucide-react', 'tailwindcss'].map(name => name + '\n' + read('node_modules/' + name + '/LICENSE')),
  'Poppins\n' + read('public/fonts/Poppins/OFL.txt'),
  'Noto Sans Devanagari\n' + read(font + '/LICENSE'),
].join('\n\n')
const html = '<!doctype html><html lang="hi"><head><meta charset="utf-8">' +
  '<meta name="viewport" content="width=device-width, initial-scale=1"><title>RAMVERSE · Offline Presentation</title>' +
  '<style>' + styles + '</style></head><body><div id="root"></div>' +
  '<script>const offlineImages=' + JSON.stringify(images) + '</script><script>' +
  bundle.outputFiles[0].text.replace(/<\/script/gi, '<\\/script') + '</script>' +
  '<script type="text/plain" id="license-notices">' + notices.replace(/<\/script/gi, '<\\/script') + '</script></body></html>'
mkdirSync(output, { recursive: true })
writeFileSync(join(output, 'LICENSES.txt'), notices)
writeFileSync(join(output, 'index.html'), html)
console.log('USB/index.html', Buffer.byteLength(html), 'bytes')
