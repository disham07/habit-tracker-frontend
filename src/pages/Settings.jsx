import { useState } from 'react'
import { habits as defaultHabits } from '../data/mockData'

function Settings() {
  const [habitList, setHabitList] = useState(() => {
    const saved = localStorage.getItem('habits')
    return saved ? JSON.parse(saved) : defaultHabits
  })
  const [name, setName] = useState('')
  const [icon, setIcon] = useState('⭐')
  const [timeOfDay, setTimeOfDay] = useState('morning')

  const addHabit = () => {
    if (name.trim() === '') return
    const newHabit = {
      id: habitList.length + 1,
      name: name,
      icon: icon,
      timeOfDay: timeOfDay,
      streak: 0,
      color: 'blue'
    }
    const updated = [...habitList, newHabit]
    setHabitList(updated)
    localStorage.setItem('habits', JSON.stringify(updated))
    setName('')
    setIcon('⭐')
  }

  const deleteHabit = (id) => {
    const updated = habitList.filter(h => h.id !== id)
    setHabitList(updated)
    localStorage.setItem('habits', JSON.stringify(updated))
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">⚙️ Settings</h1>
        <p className="text-gray-500 mt-1">Manage your habits</p>
      </div>

      {/* Add New Habit Form */}
      <div className="bg-white rounded-2xl shadow p-6 mb-6">
        <h2 className="text-lg font-bold text-gray-700 mb-4">Add New Habit</h2>

        <input
          type="text"
          placeholder="Habit name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border rounded-lg p-3 mb-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
        />

        <input
          type="text"
          placeholder="Icon emoji..."
          value={icon}
          onChange={(e) => setIcon(e.target.value)}
          className="w-full border rounded-lg p-3 mb-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
        />

        <div className="flex gap-3 mb-4">
          <button
            onClick={() => setTimeOfDay('morning')}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold ${
              timeOfDay === 'morning'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-600'
            }`}
          >
            🌅 Morning
          </button>
          <button
            onClick={() => setTimeOfDay('evening')}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold ${
              timeOfDay === 'evening'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-600'
            }`}
          >
            🌙 Evening
          </button>
        </div>

        <button
          onClick={addHabit}
          className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600"
        >
          + Add Habit
        </button>
      </div>

      {/* Habits List */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-lg font-bold text-gray-700 mb-4">Your Habits</h2>
        {habitList.map(habit => (
          <div
            key={habit.id}
            className="flex items-center justify-between p-3 border-b border-gray-100 last:border-0"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{habit.icon}</span>
              <div>
                <p className="font-semibold text-gray-800">{habit.name}</p>
                <p className="text-xs text-gray-400">{habit.timeOfDay}</p>
              </div>
            </div>
            <button
              onClick={() => deleteHabit(habit.id)}
              className="bg-red-100 text-red-500 px-3 py-1 rounded-lg text-sm hover:bg-red-200"
            >
              Delete
            </button>
          </div>
        ))}
      </div>

    </div>
  )
}

export default Settings