import { useEffect, useState } from 'react'
import { WagmiProvider } from 'wagmi'
import { QueryClientProvider, QueryClient } from '@tanstack/react-query'
import { wagmiConfig } from './wagmi'
import WalletApp from './components/WalletApp'
import BottomNav from './components/BottomNav'

const queryClient = new QueryClient()

export default function App() {
  const [activeTab, setActiveTab] = useState('wallet')
  const [tgUser, setTgUser] = useState(null)

  useEffect(() => {
    if (window.Telegram?.WebApp) {
      window.Telegram.WebApp.ready()
      window.Telegram.WebApp.expand()
      setTgUser(window.Telegram.WebApp.initDataUnsafe?.user ?? null)
    }
  }, [])

  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <div className="app" style={{ minHeight: '100vh', background: 'var(--tg-theme-bg-color)' }}>
          {tgUser && (
            <div className="header">
              <span>Hi, {tgUser.first_name}!</span>
            </div>
          )}
          <main className="content">
            {activeTab === 'wallet' && <WalletApp />}
          </main>
          <BottomNav active={activeTab} onChange={setActiveTab} />
        </div>
      </QueryClientProvider>
    </WagmiProvider>
  )
}
