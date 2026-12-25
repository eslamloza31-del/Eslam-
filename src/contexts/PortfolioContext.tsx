import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { createDefaultPortfolioState, type PortfolioState } from '../lib/portfolioSchema';

interface PortfolioContextValue {
  portfolio: PortfolioState;
  isLoaded: boolean;
  adminOpen: boolean;
  openAdmin: () => void;
  closeAdmin: () => void;
  refreshPortfolio: () => Promise<void>;
  savePortfolioToBackend: (
    next: PortfolioState,
    token: string,
  ) => Promise<{ ok: true; portfolio: PortfolioState } | { ok: false; error: string; status: number }>;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [portfolio, setPortfolio] = useState<PortfolioState>(() => createDefaultPortfolioState());
  const [isLoaded, setIsLoaded] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);

  const refreshPortfolio = useCallback(async () => {
    try {
      const response = await fetch('/api/portfolio', { cache: 'no-store' });
      if (!response.ok) return;
      const json = (await response.json()) as { portfolio?: PortfolioState };
      if (json.portfolio && json.portfolio.branding && Array.isArray(json.portfolio.projects)) {
        setPortfolio(json.portfolio);
      }
    } catch {
      // Retain current state on transient network errors
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    void refreshPortfolio();
  }, [refreshPortfolio]);

  const savePortfolioToBackend = useCallback(
    async (
      next: PortfolioState,
      token: string,
    ): Promise<
      { ok: true; portfolio: PortfolioState } | { ok: false; error: string; status: number }
    > => {
      try {
        const response = await fetch('/api/portfolio', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ portfolio: next }),
        });
        const json = (await response.json().catch(() => ({}))) as {
          portfolio?: PortfolioState;
          error?: string;
        };
        if (!response.ok || !json.portfolio) {
          return {
            ok: false,
            error: json.error ?? 'Failed to save changes',
            status: response.status,
          };
        }
        setPortfolio(json.portfolio);
        return { ok: true, portfolio: json.portfolio };
      } catch {
        return { ok: false, error: 'Network error while saving', status: 0 };
      }
    },
    [],
  );

  return (
    <PortfolioContext.Provider
      value={{
        portfolio,
        isLoaded,
        adminOpen,
        openAdmin: () => setAdminOpen(true),
        closeAdmin: () => setAdminOpen(false),
        refreshPortfolio,
        savePortfolioToBackend,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return ctx;
}
