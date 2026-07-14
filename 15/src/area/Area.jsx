import { useEffect, useState } from "react";
import axios from "axios";

export default function Area() {
  const [areas, setAreas] = useState([]);

  async function getAreas() {
    const { data } = await axios.get(
      "https://www.themealdb.com/api/json/v1/1/list.php?a=list"
    );
    setAreas(data.meals);
  }

  useEffect(() => {
    getAreas();
  }, []);

  return (
    <>
      <h2 className="text-4xl font-bold mb-10">Areas</h2>

      <div className="grid md:grid-cols-4 gap-6">
        {areas.map((item, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow text-center"
          >
            🌍 {item.strArea}
          </div>
        ))}
      </div>
    </>
  );
}
