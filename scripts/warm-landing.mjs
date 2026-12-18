import next from 'next'
import { createServer } from 'node:http'
import { readFile, symlink, unlink } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'

// Seed the standalone release using the same optimizer and responsive URLs as
// the browser. Restrict the build to local, bundled images, never uploads.
const dir = resolve('.next/standalone')
const html = (
  await Promise.all(
    ['fa.html', 'fa/products.html'].map((file) => readFile('.next/server/app/' + file, 'utf8')),
  )
).join('')
const urls = new Set()
for (const [img] of html.matchAll(/<img [^>]+>/g)) {
  const sizes = img.match(/sizes="([^"]+)"/)?.[1]
  if (!sizes) continue
  const candidates = [...img.matchAll(/\/_next\/image\?url=%2F[\w.%/-]+&amp;w=(\d+)&amp;q=75 (?=\d+w)/g)]
  if (!candidates.length) continue
  for (const [viewport, scale] of [
    [390, 2],
    [390, 3],
    [1440, 1],
    [1440, 2],
  ]) {
    const slot = sizes
      .split(',')
      .find((value) => {
        const max = value.match(/max-width:\s*(\d+)/)
        return !max || viewport <= Number(max[1])
      })
      ?.match(/(\d+)(vw|px)$/)
    if (!slot) continue
    const width = Number(slot[1]) * (slot[2] === 'vw' ? viewport / 100 : 1) * scale
    const [url] = candidates.find(([, w]) => Number(w) >= width) ?? candidates.at(-1)
    const path = url.trim().replaceAll('&amp;', '&')
    const src = new URL(path, 'http://localhost').searchParams.get('url')
    if (/^\/(images\/landing\/)?[\w.-]+\.(webp|png|jpg)$/.test(src) && existsSync('public' + src))
      urls.add(path)
  }
}

async function warm() {
  const { config } = JSON.parse(await readFile(dir + '/.next/required-server-files.json', 'utf8'))
  const hostname = '127.0.0.1'
  const app = next({ dev: false, dir, hostname, conf: { ...config, output: undefined } })
  const server = createServer(app.getRequestHandler())
  const link = dir + '/public'
  const temporary = !existsSync(link)
  if (temporary) await symlink(resolve('public'), link, 'junction')
  try {
    await app.prepare()
    await new Promise((ok, fail) => server.once('error', fail).listen(0, hostname, ok))
    const base = 'http://' + hostname + ':' + server.address().port
    const queue = urls.values()
    let count = 0
    async function worker() {
      for (const path of queue) {
        const response = await fetch(base + path, {
          headers: { Accept: 'image/avif,image/webp' },
          signal: AbortSignal.timeout(15000),
        })
        await response.arrayBuffer()
        if (response.ok && response.headers.get('content-type')?.startsWith('image/')) count++
      }
    }
    await Promise.all([worker(), worker()])
    console.log('Prepared ' + count + '/' + urls.size + ' responsive landing and catalogue images')
  } finally {
    server.close()
    if (temporary) await unlink(link)
    await app.close()
  }
}

// The normal on-demand optimizer is still available on a cache miss.
if (urls.size) await warm().catch((error) => console.warn('Landing image warmup skipped', error.message))
