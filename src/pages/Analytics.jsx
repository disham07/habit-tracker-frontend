import { logs, habits } from '../data/mockData'
import HeatMap from '../components/HeatMap'
import { Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'
import dayjs from 'dayjs'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

function Analytics() {

  // Last 7 days labels
  const last7Days = []
  for (let i = 6; i >= 0; i--) {
    last7Days.push(dayjs().subtract(i, 'day').format('MMM DD'))
  }

  // Count completions per day for last 7 days
  const last7Dates = []
  for (let i = 6; i >= 0; i--) {
    last7Dates.push(dayjs().subtract(i, 'day').format('YYYY-MM-DD'))
  }

  const weeklyCounts = last7Dates.map(date => {
    return logs.filter(log => log.completedAt === date).length
  })

  // Best day of week
  const dayCount = {}
  logs.forEach(log => {
    const day = dayjs(log.completedAt).format('dddd')
    dayCount[day] = (dayCount[day] || 0) + 1
  })
  const bestDay = Object.keys(dayCount).reduce(
    (a, b) => dayCount[a] > dayCount[b] ? a : b, 'None'
  )

  // Total completions
  const totalCompletions = logs.length

  // Chart data
  const chartData = {
    labels: last7Days,
    datasets: [
      {
        label: 'Habits Completed',
        data: weeklyCounts,
        backgroundColor: '#3b82f6',
        borderRadius: 8,
      }
    ]
  }

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { stepSize: 1 }
      }
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">📊 Analytics</h1>
        <p className="text-gray-500 mt-1">Your habit insights</p>
      </div>

      {/* Bar Chart */}
      <div className="bg-white rounded-2xl shadow p-6 mb-6">
        <h2 className="text-lg font-bold text-gray-700 mb-4">
          This Week
        </h2>
        <Bar data={chartData} options={chartOptions} />
      </div>

      {/* HeatMap */}
      <div className="mb-6">
        <HeatMap />
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 gap-4">

        {/* Best Day */}
        <div className="bg-white rounded-2xl shadow p-6">
          <p className="text-gray-500 text-sm mb-1">Best Day</p>
          <p className="text-2xl font-bold text-blue-500">{bestDay}</p>
          <p className="text-gray-400 text-xs mt-1">most habits done</p>
        </div>

        {/* Total Completions */}
        <div className="bg-white rounded-2xl shadow p-6">
          <p className="text-gray-500 text-sm mb-1">Total Done</p>
          <p className="text-2xl font-bold text-green-500">{totalCompletions}</p>
          <p className="text-gray-400 text-xs mt-1">all time completions</p>
        </div>

      </div>

    </div>
  )
}

export default Analytics