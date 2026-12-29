import { useContext } from "react";
import { Link } from "react-router";
import { recipecontext } from "../context/RecipeContext";
import RecipeCard from "../components/RecipeCard";

const Home = () => {
  const { data } = useContext(recipecontext);

  const featuredRecipes = data.slice(0, 3);

  return (
    <main>
      {/* Hero Section */}
      <section className="grid items-center gap-10 py-8 md:grid-cols-2 md:py-16">
        <div>
          <p className="mb-5 text-sm font-medium uppercase tracking-[3px] text-[#b65f43]">
            A little taste of home
          </p>

          <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Good food.
            <br />
            <span className="text-[#b65f43]">Good memories.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-[#77746c]">
            Discover recipes, save the ones you love and share your own
            creations. Because every good meal starts somewhere.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/recipes"
              className="rounded-full bg-[#b65f43] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#984a33]"
            >
              Explore Recipes
              <i className="ri-arrow-right-line ml-2"></i>
            </Link>

            <Link
              to="/create"
              className="rounded-full border border-[#d9d1c5] px-7 py-3 text-sm font-medium text-[#292820] transition hover:bg-white"
            >
              Share a Recipe
            </Link>
          </div>
        </div>

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=1000&q=85"
            alt="Fresh homemade food served on a table"
            className="h-[300px] w-full rounded-2xl object-cover sm:h-[400px]"
          />

          <div className="absolute bottom-5 left-5 rounded-xl bg-[#faf8f3] px-5 py-3 shadow-lg">
            <p className="text-xs text-[#77746c]">Made with love</p>
            <p className="text-sm font-semibold">Shared with everyone.</p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="my-12 border-y border-[#e9e5dc] py-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm uppercase tracking-widest text-[#b65f43]">
              From your kitchen
            </p>

            <h2 className="mt-2 text-2xl font-semibold">
              Recipes worth making.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[#77746c]">
            From everyday meals to something special, keep all your favorite
            recipes in one place.
          </p>
        </div>
      </section>

      {/* Featured Recipes */}
      <section className="pb-16">
        <div className="mb-7 flex items-end justify-between gap-3">
          <div>
            <p className="text-sm text-[#b65f43]">Your collection</p>

            <h2 className="mt-1 text-2xl font-semibold">Recently added</h2>
          </div>

          <Link
            to="/recipes"
            className="text-sm text-[#b65f43] hover:underline"
          >
            View all
            <i className="ri-arrow-right-line ml-1"></i>
          </Link>
        </div>

        {featuredRecipes.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredRecipes.map((val) => (
              <RecipeCard key={val.id} val={val} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-[#d9d1c5] py-16 text-center">
            <i className="ri-book-open-line text-4xl text-[#b65f43]"></i>

            <h3 className="mt-4 text-lg font-semibold">
              Your collection starts here
            </h3>

            <p className="mt-2 text-sm text-[#77746c]">
              You haven't added any recipes yet.
            </p>

            <Link
              to="/create"
              className="mt-5 inline-block rounded-full bg-[#b65f43] px-6 py-2.5 text-sm text-white hover:bg-[#984a33]"
            >
              Add your first recipe
            </Link>
          </div>
        )}
      </section>
    </main>
  );
};

export default Home;
