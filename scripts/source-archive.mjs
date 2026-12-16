#!/usr/bin/env node
// Build the source archive /source serves (AGPL section 13). Usage:
//   node scripts/source-archive.mjs [ref] [out]
// Defaults: ref HEAD, out ./uploads/source.tar.gz. Point SOURCE_ARCHIVE at another path to serve it.
import { spawnSync } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const ref = process.argv[2] || 'HEAD'
const out = path.resolve(process.argv[3] || path.join(root, 'uploads', 'source.tar.gz'))
mkdirSync(path.dirname(out), { recursive: true })
const r = spawnSync('git', ['-C', root, 'archive', '--format=tar.gz', '-o', out, ref], { stdio: 'inherit' })
if (r.status !== 0) {
  console.error('git archive failed. Commit the changes first so they are in the archive.')
  process.exit(r.status || 1)
}
console.log('source archive written to', out)
