import { useState } from 'react'
import { useStore } from '../data/store'
import { useExercises } from '../data/useExercises'
import { createId } from '../utils'
import Card from './Card'
import SectionTitle from './SectionTitle'
import ExerciseCard from './ExerciseCard'
import StateMessage from './StateMessage'

const emptyForm = { name: '', muscleGroup: '', equipment: '', notes: '' }

export default function Catalog() {
  const { data, setData } = useStore()
  const { exercises, status } = useExercises()
  const [query, setQuery] = useState('')
  const [muscleGroup, setMuscleGroup] = useState('')
  const [equipment, setEquipment] = useState('')
  const [form, setForm] = useState<typeof emptyForm | null>(null)
  const muscleGroups = [...new Set(exercises.flatMap((exercise) => exercise.muscleGroups))].sort()
  const equipmentTypes = [...new Set(exercises.flatMap((exercise) => exercise.equipment ?? []))].sort()
  const filteredExercises = exercises.filter((exercise) => {
    const matchesQuery = `${exercise.name} ${exercise.muscleGroups.join(' ')} ${exercise.equipment}`
      .toLocaleLowerCase('hu-HU')
      .includes(query.toLocaleLowerCase('hu-HU'))
    return matchesQuery
      && (!muscleGroup || exercise.muscleGroups.includes(muscleGroup))
      && (!equipment || exercise.equipment === equipment)
  })

  function save(values: typeof emptyForm) {
    const exercise = {
      id: createId(),
      name: values.name,
      muscleGroups: values.muscleGroup ? [values.muscleGroup] : [],
      equipment: values.equipment || undefined,
      notes: values.notes || undefined,
      source: 'custom' as const,
    }
    setData({ ...data, exercises: [...data.exercises, exercise] })
    setForm(null)
  }

  return (
    <>
      <SectionTitle eyebrow="Katalógus" title="Gyakorlatok" action={<button className="primary-button" onClick={() => setForm(emptyForm)}>+ Saját gyakorlat</button>} />
      {form && (
        <Card className="editor-card">
          <div className="section-title"><h3>Új saját gyakorlat</h3><button className="text-button" onClick={() => setForm(null)}>Bezárás</button></div>
          <div className="form-grid">
            <label className="field-label">Gyakorlat neve<input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Például: Evezés" /></label>
            <label className="field-label">Izomcsoport<input value={form.muscleGroup} onChange={(event) => setForm({ ...form, muscleGroup: event.target.value })} placeholder="Például: Hát" /></label>
            <label className="field-label">Eszköz<input value={form.equipment} onChange={(event) => setForm({ ...form, equipment: event.target.value })} placeholder="Például: Kábel" /></label>
            <label className="field-label">Megjegyzés<input value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} placeholder="Opcionális" /></label>
          </div>
          <div className="form-actions"><button className="secondary-button" onClick={() => setForm(null)}>Mégse</button><button className="primary-button" disabled={!form.name} onClick={() => save(form)}>Mentés</button></div>
        </Card>
      )}
      <Card className="toolbar">
        <label className="visually-hidden" htmlFor="exercise-search">Gyakorlat keresése</label>
        <input id="exercise-search" placeholder="Keresés név, izomcsoport vagy eszköz alapján..." value={query} onChange={(event) => setQuery(event.target.value)} />
        <label className="visually-hidden" htmlFor="muscle-filter">Szűrés izomcsoportra</label>
        <select id="muscle-filter" value={muscleGroup} onChange={(event) => setMuscleGroup(event.target.value)}>
          <option value="">Minden izomcsoport</option>
          {muscleGroups.map((group) => <option key={group} value={group}>{group}</option>)}
        </select>
        <label className="visually-hidden" htmlFor="equipment-filter">Szűrés eszközre</label>
        <select id="equipment-filter" value={equipment} onChange={(event) => setEquipment(event.target.value)}>
          <option value="">Minden eszköz</option>
          {equipmentTypes.map((type) => <option key={type} value={type}>{type}</option>)}
        </select>
      </Card>
      {status === 'loading' && <Card className="empty-state"><StateMessage kind="loading" title="Katalógus betöltése" description="Gyakorlatok letöltése a wger API-ról..." /></Card>}
      {status === 'error' && <Card className="empty-state"><StateMessage kind="error" title="A katalógus nem érhető el" description="Csak a saját gyakorlataid látszanak." /></Card>}
      {filteredExercises.length ? (
        <div className="exercise-grid">{filteredExercises.map((exercise) => <ExerciseCard exercise={exercise} key={exercise.id} />)}</div>
      ) : (
        <Card className="empty-state"><StateMessage kind="empty" title="Nincs találat" description="Próbálj más keresőszót vagy módosítsd a szűrőket." action={<button className="text-button" onClick={() => { setQuery(''); setMuscleGroup(''); setEquipment('') }}>Szűrők törlése</button>} /></Card>
      )}
    </>
  )
}
