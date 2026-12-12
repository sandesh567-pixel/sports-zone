import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">

      {/* VIDEO */}

      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/messi.mp4" type="video/mp4" />
      </video>


      {/* DARK OVERLAY */}

      <div className="absolute inset-0 bg-black/55"></div>


      {/* CONTENT */}

      <div className="relative z-10 w-full px-[7%] pt-20">

        <p className="mb-4 text-sm font-black tracking-[0.3em] text-orange-500">
          SPORT ZONE
        </p>

        <h1 className="max-w-4xl text-5xl font-black leading-none text-white sm:text-7xl lg:text-8xl">
          PLAY
          <br />
          LIKE A
          <br />
          <span className="text-orange-500">CHAMPION.</span>
        </h1>

        <p className="mt-6 max-w-xl text-base leading-7 text-gray-200 sm:text-lg">
          Discover premium football boots, jerseys, balls
          and training equipment made for your game.
        </p>


        {/* BUTTONS */}

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">

          <Link
            to="/shop"
            className="rounded-full bg-orange-500 px-8 py-4 text-center font-black text-white transition duration-300 hover:bg-white hover:text-black"
          >
            Shop Now
          </Link>

          <Link
            to="/shop"
            className="rounded-full border border-white px-8 py-4 text-center font-black text-white transition duration-300 hover:bg-white hover:text-black"
          >
            Explore More
          </Link>

        </div>

      </div>

    </section>
  );
};

export default Hero;