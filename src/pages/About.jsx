import { Link } from "react-router";

const About = () => {
  return (
    <main className="mx-auto max-w-4xl py-12">
      <section className="text-center">
        <p className="text-sm uppercase tracking-[3px] text-[#b65f43]">
          Our little kitchen
        </p>

        <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">
          A place for good food
          <br />
          and good stories.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#77746c]">
          Gather & Cook is a simple place to collect, create and explore
          recipes. Whether it's a family favorite or something new, every recipe
          has a story worth sharing.
        </p>
      </section>

      <div className="my-12 overflow-hidden rounded-2xl">
        <img
          src="https://images.unsplash.com/photo-1556911220-bff31c812dba?w=1200&q=85"
          alt="A warm and welcoming home kitchen"
          className="h-64 w-full object-cover sm:h-80"
        />
      </div>

      <section className="grid gap-8 sm:grid-cols-2">
        <div>
          <i className="ri-book-open-line text-3xl text-[#b65f43]"></i>

          <h2 className="mt-4 text-xl font-semibold">Keep your recipes</h2>

          <p className="mt-3 text-sm leading-7 text-[#77746c]">
            Save your favorite dishes in one place and come back whenever you
            want to cook them.
          </p>
        </div>

        <div>
          <i className="ri-heart-line text-3xl text-[#b65f43]"></i>

          <h2 className="mt-4 text-xl font-semibold">Share your favorites</h2>

          <p className="mt-3 text-sm leading-7 text-[#77746c]">
            Create your own collection and keep the recipes that make every meal
            special.
          </p>
        </div>
      </section>

      <div className="mt-14 rounded-2xl bg-[#eee8dc] p-8 text-center">
        <h2 className="text-2xl font-semibold">Have a recipe to share?</h2>

        <p className="mt-3 text-sm text-[#77746c]">
          Add your own creation to your collection.
        </p>

        <Link
          to="/create"
          className="mt-6 inline-block rounded-full bg-[#b65f43] px-7 py-3 text-sm text-white hover:bg-[#984a33]"
        >
          Create a Recipe
        </Link>
      </div>
    </main>
  );
};

export default About;
