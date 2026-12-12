import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="absolute top-0 left-0 z-50 w-full px-[5%] py-5">

      <div className="flex items-center justify-between">

        {/* LOGO */}

        <Link to="/" className="flex items-center">
          <img
            src="/src/assets/logo.jpeg"
            alt="Sport Zone"
            className="h-12 w-12 rounded-full object-cover"
          />
        </Link>


        {/* NAVIGATION */}

        <div className="hidden items-center gap-8 md:flex">

          <Link
            to="/"
            className="font-semibold text-white transition hover:text-orange-500"
          >
            Home
          </Link>

          <a
            href="#new"
            className="font-semibold text-white transition hover:text-orange-500"
          >
            New
          </a>

          <a
            href="#boots"
            className="font-semibold text-white transition hover:text-orange-500"
          >
            Men
          </a>

          <a
            href="#jerseys"
            className="font-semibold text-white transition hover:text-orange-500"
          >
            Women
          </a>

          <a
            href="#balls"
            className="font-semibold text-white transition hover:text-orange-500"
          >
            Kids
          </a>

          <Link
            to="/shop"
            className="font-semibold text-white transition hover:text-orange-500"
          >
            Sport
          </Link>

          <a
            href="#offer"
            className="font-semibold text-white transition hover:text-orange-500"
          >
            Offer
          </a>

        </div>


        {/* RIGHT SIDE */}

        <div className="flex items-center gap-4">

          <Link
            to="/login"
            className="rounded-full border border-white px-5 py-2 text-sm font-bold text-white transition hover:bg-white hover:text-black"
          >
            Sign In
          </Link>

          <Link
            to="/shop"
            className="text-2xl text-white transition hover:text-orange-500"
            title="Shop"
          >
            🛒
          </Link>

        </div>

      </div>

    </nav>
  );
};

export default Navbar;