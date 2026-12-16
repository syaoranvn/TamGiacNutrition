import { sql } from 'drizzle-orm'
import { getDb } from '@/db'
import { json } from '@/server/http'

export async function GET() {
  try {
    const db = await getDb()
    await db.execute(sql`select 1`)
    // `app` lets the iPhone app's server picker tell an TamGiacNutrition server from any other site
    return json({ ok: true, app: 'TamGiacNutrition' })
  } catch {
    return json({ ok: false }, { status: 503 })
  }
}
