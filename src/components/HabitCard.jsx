import { useState } from 'react'
import StreakBadge from './StreakBadge'
import LogModal from './LogModal'

function HabitCard({ habit, onComplete, isCompleted }) {
  const [showModal, setShowModal] = useState(false)

  return (
    <div>
      <div className={`flex items-center justify-between p-4 rounded-xl shadow mb-3 ${
        isCompleted ? 'bg-green-50 border border-green-200' : 'bg-white'
      }`}>
        <div className="flex items-center gap-3">
          <span className="text-2xl">{habit.icon}</span>
          <p className="font-semibold text-gray-800">{habit.name}</p>
        </div>
        <div className="flex items-center gap-3">
          <StreakBadge streak={habit.streak} />
          <button
            onClick={() => !isCompleted && setShowModal(true)}
            className={`px-3 py-1 rounded-lg text-sm font-semibold ${
              isCompleted
                ? 'bg-green-500 text-white cursor-default'
                : 'bg-blue-500 text-white hover:bg-blue-600'
            }`}
          >
            {isCompleted ? '✅ Done' : 'Done'}
          </button>
        </div>
      </div>

      {showModal && (
        <LogModal
          habit={habit}
          onClose={() => setShowModal(false)}
          onSave={(note) => {
            console.log('Saved note:', note)
            onComplete(habit.id)
            setShowModal(false)
          }}
        />
      )}
    </div>
  )
}

export default HabitCard