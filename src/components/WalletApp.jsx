import { useAccount, useBalance, useConnect, useDisconnect } from 'wagmi'

export default function WalletApp() {
  const { address, isConnected } = useAccount()
  const { data: balance } = useBalance({ address })
  const { connect, connectors } = useConnect()
  const { disconnect } = useDisconnect()

  if (!isConnected) {
    return (
      <div className="connect-screen">
        <h2>Connect your wallet</h2>
        {connectors.map(c => (
          <button key={c.id} onClick={() => connect({ connector: c })}>
            {c.name}
          </button>
        ))}
      </div>
    )
  }

  return (
    <div className="wallet-screen">
      <div className="address">{address?.slice(0, 6)}…{address?.slice(-4)}</div>
      <div className="balance">
        {balance ? `${parseFloat(balance.formatted).toFixed(4)} ${balance.symbol}` : '—'}
      </div>
      <button onClick={() => disconnect()}>Disconnect</button>
    </div>
  )
}
