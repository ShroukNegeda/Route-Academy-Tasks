import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout";
import Home from "./home/Home";
import MealDetails from "./mealdetails/MealDetails";
import NotFound from "./notfound/NotFound";
import Ingredients from "./ingredients/Ingredients";
import Area from "./area/Area";
import Footer from './layout/Footer';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="ingredients" element={<Ingredients />} />
          <Route path="area" element={<Area />} />
          <Route path="meal/:id" element={<MealDetails />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
