import { nanoid } from "nanoid";
import { useContext } from "react";
import { useForm } from "react-hook-form";
import { recipecontext } from "../context/RecipeContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";

const Create = () => {
  const navigate = useNavigate();
  const { data, setData } = useContext(recipecontext);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const SubmitHandler = (val) => {
    val.id = nanoid();

    const copydata = [...data];
    copydata.push(val);

    setData(copydata);
    localStorage.setItem("recipes", JSON.stringify(copydata));

    reset();

    toast.success("New recipe created!");
    navigate("/recipes");
  };

  const inputStyle =
    "mt-2 w-full rounded-lg border border-[#e5ded3] bg-white px-4 py-3 text-sm outline-none transition placeholder:text-[#aaa49a] focus:border-[#b65f43]";

  const labelStyle = "block text-sm font-medium text-[#49463e]";

  const errorStyle = "mt-1 block text-xs text-red-500";

  return (
    <main className="mx-auto max-w-3xl py-8">
      <div className="mb-9">
        <p className="text-sm uppercase tracking-widest text-[#b65f43]">
          Share something delicious
        </p>

        <h1 className="mt-2 text-4xl font-semibold">Create a Recipe</h1>

        <p className="mt-3 text-sm leading-7 text-[#77746c]">
          Have a recipe you love? Add it to your collection and keep it for
          later.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(SubmitHandler)}
        className="rounded-2xl border border-[#e9e5dc] bg-white p-5 shadow-sm sm:p-8"
      >
        <div className="space-y-6">
          <div>
            <label className={labelStyle}>Recipe Image URL</label>
            <input
              className={inputStyle}
              {...register("image", {
                required: "Enter image URL",
              })}
              type="url"
              placeholder="https://example.com/image.jpg"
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
                required: "Enter recipe title",
              })}
              type="text"
              placeholder="e.g. Homemade Pasta"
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
              placeholder="Enter your name"
            />
            {errors.chef && (
              <small className={errorStyle}>{errors.chef.message}</small>
            )}
          </div>

          <div>
            <label className={labelStyle}>Description</label>
            <textarea
              className={`${inputStyle} min-h-28 resize-y`}
              {...register("description", {
                required: "Enter description",
              })}
              placeholder="Tell us a little about your recipe..."
            />
            {errors.description && (
              <small className={errorStyle}>{errors.description.message}</small>
            )}
          </div>

          <div>
            <label className={labelStyle}>Ingredients</label>
            <textarea
              className={`${inputStyle} min-h-32 resize-y`}
              {...register("ingredients", {
                required: "Enter ingredients",
              })}
              placeholder="List all ingredients..."
            />
            {errors.ingredients && (
              <small className={errorStyle}>{errors.ingredients.message}</small>
            )}
          </div>

          <div>
            <label className={labelStyle}>Instructions</label>
            <textarea
              className={`${inputStyle} min-h-36 resize-y`}
              {...register("instructions", {
                required: "Enter instructions",
              })}
              placeholder="Write the cooking steps..."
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

        <div className="mt-8 flex flex-wrap gap-3 border-t border-[#eeeae2] pt-6">
          <button
            type="submit"
            className="rounded-full bg-[#b65f43] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#984a33]"
          >
            Save Recipe
            <i className="ri-arrow-right-line ml-2"></i>
          </button>

          <button
            type="button"
            onClick={() => navigate("/recipes")}
            className="rounded-full border border-[#ded8ce] px-7 py-3 text-sm text-[#555148] transition hover:bg-[#f7f4ed]"
          >
            Cancel
          </button>
        </div>
      </form>
    </main>
  );
};

export default Create;
