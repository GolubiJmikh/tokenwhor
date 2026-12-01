import type { WalletSnapshot } from '../types/token'

const WALLET_KEY = 'tokenwhor.wallet'

export function loadWallet(): WalletSnapshot | null {
  try {
    const raw = localStorage.getItem(WALLET_KEY)
    return raw ? (JSON.parse(raw) as WalletSnapshot) : null
  } catch {
    return null
  }
}

export function saveWallet(snapshot: WalletSnapshot) {
  localStorage.setItem(WALLET_KEY, JSON.stringify(snapshot))
}
