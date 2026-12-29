import RecipeCard from "../components/RecipeCard";

const Fav = () => {
  const favorite = JSON.parse(localStorage.getItem("fav") || "[]");

  const render = favorite.map((val) => <RecipeCard key={val.id} val={val} />);

  return (
    <main className="py-8">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-widest text-[#b65f43]">
          Saved with love
        </p>

        <h1 className="mt-2 text-4xl font-semibold">
          Your Favorites
          <i className="ri-heart-fill ml-3 text-2xl text-[#b65f43]"></i>
        </h1>

        <p className="mt-3 text-sm text-[#77746c]">
          Recipes you don't want to forget.
        </p>
      </div>

      {favorite.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 pb-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {render}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-[#d9d1c5] py-20 text-center">
          <i className="ri-heart-line text-4xl text-[#b65f43]"></i>

          <h2 className="mt-4 text-xl font-semibold">No favorites yet</h2>

          <p className="mt-2 text-sm text-[#77746c]">
            Save your favorite recipes and find them here.
          </p>
        </div>
      )}
    </main>
  );
};

export default Fav;
