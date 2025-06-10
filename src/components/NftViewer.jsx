import { useState, useEffect } from 'react'
import { useAccount } from 'wagmi'

const ALCHEMY_BASE_URL = 'https://base-mainnet.g.alchemy.com/nft/v3'

async function fetchNFTs(address, apiKey) {
  const url = `${ALCHEMY_BASE_URL}/${apiKey}/getNFTsForOwner?owner=${address}&withMetadata=true&pageSize=20`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Alchemy error: ${res.status}`)
  return res.json()
}

export default function NftViewer() {
  const { address, isConnected } = useAccount()
  const [nfts, setNfts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!isConnected || !address) return
    const apiKey = import.meta.env.VITE_ALCHEMY_KEY
    if (!apiKey) { setError('VITE_ALCHEMY_KEY not set'); return }
    setLoading(true)
    fetchNFTs(address, apiKey)
      .then(data => setNfts(data.ownedNfts ?? []))
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [address, isConnected])

  if (!isConnected) return <p style={{ textAlign: 'center' }}>Connect wallet to view NFTs</p>
  if (loading) return <p style={{ textAlign: 'center' }}>Loading NFTs…</p>
  if (error) return <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>
  if (!nfts.length) return <p style={{ textAlign: 'center' }}>No NFTs on Base found</p>

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, padding: 12 }}>
      {nfts.map(nft => (
        <div key={`${nft.contract.address}-${nft.tokenId}`}
          style={{ borderRadius: 8, overflow: 'hidden', background: '#f5f5f5' }}>
          {nft.image?.thumbnailUrl
            ? <img src={nft.image.thumbnailUrl} alt={nft.name} style={{ width: '100%', aspectRatio: '1' }} />
            : <div style={{ width: '100%', aspectRatio: '1', background: '#ddd', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🖼</div>
          }
          <div style={{ padding: '4px 8px', fontSize: 12, fontWeight: 600 }}>
            {nft.name ?? `#${nft.tokenId}`}
          </div>
        </div>
      ))}
    </div>
  )
}
