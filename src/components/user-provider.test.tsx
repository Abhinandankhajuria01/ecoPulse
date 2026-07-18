import { renderHook, act } from '@testing-library/react'
import { render, screen } from '@testing-library/react'
import { UserProvider, useUser, Log } from './user-provider'

const mockStorage: Record<string, string> = {}
Object.defineProperty(window, 'localStorage', {
  value: {
    getItem: (key: string) => mockStorage[key] || null,
    setItem: (key: string, value: string) => {
      mockStorage[key] = value.toString()
    },
    clear: () => {
      for (const key in mockStorage) {
        delete mockStorage[key]
      }
    }
  },
  writable: true
})

const TestComponent = () => {
  const user = useUser();
  return (
    <div>
      <span data-testid="xp">{user.xp}</span>
      <span data-testid="streak">{user.streak}</span>
    </div>
  );
};

describe('UserProvider State Management', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('accurately computes experience points and progression tiers from activity history', () => {
    const { result } = renderHook(() => useUser(), { wrapper: UserProvider })

    expect(result.current.xp).toBe(0)
    expect(result.current.level).toBe(1)
    expect(result.current.title).toBe('Seedling')

    act(() => {
      result.current.addLog({
        text: 'Drove 10km',
        category: 'Travel',
        amount: 2.5,
        unit: 'kg CO₂'
      })
    })

    expect(result.current.xp).toBe(15)
    
    act(() => {
      for (let i = 0; i < 10; i++) {
        result.current.addLog({
          text: 'Test activity',
          category: 'Food',
          amount: 1,
          unit: 'kg CO₂'
        })
      }
    })

    expect(result.current.xp).toBe(165)
    expect(result.current.level).toBe(2)
  });

  it('safely recovers when encountering malformed JSON in local storage', () => {
    jest.spyOn(Storage.prototype, 'getItem').mockImplementation((key) => {
      if (key === 'ecoPulse_logs') return 'invalid json';
      return null;
    });

    render(
      <UserProvider>
        <TestComponent />
      </UserProvider>
    );

    expect(screen.getByTestId('xp').textContent).toBe('0');
  });

  it('updates state and recalculates metrics when recording a new entry', () => {
    let addLogFn: (logData: Omit<Log, "id" | "timestamp" | "date">) => void = () => {};
    const TestAddLog = () => {
      const user = useUser();
      addLogFn = user.addLog;
      return <span data-testid="xp">{user.xp}</span>;
    };

    render(
      <UserProvider>
        <TestAddLog />
      </UserProvider>
    );

    act(() => {
      addLogFn({ text: 'Test', category: 'Energy', amount: 10, unit: 'kWh' });
    });

    expect(screen.getByTestId('xp').textContent).toBe('15');
  });

  it('throws a descriptive context error when accessed outside provider boundary', () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<TestComponent />)).toThrow("useUser must be used within a UserProvider");
    (console.error as jest.Mock).mockRestore();
  });
});
