import { Link } from "react-router";

const PageNotFound = () => {
  return (
    <main className="flex min-h-[65vh] flex-col items-center justify-center px-4 text-center">
      <p className="text-8xl font-semibold text-[#b65f43]">404</p>

      <h1 className="mt-5 text-2xl font-semibold">
        This page isn't on the menu.
      </h1>

      <p className="mt-3 max-w-md text-sm leading-7 text-[#77746c]">
        Sorry, we couldn't find the page you were looking for. Let's get you
        back to something delicious.
      </p>

      <Link
        to="/"
        className="mt-7 rounded-full bg-[#b65f43] px-7 py-3 text-sm text-white transition hover:bg-[#984a33]"
      >
        <i className="ri-home-line mr-2"></i>
        Back to Home
      </Link>
    </main>
  );
};

export default PageNotFound;
