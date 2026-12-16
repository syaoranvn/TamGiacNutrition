import { describe, expect, it } from 'vitest'
import { titleFor } from '@/components/DocTitle'

describe('document title', () => {
  it('puts the screen heading first', () => {
    expect(titleFor('Stats')).toBe('Stats · TamGiacNutrition')
    expect(titleFor('  Iron:\n good sources ')).toBe('Iron: good sources · TamGiacNutrition')
  })
  it('falls back to the app name', () => {
    expect(titleFor(null)).toBe('TamGiacNutrition')
    expect(titleFor('')).toBe('TamGiacNutrition')
    expect(titleFor('TamGiacNutrition')).toBe('TamGiacNutrition')
  })
})
