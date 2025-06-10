import { useSendTransaction, useWaitForTransactionReceipt } from 'wagmi'
import { parseEther } from 'viem'

export function useSendToken() {
  const { sendTransaction, data: txHash, isPending, error } = useSendTransaction()
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash: txHash })

  const send = (to, amountEth) => {
    sendTransaction({ to, value: parseEther(String(amountEth)) })
  }

  return { send, txHash, isPending, isConfirming, isSuccess, error }
}
