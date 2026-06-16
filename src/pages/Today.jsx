import { useState } from 'react'
import { logs } from '../data/mockData'
import { habits as defaultHabits } from '../data/mockData'
import HabitCard from '../components/HabitCard'
import ProgressRing from '../components/ProgressRing'

function Today() {
  const savedHabits = localStorage.getItem('habits')
  const habits = savedHabits ? JSON.parse(savedHabits) : defaultHabits

  const [completedIds, setCompletedIds] = useState([])

  const morningHabits = habits.filter(h => h.timeOfDay === 'morning')
  const eveningHabits = habits.filter(h => h.timeOfDay === 'evening')

  const todayLogs = logs.filter(
    l => l.completedAt === new Date().toISOString().split('T')[0]
  )

  const handleComplete = (habitId) => {
    if (!completedIds.includes(habitId)) {
      setCompletedIds([...completedIds, habitId])
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Good Morning! 👋</h1>
        <p className="text-gray-500 mt-1">Let's build those habits today</p>
      </div>

      {/* Progress Ring */}
      <div className="flex justify-center mb-8">
        <ProgressRing
          completed={todayLogs.length + completedIds.length}
          total={habits.length}
        />
      </div>

      {/* Morning Habits */}
      {morningHabits.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-700 mb-3">🌅 Morning</h2>
          {morningHabits.map(habit => (
            <HabitCard
              key={habit.id}
              habit={habit}
              onComplete={handleComplete}
              isCompleted={completedIds.includes(habit.id)}
            />
          ))}
        </div>
      )}

      {/* Evening Habits */}
      {eveningHabits.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-700 mb-3">🌙 Evening</h2>
          {eveningHabits.map(habit => (
            <HabitCard
              key={habit.id}
              habit={habit}
              onComplete={handleComplete}
              isCompleted={completedIds.includes(habit.id)}
            />
          ))}
        </div>
      )}

    </div>
  )
}

export default Today