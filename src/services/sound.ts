
export function playBeep() {
  const context = new AudioContext()
  const oscillator = context.createOscillator()
  oscillator.frequency.value = 880
  oscillator.connect(context.destination)
  oscillator.start()
  oscillator.stop(context.currentTime + 0.5)
}
