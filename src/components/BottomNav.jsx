const TABS = [
  { id: 'wallet', label: 'Wallet', icon: '💳' },
  { id: 'nft',    label: 'NFTs',   icon: '🖼' },
  { id: 'swap',   label: 'Swap',   icon: '🔄' },
]

export default function BottomNav({ active, onChange }) {
  return (
    <nav className="bottom-nav" style={{ display: 'flex', borderTop: '1px solid #eee' }}>
      {TABS.map(t => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          style={{ flex: 1, opacity: active === t.id ? 1 : 0.5 }}
        >
          <div>{t.icon}</div>
          <div style={{ fontSize: 11 }}>{t.label}</div>
        </button>
      ))}
    </nav>
  )
}
