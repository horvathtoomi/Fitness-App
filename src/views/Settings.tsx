import { useStore } from '../data/store'
import type { Settings as SettingsModel } from '../model'
import Card from './Card'
import SectionTitle from './SectionTitle'
import Icon from './Icon'
import './Settings.css'

export default function Settings() {
  const { data, setData } = useStore()
  const settings = data.settings

  function updateSetting<Key extends keyof SettingsModel>(key: Key, value: SettingsModel[Key]) {
    setData({ ...data, settings: { ...settings, [key]: value } })
  }

  return (
    <>
      <SectionTitle eyebrow="Személyre szabás" title="Beállítások" />
      <Card className="settings-card">
        <div className="settings-section">
          <h3>Edzésbeállítások</h3>
          <div className="settings-row">
            <div><strong>Súly mértékegysége</strong><small>Az edzésnaplóban használt egység</small></div>
            <div className="segmented-control" aria-label="Súly mértékegysége">
              {(['kg', 'lb'] as const).map((unit) => (
                <button
                  aria-pressed={settings.weightUnit === unit}
                  className={settings.weightUnit === unit ? 'selected' : ''}
                  key={unit}
                  onClick={() => updateSetting('weightUnit', unit)}
                >
                  {unit}
                </button>
              ))}
            </div>
          </div>
          <div className="settings-row">
            <div><strong>Alapértelmezett pihenőidő</strong><small>Új szett után induló időzítő</small></div>
            <div className="stepper">
              <button aria-label="Pihenőidő csökkentése" onClick={() => updateSetting('defaultRestSeconds', Math.max(0, settings.defaultRestSeconds - 5))}><Icon name="remove" /></button>
              <output>{settings.defaultRestSeconds} mp</output>
              <button aria-label="Pihenőidő növelése" onClick={() => updateSetting('defaultRestSeconds', settings.defaultRestSeconds + 5)}><Icon name="add" /></button>
            </div>
          </div>
        </div>
        <div className="settings-section">
          <h3>Értesítések</h3>
          <label className="settings-row settings-toggle">
            <span><strong>Hangjelzés</strong><small>Jelzés a pihenőidő végén</small></span>
            <input checked={settings.soundEnabled} onChange={(event) => updateSetting('soundEnabled', event.target.checked)} type="checkbox" />
          </label>
          <label className="settings-row settings-toggle">
            <span><strong>Pihenőidő automatikus indítása</strong><small>Induljon el a visszaszámlálás egy szett után</small></span>
            <input checked={settings.autoStartRestTimer} onChange={(event) => updateSetting('autoStartRestTimer', event.target.checked)} type="checkbox" />
          </label>
        </div>
      </Card>
    </>
  )
}
