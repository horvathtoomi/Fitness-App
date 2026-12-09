import { createContext, useContext, useEffect, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react'
import type { AppData } from '../model'
import { mockAppData } from './mockData'

const storageKey = 'fitness-app'

function loadData(): AppData {
  const saved = localStorage.getItem(storageKey)
  return saved ? JSON.parse(saved) : mockAppData
}

const StoreContext = createContext<{ data: AppData; setData: Dispatch<SetStateAction<AppData>> } | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState(loadData)

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(data))
  }, [data])

  return <StoreContext value={{ data, setData }}>{children}</StoreContext>
}

export function useStore() {
  return useContext(StoreContext)!
}
