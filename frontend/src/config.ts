export const API_BASE = '/api'

export function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE}${path}`
  return fetch(url, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  }).then(async (r) => {
    const json = await r.json().catch(() => ({}))
    if (!r.ok || json.success === false) {
      const msg = json.message || `Request failed: ${r.status}`
      throw new Error(msg)
    }
    return json.data as T
  })
}

export async function uploadFile(form: FormData): Promise<{ id: number; name: string; size: number }> {
  const r = await fetch(`${API_BASE}/uploads/upload.php`, {
    method: 'POST',
    credentials: 'include',
    body: form,
  })
  const json = await r.json()
  if (!r.ok || json.success === false) throw new Error(json.message || 'Upload failed')
  return json.data
}

