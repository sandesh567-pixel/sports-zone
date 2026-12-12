import { Link } from "react-router-dom";

const Arrival = () => {
  return (
    <section
      id="new"
      className="bg-white px-[5%] py-20"
    >

      <div className="mb-10">

        <p className="text-sm font-black tracking-[0.2em] text-orange-500">
          JUST ARRIVED
        </p>

        <h2 className="mt-2 text-4xl font-black sm:text-5xl">
          New Collection
        </h2>

      </div>


      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

        <div className="bg-gray-100 p-8">

          <h3 className="text-2xl font-black">
            Football
          </h3>

          <p className="mt-3 text-gray-600">
            Match and training footballs.
          </p>

          <Link
            to="/shop"
            className="mt-5 inline-block font-bold text-orange-500"
          >
            Shop Now →
          </Link>

        </div>


        <div className="bg-black p-8 text-white">

          <h3 className="text-2xl font-black">
            Jerseys
          </h3>

          <p className="mt-3 text-gray-400">
            New styles for every player.
          </p>

          <Link
            to="/shop"
            className="mt-5 inline-block font-bold text-orange-500"
          >
            Shop Now →
          </Link>

        </div>


        <div className="bg-orange-500 p-8 text-white">

          <h3 className="text-2xl font-black">
            Training
          </h3>

          <p className="mt-3 text-white/80">
            Equipment to improve your game.
          </p>

          <Link
            to="/shop"
            className="mt-5 inline-block font-bold text-black"
          >
            Shop Now →
          </Link>

        </div>

      </div>

    </section>
  );
};

export default Arrival;