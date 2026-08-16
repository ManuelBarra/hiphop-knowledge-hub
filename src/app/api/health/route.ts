import { NextResponse } from 'next/server'

// Healthcheck para Railway — responde 200 sin tocar la base de datos,
// así el deploy no falla si la DB tarda en estar lista.
export async function GET() {
  return NextResponse.json({ status: 'ok' })
}
