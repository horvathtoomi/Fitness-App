import { useState } from 'react'
import { mockAppData } from '../data/mockData'
import Card from './Card'
import SectionTitle from './SectionTitle'
import ExerciseCard from './ExerciseCard'
import StateMessage from './StateMessage'

export default function Catalog() {
  const [query, setQuery] = useState('')
  const [muscleGroup, setMuscleGroup] = useState('')
  const [equipment, setEquipment] = useState('')
  const [showExerciseForm, setShowExerciseForm] = useState(false)
  const muscleGroups = [...new Set(mockAppData.exercises.flatMap((exercise) => exercise.muscleGroups))].sort()
  const equipmentTypes = [...new Set(mockAppData.exercises.map((exercise) => exercise.equipment))].sort()
  const filteredExercises = mockAppData.exercises.filter((exercise) => {
    const matchesQuery = `${exercise.name} ${exercise.muscleGroups.join(' ')} ${exercise.equipment}`
      .toLocaleLowerCase('hu-HU')
      .includes(query.toLocaleLowerCase('hu-HU'))
    return matchesQuery
      && (!muscleGroup || exercise.muscleGroups.includes(muscleGroup))
      && (!equipment || exercise.equipment === equipment)
  })

  return (
    <>
      <SectionTitle eyebrow="Katalógus" title="Gyakorlatok" action={<button className="primary-button" onClick={() => setShowExerciseForm((current) => !current)}>+ Saját gyakorlat</button>} />
      {showExerciseForm && (
        <Card className="editor-card">
          <div className="section-title"><h3>Új saját gyakorlat</h3><button className="text-button" onClick={() => setShowExerciseForm(false)}>Bezárás</button></div>
          <div className="form-grid">
            <label className="field-label">Gyakorlat neve<input placeholder="Például: Evezés" /></label>
            <label className="field-label">Izomcsoport<input placeholder="Például: Hát" /></label>
            <label className="field-label">Eszköz<input placeholder="Például: Kábel" /></label>
            <label className="field-label">Megjegyzés<input placeholder="Opcionális" /></label>
          </div>
          <p className="form-note">Bemutató mód: a gyakorlatok mentése még nincs bekötve.</p>
          <div className="form-actions"><button className="secondary-button" onClick={() => setShowExerciseForm(false)}>Mégse</button><button className="primary-button" disabled>Mentés</button></div>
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
      {filteredExercises.length ? (
        <div className="exercise-grid">{filteredExercises.map((exercise) => <ExerciseCard exercise={exercise} key={exercise.id} />)}</div>
      ) : (
        <Card className="empty-state"><StateMessage kind="empty" title="Nincs találat" description="Próbálj más keresőszót vagy módosítsd a szűrőket." action={<button className="text-button" onClick={() => { setQuery(''); setMuscleGroup(''); setEquipment('') }}>Szűrők törlése</button>} /></Card>
      )}
    </>
  )
}