import { useState, type ReactNode } from 'react'
import Settings from './Settings'
import Dashboard from './Dashboard'
import Catalog from './Catalog'
import Workouts from './Workouts'
import Goals from './Goals'
import Templates from './Templates'
import Statistics from './Statistics'
import ActiveWorkout from './ActiveWorkout'
import WorkoutSummary from './WorkoutSummary'
import './App.css'

export type View = 'dashboard' | 'catalog' | 'workouts' | 'activeWorkout' | 'workoutSummary' | 'templates' | 'statistics' | 'goals' | 'settings'

const navigation: [View, string][] = [
  ['dashboard', '⌂'],
  ['catalog', '▦'],
  ['workouts', '↗'],
  ['templates', '▣'],
  ['statistics', '▥'],
  ['goals', '◆'],
  ['settings', '⚙'],
]

export default function App() {
  const [activeView, setActiveView] = useState<View>('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const navigate = (view: View) => {
    setActiveView(view)
    setSidebarOpen(false)
  }

  const pages: Record<View, { label: string; content: ReactNode }> = {
    dashboard: { label: 'Áttekintés', content: <Dashboard onNavigate={navigate} /> },
    catalog: { label: 'Gyakorlatok', content: <Catalog /> },
    workouts: { label: 'Edzésnapló', content: <Workouts onNavigate={navigate} /> },
    activeWorkout: { label: 'Aktív edzés', content: <ActiveWorkout onNavigate={navigate} /> },
    workoutSummary: { label: 'Edzésösszegzés', content: <WorkoutSummary onNavigate={navigate} /> },
    templates: { label: 'Sablonok', content: <Templates onNavigate={navigate} /> },
    statistics: { label: 'Statisztika', content: <Statistics /> },
    goals: { label: 'Célok', content: <Goals /> },
    settings: { label: 'Beállítások', content: <Settings /> },
  }

  return (
    <div className="app-shell">
      {sidebarOpen && <button className="nav-backdrop" aria-label="Menü bezárása" onClick={() => setSidebarOpen(false)} />}
      <aside className={sidebarOpen ? 'sidebar open' : 'sidebar'}>
        <div className="brand"><span className="brand-mark">F</span><span>FITNESS<span className="brand-accent">/</span>LOG</span></div>
        <nav aria-label="Fő navigáció">
          {navigation.map(([view, icon]) => (
            <button aria-current={activeView === view ? 'page' : undefined} className={activeView === view ? 'nav-item active' : 'nav-item'} key={view} onClick={() => navigate(view)}>
              <span className="nav-icon" aria-hidden="true">{icon}</span>{pages[view].label}
            </button>
          ))}
        </nav>
        <div className="sidebar-footer"><span className="avatar">T</span><div><strong>Tom</strong><small>Demo profil</small></div></div>
      </aside>
      <main className="main-content">
        <header className="topbar">
          <button aria-expanded={sidebarOpen} aria-label="Menü" className="mobile-menu" onClick={() => setSidebarOpen(!sidebarOpen)}>{sidebarOpen ? '×' : '☰'}</button>
          <span className="current-page">{pages[activeView].label}</span>
          <div className="topbar-actions"><span className="avatar">T</span></div>
        </header>
        <div className="page-content">{pages[activeView].content}</div>
      </main>
    </div>
  )
}
