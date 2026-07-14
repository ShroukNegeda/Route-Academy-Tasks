import { Link } from "react-router-dom";

export default function MealCard({ meal }) {
  return (
    <div className="bg-white rounded-3xl shadow-xl p-6 text-center transform hover:scale-105 hover:shadow-lg transition-all duration-200 group">
      <img 
        src={meal.strMealThumb} 
        className="w-40 h-40 rounded-full mx-auto -mt-24 border-8 border-white object-cover transition-transform duration-1000 group-hover:rotate-[360deg]"
      />
      <h3 className="text-2xl font-bold mt-6">{meal.strMeal}</h3>
      <p className="text-green-600 mt-2">
        🌍 {meal.strArea}
      </p>
      <Link 
        to={`/meal/${meal.idMeal}`} 
        className="inline-block mt-6 bg-green-500 text-white px-6 py-3 rounded-full transform hover:scale-105 hover:shadow-lg transition-all duration-200"
      >
        View Recipe
      </Link>
    </div>
  );
}
