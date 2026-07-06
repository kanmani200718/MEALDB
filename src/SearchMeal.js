import { useState } from "react";

function SearchMeal(props)
{
    const [mealName, setMealName] = useState("");

    const [searchType, setSearchType] = useState("name");

    const [suggestions, setSuggestions] = useState([]);

    const [selectedMeal, setSelectedMeal] = useState(null);

    // SEARCH FUNCTION

    function mealHandler(event)
    {
        const value = event.target.value.toLowerCase();

        setMealName(event.target.value);

        let filtered = [];

        // SEARCH BY MEAL NAME

        if(searchType === "name")
        {
            filtered = props.meals.filter(m =>

                m.strMeal &&
                m.strMeal.toLowerCase().includes(value)

            );
        }

        // SEARCH BY CATEGORY

        else if(searchType === "category")
        {
            filtered = props.meals.filter(m =>

                m.strCategory &&
                m.strCategory.toLowerCase().includes(value)

            );
        }

        // SEARCH BY COUNTRY

        else if(searchType === "country")
        {
            filtered = props.meals.filter(m =>

                m.strArea &&
                m.strArea.toLowerCase().includes(value)

            );
        }

        setSuggestions(filtered);

        if(filtered.length > 0)
        {
            setSelectedMeal(filtered[0]);
        }
        else
        {
            setSelectedMeal(null);
        }
    }

    // SELECT SUGGESTION

    function selectMeal(meal)
    {
        setSelectedMeal(meal);

        if(searchType === "name")
        {
            setMealName(meal.strMeal);
        }

        else if(searchType === "category")
        {
            setMealName(meal.strCategory);
        }

        else
        {
            setMealName(meal.strArea);
        }

        setSuggestions([]);
    }

    return (

        <div className="search-page">

            <h1 className="search-title">
                Search Meals 🍔
            </h1>

            {/* SEARCH OPTION */}

            <select
                className="search-select"
                value={searchType}
                onChange={(e) => setSearchType(e.target.value)}
            >

                <option value="name">
                    Meal Name
                </option>

                <option value="category">
                    Category
                </option>

                <option value="country">
                    Country
                </option>

            </select>

            {/* SEARCH BOX */}

            <div className="search-box-container">

                <input
                    type="text"
                    placeholder="Type here..."
                    value={mealName}
                    onChange={mealHandler}
                />

                {/* SUGGESTIONS */}

                {
                    suggestions.length > 0 && (

                        <ul className="suggestions-box">

                            {

                                [...new Set(

                                    suggestions.map(m =>

                                        searchType === "name"

                                        ? m.strMeal

                                        : searchType === "category"

                                        ? m.strCategory

                                        : m.strArea
                                    )

                                )]

                                .map((item, index) => (

                                    <li
                                        key={index}
                                        onClick={() => {

                                            setMealName(item);

                                            const meal = suggestions.find(m =>

                                                searchType === "name"

                                                ? m.strMeal === item

                                                : searchType === "category"

                                                ? m.strCategory === item

                                                : m.strArea === item
                                            );

                                            setSelectedMeal(meal);

                                            setSuggestions([]);
                                        }}
                                    >

                                        {item}

                                    </li>

                                ))
                            }

                        </ul>

                    )
                }

            </div>

            {/* SELECTED MEAL CARD */}

            {
                selectedMeal && (

                    <div className="meal-card">

                        <img
                            src={selectedMeal.strMealThumb}
                            alt={selectedMeal.strMeal}
                        />

                        <div className="meal-details">

                            <h2>
                                {selectedMeal.strMeal}
                            </h2>

                            <p>
                                <b>Category:</b>
                                {" "}
                                {selectedMeal.strCategory}
                            </p>

                            <p>
                                <b>Country:</b>
                                {" "}
                                {selectedMeal.strArea}
                            </p>

                            <p className="instructions">
                                {selectedMeal.strInstructions}
                            </p>

                        </div>

                    </div>

                )
            }

        </div>
    );
}

export default SearchMeal;