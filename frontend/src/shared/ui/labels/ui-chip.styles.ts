import styled from '@emotion/styled'
import type { UiChipTone } from './ui-chip.types'

export function chipBorderColor(tone: UiChipTone): string {
  return tone === 'brand' ? 'rgba(139, 92, 246, 0.45)' : 'rgba(148, 163, 184, 0.28)'
}

export function chipBackground(tone: UiChipTone): string {
  return tone === 'brand' ? 'rgba(139, 92, 246, 0.16)' : 'rgba(30, 41, 59, 0.8)'
}

export function chipTextColor(tone: UiChipTone): string {
  return tone === 'brand' ? '#c4b5fd' : '#cbd5e1'
}

export const UiChipRoot = styled('span', { label: 'ui-chip' })<{ $tone: UiChipTone }>`
  display: inline-flex;
  align-items: center;
  border-radius: 999px;
  padding: 0.2rem 0.65rem;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  border: 1px solid ${({ $tone }) => chipBorderColor($tone)};
  background: ${({ $tone }) => chipBackground($tone)};
  color: ${({ $tone }) => chipTextColor($tone)};
`
