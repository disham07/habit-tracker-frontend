function ProgressRing({ completed, total }) {
  const percentage = (completed / total) * 100
  const radius = 50
  const circumference = 2 * Math.PI * radius
  const filled = ((100 - percentage) / 100) * circumference

  return (
    <div className="flex flex-col items-center">
      <svg width="120" height="120">
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="10"
        />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="#3b82f6"
          strokeWidth="10"
          strokeDasharray={circumference}
          strokeDashoffset={filled}
          strokeLinecap="round"
          transform="rotate(-90 60 60)"
        />
      </svg>
      <p className="text-lg font-bold mt-2">{completed}/{total} done</p>
    </div>
  )
}

export default ProgressRing