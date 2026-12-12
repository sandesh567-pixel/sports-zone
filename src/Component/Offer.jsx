import { Link } from "react-router-dom";

const Offer = () => {
  return (
    <section
      id="offer"
      className="bg-orange-500 px-[5%] py-20"
    >

      <div className="mx-auto max-w-5xl text-center">

        <p className="text-sm font-black tracking-[0.3em] text-black">
          LIMITED TIME OFFER
        </p>

        <h2 className="mt-4 text-5xl font-black text-black sm:text-7xl">
          50% OFF
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-black/70">
          Grab your favourite sports equipment
          before the offer ends.
        </p>

        <Link
          to="/shop"
          className="mt-8 inline-block rounded-full bg-black px-8 py-4 font-black text-white transition hover:bg-white hover:text-black"
        >
          Shop Offers
        </Link>

      </div>

    </section>
  );
};

export default Offer;