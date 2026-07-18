import React from 'react'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import Home from '@/app/page'

jest.mock('next/navigation', () => ({
  usePathname: () => '/',
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    prefetch: jest.fn(),
  }),
  useSearchParams: () => new URLSearchParams(),
}))

jest.mock('next/link', () => {
  const MockLink = ({ children, href }: { children: React.ReactNode, href: string }) => {
    return <a href={href}>{children}</a>
  }
  MockLink.displayName = 'Link'
  return MockLink
})

global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve({}),
    ok: true,
  })
) as jest.Mock

global.ResizeObserver = class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

jest.mock('@/components/user-provider', () => ({
  useUser: () => ({
    name: 'Test User',
    level: 1,
    title: 'Seedling',
    xp: 0,
    streak: 0,
    logs: [],
    addLog: jest.fn(),
  }),
  UserProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}))

jest.mock('@/app/actions/gemini', () => ({
  askAICoach: jest.fn().mockResolvedValue('Mock response'),
  parseLogActivity: jest.fn().mockResolvedValue({ category: 'General', amount: 0, unit: 'kg CO2' }),
  simulateFutureScenario: jest.fn().mockResolvedValue({ savings: 0, trees: 0, km: 0, kwh: 0 }),
  extractUploadData: jest.fn().mockResolvedValue({ provider: 'Mock', amount: 0, emissions: 0, period: '2023' }),
}))

describe('Landing Page Component Verification', () => {
  it('renders primary structural markup and core value proposition heading', () => {
    render(<Home />)
    const mainElement = screen.getByRole('main')
    expect(mainElement).toBeInTheDocument()
    
    const heading = screen.getByText(/Small Actions./i)
    expect(heading).toBeInTheDocument()
  })
})
