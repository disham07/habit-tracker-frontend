import { useState } from 'react'

function LogModal({ habit, onClose, onSave }) {
  const [note, setNote] = useState('')

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl p-6 w-80 shadow-xl">
        <h2 className="text-xl font-bold mb-2">✅ Habit Completed!</h2>
        <p className="text-gray-500 mb-4">{habit.name}</p>

        <p className="font-semibold mb-2">Add a note? (optional)</p>
        <textarea
          className="w-full border rounded-lg p-2 text-sm mb-4"
          placeholder="How did it go?"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 border border-gray-300 rounded-lg py-2 text-gray-600"
          >
            Skip
          </button>
          <button
            onClick={() => onSave(note)}
            className="flex-1 bg-blue-500 text-white rounded-lg py-2"
          >
            Save Log
          </button>
        </div>
      </div>
    </div>
  )
}

export default LogModal