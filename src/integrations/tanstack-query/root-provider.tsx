import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import type { ReactNode } from 'react'

const queryClient = new QueryClient()

export function getContext() {
  return {
    queryClient,
  }
}

interface TanStackQueryProviderProps {
  children: ReactNode
}

export default function TanStackQueryProvider({
  children,
}: TanStackQueryProviderProps) {
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
}
