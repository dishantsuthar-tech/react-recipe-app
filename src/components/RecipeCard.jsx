import { Link } from "react-router";

const RecipeCard = (props) => {
  const val = props.val;

  return (
    <Link
      to={`/recipes/details/${val.id}`}
      className="group overflow-hidden rounded-xl border border-[#eae5dc] bg-white transition duration-200 hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="h-52 overflow-hidden bg-[#eeeae1]">
        <img
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          src={val.image}
          alt={val.title}
          loading="lazy"
        />
      </div>

      <div className="p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="rounded-full bg-[#f8eee8] px-3 py-1 text-xs capitalize text-[#b65f43]">
            {val.category}
          </span>

          <span className="text-xs text-[#89877f]">
            <i className="ri-user-line mr-1"></i>
            {val.chef}
          </span>
        </div>

        <h3 className="mb-2 text-lg font-semibold text-[#292820] transition group-hover:text-[#b65f43]">
          {val.title}
        </h3>

        <p className="text-sm leading-6 text-[#77746c]">
          {val.description.slice(0, 100)}
          {val.description.length > 100 ? "..." : ""}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-[#eeeae2] pt-3 text-sm">
          <span className="text-[#b65f43]">View recipe</span>
          <i className="ri-arrow-right-line text-[#b65f43]"></i>
        </div>
      </div>
    </Link>
  );
};

export default RecipeCard;
