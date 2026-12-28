// Pure player transitions, independent of React, the map renderer and timers.
export type Player = { index: number; from: number; phase: 'travel' | 'read'; auto: boolean; run: number }
export type Action =
  | { type: 'restart' | 'pause' | 'resume' }
  | { type: 'select'; index: number }
  | { type: 'arrived' | 'advance'; run: number }
export function initialPlayer(index = -1): Player {
  return { index: Math.max(0, index), from: -1, phase: 'travel', auto: index < 0, run: 1 }
}
export function reducePlayer(state: Player, action: Action, count: number): Player {
  const travel = (index: number, auto: boolean, from = state.index): Player =>
    ({ index: Math.max(0, Math.min(count - 1, index)), from, phase: 'travel', auto, run: state.run + 1 })
  switch (action.type) {
    case 'restart': return travel(0, true, -1)
    case 'select': return travel(action.index, state.auto)
    case 'pause': return { ...state, auto: false }
    case 'resume': return { ...state, auto: true }
    case 'arrived':
      return state.phase === 'travel' && action.run === state.run ? { ...state, phase: 'read' } : state
    case 'advance':
      if (state.phase !== 'read' || !state.auto || action.run !== state.run) return state
      return state.index >= count - 1 ? travel(0, true, -1) : travel(state.index + 1, true)
  }
}
