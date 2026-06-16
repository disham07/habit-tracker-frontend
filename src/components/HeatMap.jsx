import { logs } from '../data/mockData'
import { getHeatmapData, getColor } from '../utils/heatmap'
import dayjs from 'dayjs'

function HeatMap() {
  const heatmapData = getHeatmapData(logs)

  const days = []
  for (let i = 29; i >= 0; i--) {
    days.push(dayjs().subtract(i, 'day').format('YYYY-MM-DD'))
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow">
      <h2 className="text-lg font-bold mb-4">Last 30 Days</h2>
      <div className="grid grid-cols-10 gap-2">
        {days.map(date => (
          <div
            key={date}
            className={`w-8 h-8 rounded-md ${getColor(heatmapData[date])} cursor-pointer`}
            title={`${date}: ${heatmapData[date] || 0} habits done`}
          />
        ))}
      </div>
      <div className="flex items-center gap-2 mt-4 text-sm text-gray-500">
        <span>Less</span>
        <div className="w-4 h-4 rounded bg-gray-100" />
        <div className="w-4 h-4 rounded bg-green-200" />
        <div className="w-4 h-4 rounded bg-green-300" />
        <div className="w-4 h-4 rounded bg-green-400" />
        <div className="w-4 h-4 rounded bg-green-600" />
        <span>More</span>
      </div>
    </div>
  )
}

export default HeatMap