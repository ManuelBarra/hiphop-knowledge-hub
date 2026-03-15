/**
 * Shared mock factories for admin route tests.
 *
 * Philosophy: mock only the infrastructure (auth, DB), NEVER the route
 * handler itself. The tests call the real handler and assert real behavior.
 */

export const ADMIN_SESSION = {
  user: { id: 'admin-1', email: 'admin@test.com', role: 'admin', name: 'Admin' },
  expires: new Date(Date.now() + 3600 * 1000).toISOString(),
}

export const USER_SESSION = {
  user: { id: 'user-1', email: 'user@test.com', role: 'user', name: 'User' },
  expires: new Date(Date.now() + 3600 * 1000).toISOString(),
}

/** Build a real Request object for tests */
export function makeRequest(
  url: string,
  options: {
    method?: string
    body?: unknown
    params?: Record<string, string>
  } = {}
): Request {
  const { method = 'GET', body, params } = options
  const fullUrl = new URL(url, 'http://localhost:3000')
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      fullUrl.searchParams.set(k, v)
    }
  }
  return new Request(fullUrl.toString(), {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : {},
    body: body ? JSON.stringify(body) : undefined,
  })
}

/** Parse the JSON body from a NextResponse */
export async function parseResponse(res: Response) {
  const text = await res.text()
  try {
    return { status: res.status, body: JSON.parse(text) }
  } catch {
    return { status: res.status, body: text }
  }
}
