import { NavLink, Link } from "react-router";

const Navbar = () => {
  const navStyle = ({ isActive }) =>
    `text-sm transition-colors ${
      isActive
        ? "font-semibold text-[#b65f43]"
        : "text-[#66645d] hover:text-[#b65f43]"
    }`;

  return (
    <header className="mb-10 border-b border-[#e9e5dc] pb-5">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl text-[#b65f43]">
            <i className="ri-restaurant-2-line"></i>
          </span>

          <span className="text-xl font-semibold tracking-tight">
            Gather <span className="text-[#b65f43]">&</span> Cook
          </span>
        </Link>

        <nav className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <NavLink to="/" end className={navStyle}>
            Home
          </NavLink>

          <NavLink to="/recipes" className={navStyle}>
            Recipes
          </NavLink>

          <NavLink to="/about" className={navStyle}>
            About
          </NavLink>

          <NavLink to="/fav" className={navStyle}>
            <i className="ri-heart-line mr-1"></i>
            Favorites
          </NavLink>

          <NavLink
            to="/create"
            className="rounded-full bg-[#b65f43] px-5 py-2.5 text-sm text-white transition hover:bg-[#984a33]"
          >
            + Add Recipe
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
