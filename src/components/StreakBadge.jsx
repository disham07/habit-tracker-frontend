function StreakBadge({ streak }) {
  return (
    <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm font-bold">
      🔥 {streak} days
    </span>
  )
}

export default StreakBadge