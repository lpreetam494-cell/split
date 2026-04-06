import { Home, Users, BarChart, Settings } from "lucide-react";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 bg-white shadow-md p-5">
      <h1 className="text-2xl font-bold mb-8 text-blue-600">SplitUI</h1>

      <nav className="space-y-5">
        <Link to="/" className="flex items-center gap-3 hover:text-blue-500">
          <Home size={18} /> Dashboard
        </Link>

        <Link to="/groups" className="flex items-center gap-3 hover:text-blue-500">
          <Users size={18} /> Groups
        </Link>

        <Link to="/analytics" className="flex items-center gap-3 hover:text-blue-500">
          <BarChart size={18} /> Analytics
        </Link>

        <Link to="/settings" className="flex items-center gap-3 hover:text-blue-500">
          <Settings size={18} /> Settings
        </Link>
      </nav>
    </div>
  );
}