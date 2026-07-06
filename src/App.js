import './App.css';
import Header from './Header';
import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {

  const [meals, setMeals] = useState([])

  useEffect(() => {
    getMeals()
  }, [])

  const getMeals = async () => {

    const res = await axios.get(
      "https://www.themealdb.com/api/json/v1/1/search.php?s="
    )

    setMeals(res.data.meals)
  }

  const searchMeal = async (mealName) => {

    const res = await axios.get(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${mealName}`
    )

    setMeals(res.data.meals)
  }

  return (
    <Header meals={meals} searchMeal={searchMeal}></Header>
  );
}

export default App;