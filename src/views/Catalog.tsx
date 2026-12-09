import { useState } from 'react'
import { useStore } from '../data/store'
import { useExercises } from '../data/useExercises'
import { createId } from '../utils'
import Card from './Card'
import SectionTitle from './SectionTitle'
import ExerciseCard from './ExerciseCard'
import Icon from './Icon'
import StateMessage from './StateMessage'

const emptyForm = { name: '', muscleGroup: '', equipment: '' }

export default function Catalog() {
  const { data, setData } = useStore()
  const { exercises, status } = useExercises()
  const [query, setQuery] = useState('')
  const [muscleGroup, setMuscleGroup] = useState('')
  const [equipment, setEquipment] = useState('')
  const [form, setForm] = useState<typeof emptyForm | null>(null)
  const muscleGroups = [...new Set(exercises.flatMap((exercise) => exercise.muscleGroups))].sort()
  const equipmentTypes = [...new Set(exercises.flatMap((exercise) => exercise.equipment ?? []))].sort()
  const filteredExercises = exercises.filter((exercise) =>
    `${exercise.name} ${exercise.muscleGroups.join(' ')} ${exercise.equipment}`.toLowerCase().includes(query.toLowerCase())
    && (!muscleGroup || exercise.muscleGroups.includes(muscleGroup))
    && (!equipment || exercise.equipment === equipment))

  const save = ({ name, muscleGroup, equipment }: typeof emptyForm) => {
    setData({ ...data, exercises: [...data.exercises, { id: createId(), name, muscleGroups: muscleGroup ? [muscleGroup] : [], equipment: equipment || undefined, source: 'custom' }] })
    setForm(null)
  }

  return (
    <>
      <SectionTitle eyebrow="Katalógus" title="Gyakorlatok" action={<button className="primary-button" onClick={() => setForm(emptyForm)}><Icon name="add" /> Saját gyakorlat</button>} />
      {form && (
        <Card className="editor-card">
          <div className="section-title"><h3>Új saját gyakorlat</h3><button className="text-button" onClick={() => setForm(null)}>Bezárás</button></div>
          <div className="form-grid">
            <label className="field-label">Gyakorlat neve<input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Például: Evezés" /></label>
            <label className="field-label">Izomcsoport<input value={form.muscleGroup} onChange={(event) => setForm({ ...form, muscleGroup: event.target.value })} placeholder="Például: Hát" /></label>
            <label className="field-label">Eszköz<input value={form.equipment} onChange={(event) => setForm({ ...form, equipment: event.target.value })} placeholder="Például: Kábel" /></label>
          </div>
          <div className="form-actions"><button className="secondary-button" onClick={() => setForm(null)}>Mégse</button><button className="primary-button" disabled={!form.name} onClick={() => save(form)}>Mentés</button></div>
        </Card>
      )}
      <Card className="toolbar">
        <input aria-label="Gyakorlat keresése" placeholder="Keresés név, izomcsoport vagy eszköz alapján..." value={query} onChange={(event) => setQuery(event.target.value)} />
        <select aria-label="Szűrés izomcsoportra" value={muscleGroup} onChange={(event) => setMuscleGroup(event.target.value)}>
          <option value="">Minden izomcsoport</option>
          {muscleGroups.map((group) => <option key={group}>{group}</option>)}
        </select>
        <select aria-label="Szűrés eszközre" value={equipment} onChange={(event) => setEquipment(event.target.value)}>
          <option value="">Minden eszköz</option>
          {equipmentTypes.map((type) => <option key={type}>{type}</option>)}
        </select>
      </Card>
      {status === 'loading' && <Card className="empty-state"><StateMessage kind="loading" title="Katalógus betöltése" description="Gyakorlatok letöltése a wger API-ról..." /></Card>}
      {status === 'error' && <Card className="empty-state"><StateMessage kind="error" title="A katalógus nem érhető el" description="Csak a saját gyakorlataid látszanak." /></Card>}
      {filteredExercises.length ? (
        <div className="exercise-grid">{filteredExercises.map((exercise) => <ExerciseCard exercise={exercise} key={exercise.id} />)}</div>
      ) : (
        <Card className="empty-state"><StateMessage kind="empty" title="Nincs találat" description="Próbálj más keresőszót vagy módosítsd a szűrőket." /></Card>
      )}
    </>
  )
}
