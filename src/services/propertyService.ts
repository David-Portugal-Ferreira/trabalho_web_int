import {
  appendFilter,
  entityPath,
  request,
  type Filter,
  type PageParams,
} from './apiClient'

export const PROPERTIES_ENTITY = 'properties'

export interface Page<T> {
  data: T[]
  page: number
  size: number
}

export const PropertyService = {
  // GET /{entity}/page?page=&size=&sort=&filter[...]=
  getPage: <T>(entity: string, { page = 1, size = 20, sort, filter }: PageParams = {}) => {
    const params = new URLSearchParams({ page: String(page), size: String(size) })
    if (sort) params.set('sort', sort)
    if (filter) appendFilter(params, filter)

    return request<Page<T>>(`${entityPath(entity)}/page?${params}`)
  },

  // GET /{entity}/count?filter[...]=
  getCount: async (entity: string, filter?: Filter): Promise<number> => {
    const params = new URLSearchParams()
    if (filter) appendFilter(params, filter)

    const query = params.size ? `?${params}` : ''
    const { count } = await request<{ count: number }>(`${entityPath(entity)}/count${query}`)
    return count
  },

  // GET /{entity}/{id}
  getById: <T>(entity: string, id: string | number): Promise<T> => {
    return request<T>(`${entityPath(entity)}/${encodeURIComponent(String(id))}`)
  },

  // POST /{entity} -> 201 com o registo criado (id gerado pelo servidor)
  create: async <T extends { id: unknown }>(entity: string, data: Omit<T, 'id'>): Promise<T> => {
    return request<T>(entityPath(entity), {
      method: 'POST',
      body: JSON.stringify(data),
    })
  },

  // PUT /{entity}/{id} -> 200
  update: async <T extends { id: unknown }>(
    entity: string,
    id: string | number,
    data: Omit<T, 'id'>,
  ): Promise<T> => {
    return request<T>(`${entityPath(entity)}/${encodeURIComponent(String(id))}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  },

  // DELETE /{entity}/{id} -> 204
  remove: async (entity: string, id: string | number) => {
    return request<void>(`${entityPath(entity)}/${encodeURIComponent(String(id))}`, {
      method: 'DELETE',
    })
  },
}
