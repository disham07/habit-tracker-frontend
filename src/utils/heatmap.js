export function getHeatmapData(logs) {
  const heatmap = {}

  logs.forEach(log => {
    const date = log.completedAt
    if (heatmap[date]) {
      heatmap[date] += 1
    } else {
      heatmap[date] = 1
    }
  })

  return heatmap
}

export function getColor(count) {
  if (count === 0 || !count) return 'bg-gray-100'
  if (count === 1) return 'bg-green-200'
  if (count === 2) return 'bg-green-300'
  if (count === 3) return 'bg-green-400'
  return 'bg-green-600'
}