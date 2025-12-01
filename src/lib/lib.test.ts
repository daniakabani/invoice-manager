import { cn } from './utils'

describe('cn utility', () => {
  it('should merge tailwind classes correctly', () => {
    const result = cn('p-4', 'text-center', 'p-2')
    // tailwind-merge should resolve p-4 and p-2 collision to the last one
    expect(result).toContain('p-2')
    expect(result).not.toContain('p-4')
    expect(result).toContain('text-center')
  })

  it('should handle conditional classes', () => {
    const result = cn('text-red-500', false && 'bg-blue-500', true && 'bg-green-500')
    expect(result).toContain('text-red-500')
    expect(result).not.toContain('bg-blue-500')
    expect(result).toContain('bg-green-500')
  })
})
