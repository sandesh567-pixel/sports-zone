import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import jersey1 from "../assets/jersey1.jpg";
import jersey2 from "../assets/jersey2.jpg";
import jersey3 from "../assets/jersey3.jpg";

const NewArrival = () => {

  const jerseys = [jersey1, jersey2, jersey3];

  const [current, setCurrent] = useState(0);

  useEffect(() => {

    const timer = setInterval(() => {

      setCurrent((prev) => (prev + 1) % jerseys.length);

    }, 5000);

    return () => clearInterval(timer);

  }, [jerseys.length]);


  return (
    <section
      id="jerseys"
      className="bg-black px-[5%] py-20 text-white"
    >

      <div className="grid items-center gap-10 lg:grid-cols-2">

        {/* TEXT */}

        <div className="order-2 lg:order-1">

          <p className="text-sm font-black tracking-[0.2em] text-orange-500">
            NEW ARRIVALS
          </p>

          <h2 className="mt-3 text-4xl font-black sm:text-6xl">
            Fresh Jerseys.
          </h2>

          <p className="mt-5 max-w-lg leading-7 text-gray-400">
            Upgrade your football collection with
            our latest jerseys. Designed for comfort,
            style and performance.
          </p>

          <Link
            to="/shop"
            className="mt-7 inline-block rounded-full bg-orange-500 px-7 py-3 font-bold text-white transition hover:bg-white hover:text-black"
          >
            Explore Jerseys
          </Link>

        </div>


        {/* IMAGE */}

        <div className="order-1 overflow-hidden lg:order-2">

          <div
            className="flex transition-transform duration-1000 ease-in-out"
            style={{
              transform: `translateX(-${current * 100}%)`,
            }}
          >

            {jerseys.map((image, index) => (

              <img
                key={index}
                src={image}
                alt={`Jersey ${index + 1}`}
                className="h-[28rem] min-w-full object-cover"
              />

            ))}

          </div>

        </div>

      </div>

    </section>
  );
};

export default NewArrival;