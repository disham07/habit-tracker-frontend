import { Link } from "react-router-dom"

function Navbar() {
  return (
    <nav className="bg-gray-900 text-white p-4 flex justify-between items-center">
      
      <h1 className="text-xl font-bold">
        Habit Tracker
      </h1>

      <div className="space-x-4">
        <Link to="/" className="hover:text-blue-400">Today</Link>
        <Link to="/log" className="hover:text-blue-400">Log</Link>
        <Link to="/analytics" className="hover:text-blue-400">Analytics</Link>
        <Link to="/settings" className="hover:text-blue-400">Settings</Link>
      </div>

    </nav>
  )
}

export default Navbar