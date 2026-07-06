import { useState } from "react";

function MealInfo(props)
{
    const [selectedMeal, setSelectedMeal] = useState(null);

    return (

        <div className="meal-page">

            <h1 className="meal-title">
                Meal Details 🍽️
            </h1>

            <table className="meal-table">

                <thead>

                    <tr>

                        <th>Image</th>

                        <th>Meal Name</th>

                        <th>Category</th>

                        <th>Country</th>

                    </tr>

                </thead>

                <tbody>

                    {
                        props.meals.map((m) => (

                            <tr key={m.idMeal}>

                                <td>

                                    <img
                                        src={m.strMealThumb}

                                        alt="meal"

                                        className="meal-img"

                                        onClick={() => setSelectedMeal(m)}

                                        style={{ cursor: "pointer" }}
                                    />

                                </td>

                                <td>
                                    {m.strMeal}
                                </td>

                                <td>
                                    {m.strCategory}
                                </td>

                                <td>
                                    {m.strArea}
                                </td>

                            </tr>

                        ))
                    }

                </tbody>

            </table>

            {/* RECIPE DETAILS */}

            {
                selectedMeal && (

                    <div className="recipe-box">

                        <h2>
                            {selectedMeal.strMeal}
                        </h2>

                        <img
                            src={selectedMeal.strMealThumb}

                            alt={selectedMeal.strMeal}

                            className="recipe-img"
                        />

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

                        <h3>
                            Recipe Instructions
                        </h3>

                        <p className="recipe-text">
                            {selectedMeal.strInstructions}
                        </p>

                    </div>

                )
            }

        </div>
    );
}

export default MealInfo;