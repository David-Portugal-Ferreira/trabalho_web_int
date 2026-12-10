const BASE_URL = import.meta.env.VITE_API_URL || 'https://ipt-int-web-api-2im4.onrender.com'

export const TOKEN_KEY = 'authToken'

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

export type Filter = Record<string, unknown>

export interface PageParams {
  page?: number // >= 1, default 1
  size?: number // 1..100, default 20
  sort?: string // "campo:asc,outro:desc"
  filter?: Filter // ex.: { category: 'Moradia', price: { $gt: 100000 } }
}

// Serializa filtros no estilo deepObject: filter[price][$gt]=100000
export function appendFilter(params: URLSearchParams, filter: Filter, prefix = 'filter') {
  for (const [key, value] of Object.entries(filter)) {
    const name = `${prefix}[${key}]`
    if (value === undefined) continue
    if (Array.isArray(value)) {
      value.forEach((v) => params.append(name, String(v)))
    } else if (value !== null && typeof value === 'object') {
      appendFilter(params, value as Filter, name)
    } else {
      params.append(name, String(value))
    }
  }
}

export const entityPath = (entity: string) => `/${encodeURIComponent(entity)}`

export async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem(TOKEN_KEY)
  const res = await fetch(`${BASE_URL}${path}`, {
    ...init,
    headers: {
      ...(init.body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init.headers,
    },
  })

  if (!res.ok) {
    let message = res.statusText
    try {
      message = (await res.json()).error ?? message
    } catch {
      /* corpo sem JSON */
    }
    throw new ApiError(res.status, message)
  }

  return res.status === 204 ? (undefined as T) : res.json()
}
