import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { recipecontext } from "../context/RecipeContext";
import { useNavigate, useParams } from "react-router";
import { toast } from "react-toastify";

const SingleRecipe = () => {
  const { data, setData } = useContext(recipecontext);
  const navigate = useNavigate();

  const params = useParams();
  const recipe = data.find((recipe) => params.id == recipe.id);

  // Favorite State
  const [favorite, setFavorite] = useState(() => {
    try {
      const fav = JSON.parse(localStorage.getItem("fav")) || [];
      return Array.isArray(fav) ? fav : [];
    } catch {
      return [];
    }
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      image: recipe?.image,
      title: recipe?.title,
      chef: recipe?.chef,
      description: recipe?.description,
      ingredients: recipe?.ingredients,
      instructions: recipe?.instructions,
      category: recipe?.category,
    },
  });

  const SubmitHandler = (val) => {
    const index = data.findIndex((recipe) => recipe.id == params.id);

    const copydata = [...data];
    copydata[index] = { ...copydata[index], ...val };

    setData(copydata);
    localStorage.setItem("recipes", JSON.stringify(copydata));

    toast.success("Recipe Updated!");
  };

  const DeleteHandler = () => {
    const filterdata = data.filter((r) => r.id != params.id);

    setData(filterdata);
    localStorage.setItem("recipes", JSON.stringify(filterdata));

    const updatedFavs = favorite.filter((f) => f.id !== recipe.id);

    setFavorite(updatedFavs);
    localStorage.setItem("fav", JSON.stringify(updatedFavs));

    toast.error("Recipe Deleted!");
    navigate("/recipes");
  };

  const FavHandler = () => {
    const updatedFavs = [...favorite, recipe];

    setFavorite(updatedFavs);
    localStorage.setItem("fav", JSON.stringify(updatedFavs));

    toast.success("Added to favorites!");
  };

  // Remove Favorite
  const UnFavHandler = () => {
    const updatedFavs = favorite.filter((f) => f.id !== recipe.id);

    setFavorite(updatedFavs);
    localStorage.setItem("fav", JSON.stringify(updatedFavs));

    toast.info("Removed from favorites!");
  };

  // Check Favorite
  const isFavorite = favorite.some((f) => f.id === recipe?.id);

  const inputStyle =
    "mt-2 w-full rounded-lg border border-[#e5ded3] bg-white px-4 py-3 text-sm outline-none transition placeholder:text-[#aaa49a] focus:border-[#b65f43]";

  const labelStyle = "block text-sm font-medium text-[#49463e]";

  const errorStyle = "mt-1 block text-xs text-red-500";

  return recipe ? (
    <main className="py-8">
      <button
        type="button"
        onClick={() => navigate("/recipes")}
        className="mb-7 text-sm text-[#77746c] transition hover:text-[#b65f43]"
      >
        <i className="ri-arrow-left-line mr-2"></i>
        Back to recipes
      </button>

      <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Recipe Information */}
        <section>
          <div className="relative overflow-hidden rounded-2xl bg-[#eeeae1]">
            <img
              src={recipe.image}
              alt={recipe.title}
              className="h-[300px] w-full object-cover sm:h-[420px]"
            />

            <button
              type="button"
              aria-label={
                isFavorite ? "Remove from favorites" : "Add to favorites"
              }
              onClick={isFavorite ? UnFavHandler : FavHandler}
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-105"
            >
              <i
                className={`${
                  isFavorite
                    ? "ri-heart-fill text-red-500"
                    : "ri-heart-line text-[#b65f43]"
                } text-xl`}
              ></i>
            </button>
          </div>

          <div className="mt-6">
            <span className="rounded-full bg-[#f8eee8] px-4 py-1.5 text-xs capitalize text-[#b65f43]">
              {recipe.category}
            </span>

            <h1 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl">
              {recipe.title}
            </h1>

            <p className="mt-3 text-sm text-[#77746c]">
              <i className="ri-user-line mr-2 text-[#b65f43]"></i>
              Recipe by {recipe.chef}
            </p>

            <div className="my-7 border-t border-[#e9e5dc]" />

            <h2 className="text-xl font-semibold">About this recipe</h2>

            <p className="mt-3 text-sm leading-8 text-[#77746c]">
              {recipe.description}
            </p>

            <div className="my-7 border-t border-[#e9e5dc]" />

            <h2 className="text-xl font-semibold">Ingredients</h2>

            <p className="mt-3 whitespace-pre-line text-sm leading-8 text-[#77746c]">
              {recipe.ingredients}
            </p>

            <div className="my-7 border-t border-[#e9e5dc]" />

            <h2 className="text-xl font-semibold">Instructions</h2>

            <p className="mt-3 whitespace-pre-line text-sm leading-8 text-[#77746c]">
              {recipe.instructions}
            </p>
          </div>
        </section>

        {/* Edit Recipe Form */}
        <section className="rounded-2xl border border-[#e9e5dc] bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-7">
            <p className="text-sm uppercase tracking-widest text-[#b65f43]">
              Manage your recipe
            </p>

            <h2 className="mt-2 text-2xl font-semibold">Edit Recipe</h2>

            <p className="mt-2 text-sm text-[#77746c]">
              Make changes to your recipe details.
            </p>
          </div>

          <form onSubmit={handleSubmit(SubmitHandler)}>
            <div className="space-y-5">
              <div>
                <label className={labelStyle}>Image URL</label>
                <input
                  className={inputStyle}
                  {...register("image", {
                    required: "Enter image URL",
                  })}
                  type="url"
                  placeholder="Recipe image URL"
                />
                {errors.image && (
                  <small className={errorStyle}>{errors.image.message}</small>
                )}
              </div>

              <div>
                <label className={labelStyle}>Recipe Title</label>
                <input
                  className={inputStyle}
                  {...register("title", {
                    required: "Enter title",
                  })}
                  type="text"
                  placeholder="Recipe title"
                />
                {errors.title && (
                  <small className={errorStyle}>{errors.title.message}</small>
                )}
              </div>

              <div>
                <label className={labelStyle}>Chef Name</label>
                <input
                  className={inputStyle}
                  {...register("chef", {
                    required: "Enter chef name",
                  })}
                  type="text"
                  placeholder="Chef name"
                />
                {errors.chef && (
                  <small className={errorStyle}>{errors.chef.message}</small>
                )}
              </div>

              <div>
                <label className={labelStyle}>Description</label>
                <textarea
                  className={`${inputStyle} min-h-24 resize-y`}
                  {...register("description", {
                    required: "Enter description",
                  })}
                  placeholder="Recipe description"
                />
                {errors.description && (
                  <small className={errorStyle}>
                    {errors.description.message}
                  </small>
                )}
              </div>

              <div>
                <label className={labelStyle}>Ingredients</label>
                <textarea
                  className={`${inputStyle} min-h-28 resize-y`}
                  {...register("ingredients", {
                    required: "Enter ingredients",
                  })}
                  placeholder="Recipe ingredients"
                />
                {errors.ingredients && (
                  <small className={errorStyle}>
                    {errors.ingredients.message}
                  </small>
                )}
              </div>

              <div>
                <label className={labelStyle}>Instructions</label>
                <textarea
                  className={`${inputStyle} min-h-28 resize-y`}
                  {...register("instructions", {
                    required: "Enter instructions",
                  })}
                  placeholder="Cooking instructions"
                />
                {errors.instructions && (
                  <small className={errorStyle}>
                    {errors.instructions.message}
                  </small>
                )}
              </div>

              <div>
                <label className={labelStyle}>Category</label>
                <select className={inputStyle} {...register("category")}>
                  <option value="appetizers">Appetizers</option>
                  <option value="mainCourses">Main Courses</option>
                  <option value="Desserts">Desserts</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="mt-7 w-full rounded-full bg-[#b65f43] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#984a33]"
            >
              <i className="ri-save-line mr-2"></i>
              Update Recipe
            </button>

            <button
              type="button"
              onClick={DeleteHandler}
              className="mt-3 w-full rounded-full border border-red-200 px-5 py-3 text-sm text-red-500 transition hover:bg-red-50"
            >
              <i className="ri-delete-bin-line mr-2"></i>
              Delete Recipe
            </button>
          </form>
        </section>
      </div>
    </main>
  ) : (
    <div className="py-20 text-center text-sm text-[#77746c]">
      Loading recipe...
    </div>
  );
};

export default SingleRecipe;
