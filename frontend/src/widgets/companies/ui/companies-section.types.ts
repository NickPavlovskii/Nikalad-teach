import type { Company } from '@/entities/company'

export interface CompaniesSectionProps {
  companies: Array<Company & { questionCount: number }>
}
