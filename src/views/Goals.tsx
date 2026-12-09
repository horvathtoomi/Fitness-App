import { useState } from 'react'
import { useStore } from '../data/store'
import type { Goal } from '../model'
import { createId } from '../utils'
import Card from './Card'
import GoalProgress from './GoalProgress'
import SectionTitle from './SectionTitle'
import StateMessage from './StateMessage'

const emptyGoal: Goal = { id: '', name: '', type: 'workout-count', targetValue: 3, period: 'weekly' }

export default function Goals() {
  const { data, setData } = useStore()
  const [draft, setDraft] = useState<Goal | null>(null)

  function save(goal: Goal) {
    const goals = goal.id
      ? data.goals.map((item) => item.id === goal.id ? goal : item)
      : [...data.goals, { ...goal, id: createId() }]
    setData({ ...data, goals })
    setDraft(null)
  }

  return (
    <>
      <SectionTitle eyebrow="Következetesség" title="Célok" action={<button className="primary-button" onClick={() => setDraft(emptyGoal)}>+ Új cél</button>} />
      {draft && (
        <Card className="editor-card">
          <div className="section-title"><h3>{draft.id ? 'Cél szerkesztése' : 'Új heti cél'}</h3><button className="text-button" onClick={() => setDraft(null)}>Bezárás</button></div>
          <div className="form-grid">
            <label className="field-label">Cél neve<input value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} placeholder="Például: heti 3 edzés" /></label>
            <label className="field-label">Célérték<input value={draft.targetValue} onChange={(event) => setDraft({ ...draft, targetValue: Number(event.target.value) })} min="1" type="number" /></label>
            <label className="field-label">Cél típusa<select value={draft.type} onChange={(event) => setDraft({ ...draft, type: event.target.value as Goal['type'] })}><option value="workout-count">Edzések száma</option><option value="volume">Összvolumen</option></select></label>
          </div>
          <div className="form-actions"><button className="secondary-button" onClick={() => setDraft(null)}>Mégse</button><button className="primary-button" disabled={!draft.name || draft.targetValue < 1} onClick={() => save(draft)}>Mentés</button></div>
        </Card>
      )}
      {data.goals.length ? (
        <div className="goal-grid">
          {data.goals.map((goal) => (
            <Card className="large-goal" key={goal.id}>
              <span className="goal-symbol" aria-hidden="true">{goal.type === 'volume' ? '↗' : '◆'}</span>
              <h3>{goal.name}</h3>
              <p>Heti cél</p>
              <strong>{goal.targetValue.toLocaleString('hu-HU')} {goal.type === 'volume' ? data.settings.weightUnit : 'edzés'}</strong>
              <GoalProgress goal={goal} />
              <button className="text-button" onClick={() => setDraft(goal)}>Szerkesztés</button>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="empty-state"><StateMessage kind="empty" title="Még nincs kitűzött cél" description="Állíts be egy célt, és kövesd a heti haladásodat." /></Card>
      )}
    </>
  )
}
