import { useEffect, useState } from "react";
import axios from "axios";

export default function Ingredients() {
  const [ingredients, setIngredients] = useState([]);

  async function getIngredients() {
    const { data } = await axios.get(
      "https://www.themealdb.com/api/json/v1/1/list.php?i=list"
    );
    setIngredients(data.meals);
  }

  useEffect(() => {
    getIngredients();
  }, []);

  return (
    <>
      <h2 className="text-4xl font-bold mb-10">Ingredients</h2>

      <div className="grid md:grid-cols-4 gap-6">
        {ingredients.map((item, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow text-center"
          >
            <h3 className="font-bold">{item.strIngredient}</h3>
          </div>
        ))}
      </div>
    </>
  );
}
