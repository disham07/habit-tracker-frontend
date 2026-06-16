import { logs } from '../data/mockData'
import { habits as defaultHabits } from '../data/mockData'

function Log() {
  const savedHabits = localStorage.getItem('habits')
  const habits = savedHabits ? JSON.parse(savedHabits) : defaultHabits

  const getHabit = (habitId) => {
    return habits.find(h => h.id === habitId)
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">📋 Habit Log</h1>
        <p className="text-gray-500 mt-1">Your habit history</p>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left p-4 text-gray-600 font-semibold">Habit</th>
              <th className="text-left p-4 text-gray-600 font-semibold">Date</th>
              <th className="text-left p-4 text-gray-600 font-semibold">Note</th>
            </tr>
          </thead>
          <tbody>
            {logs.map(log => {
              const habit = getHabit(log.habitId)
              return (
                <tr key={log.id} className="border-t border-gray-100 hover:bg-gray-50">
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{habit?.icon}</span>
                      <span className="font-medium text-gray-800">{habit?.name}</span>
                    </div>
                  </td>
                  <td className="p-4 text-gray-500">{log.completedAt}</td>
                  <td className="p-4 text-gray-500">
                    {log.note ? log.note : <span className="text-gray-300">No note</span>}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

    </div>
  )
}

export default Log