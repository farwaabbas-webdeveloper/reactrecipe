import { useState } from "react";

function App() {
  const [recipeName, setRecipeName] = useState("");
  const [recipes, setRecipes] = useState([]);

  async function getRecipes(e) {
    e.preventDefault();

    if (!recipeName.trim()) {
      alert("Please enter a recipe name");
      return;
    }

    try {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${recipeName}`,
      );

      const data = await response.json();

      if (data.meals) {
        setRecipes(data.meals);
      } else {
        setRecipes([]);
        alert("No recipes found!");
      }
    } catch (err) {
      console.log(err);
      alert("Something went wrong");
    }
  }

  return (
    <div className="min-h-screen bg-[#edf3f7] text-[#17212b]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10">
        {/* ================= HEADER ================= */}
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#17212b] text-white flex items-center justify-center text-lg font-black shadow-lg">
              R
            </div>

            <div>
              <h2 className="font-extrabold text-lg leading-none">
                Recipe<span className="text-[#ee705b]">Hub</span>
              </h2>

              <p className="text-[10px] uppercase tracking-[0.2em] text-[#8996a1] mt-1">
                Discover & Cook
              </p>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 border border-[#dce5eb] text-xs font-semibold text-[#64717c]">
            <span className="w-2 h-2 rounded-full bg-[#67b99b]"></span>
            Fresh recipes
          </div>
        </div>

        {/* ================= HERO ================= */}
        <section className="relative overflow-hidden rounded-[2rem] bg-[#17212b] max-w-3xl mx-auto px-6 py-8 sm:px-10 sm:py-9 mb-7 shadow-xl">
          {/* Decorative circles */}
          <div className="absolute -right-20 -top-24 w-72 h-72 rounded-full bg-[#344856] opacity-50"></div>

          <div className="absolute right-20 bottom-[-100px] w-64 h-64 rounded-full bg-[#ee705b] opacity-10"></div>

          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-[#b8c7d2] text-xs font-semibold tracking-wider mb-4">
              ✦ FOOD DISCOVERY
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-[1.05] tracking-tight">
              Cook something
              <span className="text-[#ee705b]"> amazing.</span>
            </h1>

            <p className="mt-4 max-w-xl text-[#a9b7c1] text-sm sm:text-base leading-relaxed">
              Search thousands of recipes and discover delicious meals from
              cuisines around the world.
            </p>
          </div>
        </section>

        {/* ================= SEARCH ================= */}
        <form
          onSubmit={getRecipes}
          className="relative z-20 max-w-lg mx-auto -mt-2 mb-14"
        >
          <div className="bg-white p-1.5 rounded-xl border border-[#dfe7ec] shadow-[0_10px_30px_rgba(23,33,43,0.12)] flex flex-row gap-2">
            <div className="flex-1 flex items-center">
              <span className="pl-4 text-[#8d9aa5] text-xl">⌕</span>

              <input
                type="text"
                placeholder="Search a dish, cuisine or ingredient..."
                value={recipeName}
                onChange={(e) => setRecipeName(e.target.value)}
                className="w-full px-3 py-2.5 bg-transparent outline-none text-[#17212b] placeholder:text-[#9aa5ad] text-sm sm:text-base"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg bg-[#ee705b] text-white font-bold text-sm sm:text-base hover:bg-[#df604b] transition-all duration-300"
            >
              Search
            </button>
          </div>
        </form>

        {recipes.length > 0 && (
          <div className="flex items-end justify-between mb-7">
            <div>
              <p className="text-[#ee705b] text-xs font-bold uppercase tracking-[0.18em] mb-2">
                Search Results
              </p>

              <h2 className="text-3xl font-black text-[#17212b]">
                Delicious discoveries
              </h2>
            </div>

            <span className="hidden sm:block text-sm text-[#87949e]">
              {recipes.length} recipes
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
          {recipes.map((meal) => (
            <div
              key={meal.idMeal}
              className="group bg-white rounded-3xl overflow-hidden border border-[#dfe7ec] shadow-[0_5px_20px_rgba(23,33,43,0.06)] hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(23,33,43,0.13)] transition-all duration-300"
            >
              {/* IMAGE */}
              <div className="relative h-60 overflow-hidden">
                <img
                  src={meal.strMealThumb}
                  alt={meal.strMeal}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"></div>

                <span className="absolute top-4 right-4 px-3 py-1.5 rounded-xl bg-white/90 backdrop-blur-md text-[#17212b] text-xs font-bold">
                  {meal.strCategory}
                </span>

                <span className="absolute bottom-4 left-4 text-white text-xs font-semibold">
                  {meal.strArea} cuisine
                </span>
              </div>

              <div className="p-5">
                <h2 className="text-xl font-extrabold text-[#17212b] mb-3 line-clamp-1">
                  {meal.strMeal}
                </h2>

                <div className="flex items-center gap-2 mb-5 text-sm text-[#7d8992]">
                  <span className="w-2 h-2 rounded-full bg-[#67b99b]"></span>
                  Popular recipe
                </div>

                <a
                  href={meal.strYoutube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#17212b] text-white font-semibold hover:bg-[#ee705b] transition-all duration-300"
                >
                  <span>▶</span>
                  Watch Recipe
                </a>
              </div>
            </div>
          ))}
        </div>

        {recipes.length === 0 && (
          <div className="text-center py-10">
            <div className="w-24 h-24 mx-auto mb-6 rounded-[2rem] bg-white border border-[#dfe7ec] shadow-sm flex items-center justify-center text-4xl">
              🍳
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-[#17212b]">
              Your kitchen needs an idea.
            </h2>

            <p className="mt-3 text-[#87949e]">
              Search above and let's find something delicious.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
