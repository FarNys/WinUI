import { useState } from 'react'

export type ChartLegendMode = 'static' | 'toggle' | 'highlight'
export type ChartSeriesState = 'visible' | 'hidden' | 'highlighted' | 'muted'

export function useChartLegend(mode: ChartLegendMode, seriesKeys: readonly string[]) {
  const [hiddenKeys, setHiddenKeys] = useState<ReadonlySet<string>>(() => new Set())
  const [highlightedKey, setHighlightedKey] = useState<string>()
  const activeHighlight = mode === 'highlight' && highlightedKey && seriesKeys.includes(highlightedKey)
    ? highlightedKey
    : undefined

  function getState(key: string): ChartSeriesState {
    if (mode === 'toggle' && hiddenKeys.has(key)) return 'hidden'
    if (activeHighlight) return key === activeHighlight ? 'highlighted' : 'muted'
    return 'visible'
  }

  function select(key: string) {
    if (mode === 'highlight') {
      setHighlightedKey((current) => current === key ? undefined : key)
    } else if (mode === 'toggle') {
      setHiddenKeys((current) => {
        const next = new Set(current)
        if (!next.delete(key)) next.add(key)
        return next
      })
    }
  }

  return { getState, select }
}
