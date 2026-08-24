import { useQuery } from '@tanstack/react-query'
import { companyApi } from '../api/company-api'
import { companyKeys } from './company-keys'

export function useCompanies() {
  return useQuery({
    queryKey: companyKeys.list(),
    queryFn: () => companyApi.getList(),
  })
}

export function useCompany(slug: string | undefined) {
  return useQuery({
    queryKey: companyKeys.detail(slug ?? ''),
    queryFn: () => companyApi.getBySlug(slug!),
    enabled: Boolean(slug),
  })
}
