import { cn } from '@/lib/utils'

describe('Classname Utility (cn)', () => {
  it('correctly merges conditional and conflicting tailwind class declarations', () => {
    expect(cn('class1', 'class2')).toBe('class1 class2')
    expect(cn('class1', { class2: true, class3: false })).toBe('class1 class2')
    expect(cn('px-2 py-1 bg-red hover:bg-dark-red', 'p-3 bg-[#B91C1C]')).toBe('hover:bg-dark-red p-3 bg-[#B91C1C]')
  })
})
