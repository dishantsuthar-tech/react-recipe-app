import { useContext } from "react";
import { recipecontext } from "../context/RecipeContext";
import RecipeCard from "../components/RecipeCard";

const Recipes = () => {
  const { data } = useContext(recipecontext);

  return (
    <main className="py-8">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-widest text-[#b65f43]">
          Explore the collection
        </p>

        <h1 className="mt-2 text-4xl font-semibold">All Recipes</h1>

        <p className="mt-3 text-sm text-[#77746c]">
          Find something delicious to make today.
        </p>
      </div>

      {data.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 pb-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {data.map((val) => (
            <RecipeCard key={val.id} val={val} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-[#d9d1c5] py-20 text-center">
          <i className="ri-restaurant-line text-4xl text-[#b65f43]"></i>

          <h2 className="mt-4 text-xl font-semibold">No recipes found</h2>

          <p className="mt-2 text-sm text-[#77746c]">
            Start by adding your first recipe.
          </p>
        </div>
      )}
    </main>
  );
};

export default Recipes;
