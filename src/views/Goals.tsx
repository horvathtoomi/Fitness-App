import { useState } from 'react'
import { mockAppData } from '../data/mockData'
import type { Goal } from '../model'
import Card from './Card'
import GoalProgress from './GoalProgress'
import SectionTitle from './SectionTitle'
import StateMessage from './StateMessage'

export default function Goals() {
  const [showForm, setShowForm] = useState(false)
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null)

  return (
    <>
      <SectionTitle eyebrow="Következetesség" title="Célok" action={<button className="primary-button" onClick={() => { setEditingGoal(null); setShowForm((current) => !current) }}>+ Új cél</button>} />
      {showForm && (
        <Card className="editor-card">
          <div className="section-title"><h3>{editingGoal ? 'Cél szerkesztése' : 'Új heti cél'}</h3><button className="text-button" onClick={() => setShowForm(false)}>Bezárás</button></div>
          <div className="form-grid">
            <label className="field-label">Cél neve<input defaultValue={editingGoal?.name} placeholder="Például: heti 3 edzés" /></label>
            <label className="field-label">Célérték<input defaultValue={editingGoal?.targetValue} min="1" type="number" placeholder="3" /></label>
            <label className="field-label">Cél típusa<select defaultValue={editingGoal?.type ?? 'workout-count'}><option value="workout-count">Edzések száma</option><option value="volume">Összvolumen</option></select></label>
          </div>
          <p className="form-note">Bemutató mód: a célok módosítása még nem menthető.</p>
          <div className="form-actions"><button className="secondary-button" onClick={() => setShowForm(false)}>Mégse</button><button className="primary-button" disabled>Mentés</button></div>
        </Card>
      )}
      {mockAppData.goals.length ? (
        <div className="goal-grid">
          {mockAppData.goals.map((goal) => (
            <Card className="large-goal" key={goal.id}>
              <span className="goal-symbol" aria-hidden="true">{goal.type === 'volume' ? '↗' : '◆'}</span>
              <h3>{goal.name}</h3>
              <p>Heti cél</p>
              <strong>{goal.targetValue.toLocaleString('hu-HU')} {goal.type === 'volume' ? 'kg' : 'edzés'}</strong>
              <GoalProgress goal={goal} />
              <button className="text-button" onClick={() => { setEditingGoal(goal); setShowForm(true) }}>Szerkesztés</button>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="empty-state"><StateMessage kind="empty" title="Még nincs kitűzött cél" description="Állíts be egy célt, és kövesd a heti haladásodat." /></Card>
      )}
    </>
  )
}