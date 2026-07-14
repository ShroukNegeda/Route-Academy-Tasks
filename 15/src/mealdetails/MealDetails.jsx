import axios from 'axios'
import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'


export default function MealDetails() {
const { id } = useParams()
const navigate = useNavigate()
const [meal, setMeal] = useState(null)


async function getMeal() {
const { data } = await axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
if (data.meals === null) {
navigate('/notfound')
} else {
setMeal(data.meals[0])
}
}


useEffect(() => {
getMeal()
}, [])


if (!meal) return null


return (
<div className='grid md:grid-cols-2 gap-6'>
<img src={meal.strMealThumb} className='rounded-xl' />
<div>
<h1 className='text-3xl font-bold mb-4'>{meal.strMeal}</h1>
<p className='mb-2'><b>Category:</b> {meal.strCategory}</p>
<p className='mb-2'><b>Area:</b> {meal.strArea}</p>
<p>{meal.strInstructions}</p>
</div>
</div>
)
}