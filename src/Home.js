function Home()
{
    return (

        <div className="home-page">

            <div className="home-hero">

                <h1>🍽️ Welcome to MealDB</h1>

                

                <img
                    src="https://www.themealdb.com/images/logo-small.png"
                    alt="MealDB"
                    className="home-logo"
                />

            </div>

            <div className="home-cards">

                <div className="home-card">
                    <h2>🍔 Fast Search</h2>
                    <p>Find any food instantly.</p>
                </div>

                <div className="home-card">
                    <h2>🌍 Global Meals</h2>
                    <p>Explore world cuisines.</p>
                </div>

                <div className="home-card">
                    <h2>⭐ Easy UI</h2>
                    <p>Simple and clean design.</p>
                </div>

            </div>

        </div>
    );
}

export default Home;