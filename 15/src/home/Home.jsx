import { useEffect, useState } from "react";
import axios from "axios";
import Tabs from "./Tabs";
import MealCard from "./MealCard";

export default function Home() {
  const [meals, setMeals] = useState([]);
  const [categories, setCategories] = useState([]);
  const [active, setActive] = useState("All");

  async function getMeals() {
    const { data } = await axios.get(
      "https://www.themealdb.com/api/json/v1/1/search.php?s="
    );
    setMeals(data.meals);
  }

  async function getCategories() {
    const { data } = await axios.get(
      "https://www.themealdb.com/api/json/v1/1/categories.php"
    );
    setCategories(data.categories);
  }

  async function filterCategory(cat) {
    setActive(cat);
    if (cat === "All") {
      getMeals();
    } else {
      const { data } = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/filter.php?c=${cat}`
      );
      setMeals(data.meals);
    }
  }

  useEffect(() => {
    getMeals();
    getCategories();
  }, []);

  return (
    <>
      <h2 className="text-5xl font-bold text-orange-400 mb-10">
        Learn, Cook, Eat Your Food
      </h2>

      <Tabs
        categories={categories}
        active={active}
        onSelect={filterCategory}
      />

      <div className="grid md:grid-cols-3 gap-12 mt-20">
        {meals?.map(meal => (
          <MealCard key={meal.idMeal} meal={meal} />
        ))}
      </div>
    </>
  );
}
