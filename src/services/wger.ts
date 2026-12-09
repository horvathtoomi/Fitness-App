import type { Exercise } from '../model'

interface WgerExercise {
  id: number
  muscles: { name: string; name_en: string }[]
  equipment: { name: string }[]
  translations: { name: string; language: number }[]
}

const english = 2
let cache: Exercise[] | null = null

export async function fetchExercises() {
  if (cache) return cache
  const response = await fetch(`https://wger.de/api/v2/exerciseinfo/?language=${english}&limit=100`)
  if (!response.ok) throw new Error('A katalógus nem tölthető be')
  const json: { results: WgerExercise[] } = await response.json()
  cache = json.results
    .filter((item) => item.translations.some((translation) => translation.language === english))
    .map((item): Exercise => ({
      id: `wger-${item.id}`,
      name: item.translations.find((translation) => translation.language === english)!.name,
      muscleGroups: item.muscles.map((muscle) => muscle.name_en || muscle.name),
      equipment: item.equipment[0]?.name,
      source: 'api',
      externalId: String(item.id),
    }))
  return cache
}
