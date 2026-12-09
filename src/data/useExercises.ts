import { useEffect, useState } from 'react'
import type { Exercise } from '../model'
import { fetchExercises } from '../services/wger'
import { useStore } from './store'

export function useExercises() {
  const { data } = useStore()
  const [apiExercises, setApiExercises] = useState<Exercise[]>([])
  const [status, setStatus] = useState<'loading' | 'error' | 'ready'>('loading')

  useEffect(() => {
    fetchExercises()
      .then((exercises) => {
        setApiExercises(exercises)
        setStatus('ready')
      })
      .catch(() => setStatus('error'))
  }, [])

  return { exercises: [...data.exercises, ...apiExercises], status }
}
