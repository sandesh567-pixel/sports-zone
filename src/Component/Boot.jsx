import { useEffect, useState } from "react";

import boot1 from "../assets/boot1.jpg";
import boot2 from "../assets/boot2.jpg";
import boot3 from "../assets/boot3.jpg";

const Boot = () => {

  const boots = [boot1, boot2, boot3];

  const [current, setCurrent] = useState(0);

  useEffect(() => {

    const timer = setInterval(() => {

      setCurrent((prev) => (prev + 1) % boots.length);

    }, 5000);

    return () => clearInterval(timer);

  }, [boots.length]);


  return (
    <section
      id="boots"
      className="bg-white px-[5%] py-20"
    >

      {/* TITLE */}

      <div className="mb-10">

        <p className="text-sm font-black tracking-[0.2em] text-orange-500">
          FOOTBALL BOOTS
        </p>

        <h2 className="mt-2 text-4xl font-black text-black sm:text-5xl">
          Step Into The Game
        </h2>

      </div>


      {/* BOOT CONTENT */}

      <div className="grid items-center gap-10 lg:grid-cols-2">

        {/* IMAGE */}

        <div className="overflow-hidden bg-gray-100">

          <div
            className="flex transition-transform duration-1000 ease-in-out"
            style={{
              transform: `translateX(-${current * 100}%)`,
            }}
          >

            {boots.map((image, index) => (

              <img
                key={index}
                src={image}
                alt={`Football boot ${index + 1}`}
                className="h-[28rem] min-w-full object-cover"
              />

            ))}

          </div>

        </div>


        {/* TEXT */}

        <div>

          <h3 className="text-3xl font-black sm:text-4xl">
            Built For Speed.
          </h3>

          <p className="mt-5 leading-7 text-gray-600">
            Find football boots designed for speed,
            control and performance. Choose your
            perfect pair and take your game to the
            next level.
          </p>

          <a
            href="/shop"
            className="mt-7 inline-block rounded-full bg-black px-7 py-3 font-bold text-white transition hover:bg-orange-500"
          >
            Shop Boots
          </a>

        </div>

      </div>

    </section>
  );
};

export default Boot;