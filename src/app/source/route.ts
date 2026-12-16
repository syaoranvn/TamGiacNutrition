import { createReadStream, statSync } from 'node:fs'
import path from 'node:path'
import { Readable } from 'node:stream'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

// The running instance's source archive (AGPL section 13), public for the people using the service.
export async function GET() {
  const file = process.env.SOURCE_ARCHIVE || path.join(process.env.UPLOAD_DIR || './uploads', 'source.tar.gz')
  let size = 0
  try {
    const st = statSync(file)
    if (!st.isFile()) throw new Error('not a file')
    size = st.size
  } catch {
    return Response.json(
      { error: 'source archive not found', hint: 'Run scripts/source-archive.mjs or set SOURCE_ARCHIVE' },
      { status: 404 },
    )
  }
  const stream = Readable.toWeb(createReadStream(file)) as ReadableStream
  return new Response(stream, {
    headers: {
      'Content-Type': 'application/gzip',
      'Content-Length': String(size),
      'Content-Disposition': 'attachment; filename="TamGiacNutrition-source.tar.gz"',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}
