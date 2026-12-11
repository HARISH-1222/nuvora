#!/usr/bin/env node
import { createReadStream, existsSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

const { values } = parseArgs({
  options: { port: { type: 'string', default: '4177' }, help: { type: 'boolean' } },
})

if (values.help) {
  console.log('Usage: zodiacs-playground [--port 4177]')
  process.exit(0)
}

const port = Number(values.port)
if (!/^\d+$/.test(values.port) || port > 65535) {
  console.error('Use a port between 0 and 65535. Port 0 chooses a free port.')
  process.exit(1)
}

const dist = fileURLToPath(new URL('../dist/', import.meta.url))
if (!existsSync(join(dist, 'index.html'))) {
  console.error('The playground build is missing. Build the package before running it.')
  process.exit(1)
}

const types = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
}

const server = createServer((request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end()
    return
  }

  const pathname = (request.url ?? '').split('?', 1)[0]
  const filename = pathname === '/' ? 'index.html' : pathname.slice(1)
  const type = types[extname(filename)]

  if ((filename !== 'index.html' && !/^assets\/[\w.-]+\.(css|js)$/.test(filename)) || !type) {
    response.writeHead(404).end()
    return
  }

  const stream = createReadStream(join(dist, filename))
  stream.once('error', () => {
    if (response.headersSent) response.destroy()
    else response.writeHead(404).end()
  })
  stream.once('open', () => {
    response.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-store' })
    if (request.method === 'HEAD') {
      stream.destroy()
      response.end()
    } else {
      stream.pipe(response)
    }
  })
  response.once('close', () => stream.destroy())
})

server.on('error', (error) => {
  console.error('Unable to start the playground: ' + error.message)
  process.exitCode = 1
})
server.listen(port, '127.0.0.1', () => {
  console.log('Zodiacs Playground: http://127.0.0.1:' + server.address().port + '/')
})
