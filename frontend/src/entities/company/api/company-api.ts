import { http } from '@/shared/api/http'
import type { Company } from '../company.types'

export const companyApi = {
  async getList(): Promise<Company[]> {
    const { data } = await http.get<Company[]>('/companies')
    return data
  },

  async getBySlug(slug: string): Promise<Company> {
    const { data } = await http.get<Company>(`/companies/${slug}`)
    return data
  },
}
