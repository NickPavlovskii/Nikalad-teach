export type CompanySlug = 'yandex' | 'vk' | 'sber' | 'ozon'

export interface Company {
  slug: CompanySlug
  name: string
  logoSrc?: string
  description?: string
  interviewNote?: string
}
