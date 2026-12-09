import { useState } from 'react'
import { useStore } from '../data/store'
import type { WorkoutTemplate } from '../model'
import { newWorkout, sum } from '../utils'
import type { View } from './App'
import Card from './Card'
import SectionTitle from './SectionTitle'
import StateMessage from './StateMessage'
import Icon from './Icon'
import TemplateEditor from './TemplateEditor'

export default function Templates({ onNavigate }: { onNavigate: (view: View) => void }) {
  const { data, setData } = useStore()
  const [editingTemplate, setEditingTemplate] = useState<WorkoutTemplate | null>(null)

  const start = (template: WorkoutTemplate) => {
    setData({ ...data, activeWorkout: newWorkout(template) })
    onNavigate('activeWorkout')
  }

  return (
    <>
      <SectionTitle eyebrow="Készülj fel előre" title="Edzéssablonok" action={<button className="primary-button" onClick={() => setEditingTemplate({ id: '', name: '', exercises: [] })}><Icon name="add" /> Új sablon</button>} />
      {editingTemplate && <TemplateEditor key={editingTemplate.id} template={editingTemplate} onClose={() => setEditingTemplate(null)} />}
      {data.templates.length ? (
        <div className="template-grid">
          {data.templates.map((template) => (
            <Card className="template-card" key={template.id}>
              <div className="template-top">
                <span className="exercise-icon"><Icon name="assignment" /></span>
                <button className="text-button" onClick={() => setEditingTemplate(template)}>Szerkesztés</button>
              </div>
              <h3>{template.name}</h3>
              <p>{template.exercises.length} gyakorlat · {sum(template.exercises.map((exercise) => exercise.plannedSets.length))} tervezett szett</p>
              <div className="template-exercises">
                {template.exercises.map((exercise, index) => <span key={index}>{exercise.exerciseNameSnapshot}<small>{exercise.plannedSets.length} szett</small></span>)}
              </div>
              <button className="secondary-button full-width" disabled={!!data.activeWorkout} onClick={() => start(template)}>{data.activeWorkout ? 'Már fut egy edzés' : 'Edzés indítása'}</button>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="empty-state"><StateMessage kind="empty" title="Még nincsenek sablonjaid" description="Készíts sablont, hogy gyorsabban indíthasd a következő edzésedet." /></Card>
      )}
    </>
  )
}
