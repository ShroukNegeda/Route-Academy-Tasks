import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white p-6 shadow-xl">
      
       <img src="../public/logo-BfNap0Pe.png" alt="Home" style={{ width: '300px'}} />

      <div className="space-y-4">

        <Link to="/" className="block w-full bg-orange-400 text-white py-3 rounded-xl text-center transform hover:scale-105 hover:shadow-lg transition-all duration-200">
          🍽 Meals
        </Link>

        <Link to="/ingredients" className="block w-full border py-3 rounded-xl text-center transform hover:scale-105 hover:shadow-lg transition-all duration-200">
          🧂 Ingredients
        </Link>

        <Link to="/area" className="block w-full border py-3 rounded-xl text-center transform hover:scale-105 hover:shadow-lg transition-all duration-200">
          🌍 Area
        </Link>

      </div>
    </aside>
  );
}
