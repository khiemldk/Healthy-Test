import { create } from 'zustand'

type AuthStore = {
  isAuthenticated: boolean
}

const store = () => ({
  isAuthenticated: false,
})

const useAuthStore = create<AuthStore>(store)
export default useAuthStore

export function setAuthStore<T extends keyof AuthStore>(x: Pick<AuthStore, T>) {
  useAuthStore.setState(x)
}
