import { useEffect, useRef, useState, type ReactNode } from 'react'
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

export type View =
  | 'dashboard'
  | 'catalog'
  | 'workouts'
  | 'activeWorkout'
  | 'workoutSummary'
  | 'templates'
  | 'statistics'
  | 'goals'
  | 'settings'

const navigation: { view: View; label: string; icon: string }[] = [
  { view: 'dashboard', label: 'Áttekintés', icon: '⌂' },
  { view: 'catalog', label: 'Gyakorlatok', icon: '▦' },
  { view: 'workouts', label: 'Edzésnapló', icon: '↗' },
  { view: 'templates', label: 'Sablonok', icon: '▣' },
  { view: 'statistics', label: 'Statisztika', icon: '▥' },
  { view: 'goals', label: 'Célok', icon: '◆' },
  { view: 'settings', label: 'Beállítások', icon: '⚙' },
]

export default function App() {
  const [activeView, setActiveView] = useState<View>('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const firstNavItemRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!sidebarOpen) return
    firstNavItemRef.current?.focus()
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSidebarOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [sidebarOpen])

  const navigate = (view: View) => {
    setActiveView(view)
    if (sidebarOpen) menuButtonRef.current?.focus()
    setSidebarOpen(false)
  }

  const activeLabel =
    navigation.find((item) => item.view === activeView)?.label
    ?? (activeView === 'activeWorkout' ? 'Aktív edzés' : 'Edzésösszegzés')

  let content: ReactNode
  switch (activeView) {
    case 'catalog':
      content = <Catalog />
      break
    case 'workouts':
      content = <Workouts onNavigate={navigate} />
      break
    case 'activeWorkout':
      content = <ActiveWorkout onNavigate={navigate} />
      break
    case 'workoutSummary':
      content = <WorkoutSummary onNavigate={navigate} />
      break
    case 'templates':
      content = <Templates onNavigate={navigate} />
      break
    case 'statistics':
      content = <Statistics />
      break
    case 'goals':
      content = <Goals />
      break
    case 'settings':
      content = <Settings />
      break
    default:
      content = <Dashboard onNavigate={navigate} />
  }

  return (
    <div className="app-shell">
      {sidebarOpen && <button className="nav-backdrop" aria-label="Menü bezárása" onClick={() => { setSidebarOpen(false); menuButtonRef.current?.focus() }} />}
      <aside className={sidebarOpen ? 'sidebar open' : 'sidebar'}>
        <div className="brand"><span className="brand-mark">F</span><span>FITNESS<span className="brand-accent">/</span>LOG</span></div>
        <nav aria-label="Fő navigáció" id="primary-navigation">
          {navigation.map(({ view, label, icon }) => (
            <button
              aria-current={activeView === view ? 'page' : undefined}
              className={activeView === view ? 'nav-item active' : 'nav-item'}
              key={view}
              onClick={() => navigate(view)}
              ref={view === 'dashboard' ? firstNavItemRef : undefined}
            >
              <span className="nav-icon" aria-hidden="true">{icon}</span>{label}
            </button>
          ))}
        </nav>
        <div className="sidebar-footer"><span className="avatar">T</span><div><strong>Tom</strong><small>Demo profil</small></div></div>
      </aside>
      <main className="main-content">
        <header className="topbar">
          <button
            aria-controls="primary-navigation"
            aria-expanded={sidebarOpen}
            aria-label={sidebarOpen ? 'Menü bezárása' : 'Menü megnyitása'}
            className="mobile-menu"
            onClick={() => setSidebarOpen((open) => !open)}
            ref={menuButtonRef}
          >
            {sidebarOpen ? '×' : '☰'}
          </button>
          <span className="current-page">{activeLabel}</span>
          <div className="topbar-actions"><span className="avatar" aria-label="Tom profilja">T</span></div>
        </header>
        <div className="page-content">{content}</div>
      </main>
    </div>
  )
}
