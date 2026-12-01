import { useOutletContext } from 'react-router-dom'
import type { WalletState } from './useWallet'

/** Данные кошелька, переданные через <Outlet context={...} /> в Layout */
export function useWalletContext() {
  return useOutletContext<WalletState>()
}