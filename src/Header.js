import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./Home";
import MealInfo from "./MealInfo";
import SearchMeal from "./SearchMeal";

import './Header.css';

function Header(props)
{
    function searchMeal(mealName)
    {
        props.searchMeal(mealName);
    }

    return (

        <BrowserRouter>

            <div>

                <ul className="navbar">

                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/meals">Meals</Link></li>
                    <li><Link to="/search">Search Meal</Link></li>

                </ul>

                <Routes>

                    <Route path="/" element={<Home />} />

                    <Route path="/meals"
                        element={<MealInfo meals={props.meals} />}
                    />

                    <Route path="/search"
                        element={
                            <SearchMeal
                                searchMeal={searchMeal}
                                meals={props.meals}
                            />
                        }
                    />

                </Routes>

            </div>

        </BrowserRouter>
    );
}

export default Header;