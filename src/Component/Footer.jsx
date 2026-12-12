import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-black text-white">

      {/* MAIN FOOTER */}

      <div className="mx-auto max-w-7xl px-[5%] py-16">

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* BRAND */}

          <div>

            <div className="flex items-center gap-3">

              <img
                src="/src/assets/logo.jpeg"
                alt="Sport Zone Logo"
                className="h-12 w-12 rounded-full object-cover"
              />

              <h2 className="text-2xl font-black">
                SPORT
                <span className="text-orange-500"> ZONE</span>
              </h2>

            </div>

            <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">
              Your destination for football boots,
              jerseys, balls and sports training
              equipment.
            </p>


            {/* SOCIAL ICONS */}

            <div className="mt-6 flex gap-3">

              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 font-bold transition hover:bg-orange-500"
              >
                f
              </a>

              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 font-bold transition hover:bg-orange-500"
              >
                i
              </a>

              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 font-bold transition hover:bg-orange-500"
              >
                X
              </a>

              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 font-bold transition hover:bg-orange-500"
              >
                ▶
              </a>

            </div>

          </div>


          {/* QUICK LINKS */}

          <div>

            <h3 className="mb-5 text-lg font-black">
              QUICK LINKS
            </h3>

            <ul className="space-y-3">

              <li>
                <Link
                  to="/"
                  className="text-gray-400 transition hover:text-orange-500"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/shop"
                  className="text-gray-400 transition hover:text-orange-500"
                >
                  Shop
                </Link>
              </li>

              <li>
                <a
                  href="/#new"
                  className="text-gray-400 transition hover:text-orange-500"
                >
                  New Arrivals
                </a>
              </li>

              <li>
                <a
                  href="/#offer"
                  className="text-gray-400 transition hover:text-orange-500"
                >
                  Offers
                </a>
              </li>

              <li>
                <Link
                  to="/login"
                  className="text-gray-400 transition hover:text-orange-500"
                >
                  Sign In
                </Link>
              </li>

            </ul>

          </div>


          {/* SHOP */}

          <div>

            <h3 className="mb-5 text-lg font-black">
              SHOP
            </h3>

            <ul className="space-y-3">

              <li>
                <Link
                  to="/shop"
                  className="text-gray-400 transition hover:text-orange-500"
                >
                  Football Boots
                </Link>
              </li>

              <li>
                <Link
                  to="/shop"
                  className="text-gray-400 transition hover:text-orange-500"
                >
                  Jerseys
                </Link>
              </li>

              <li>
                <Link
                  to="/shop"
                  className="text-gray-400 transition hover:text-orange-500"
                >
                  Footballs
                </Link>
              </li>

              <li>
                <Link
                  to="/shop"
                  className="text-gray-400 transition hover:text-orange-500"
                >
                  Training Equipment
                </Link>
              </li>

              <li>
                <Link
                  to="/shop"
                  className="text-gray-400 transition hover:text-orange-500"
                >
                  New Collection
                </Link>
              </li>

            </ul>

          </div>


          {/* CONTACT */}

          <div>

            <h3 className="mb-5 text-lg font-black">
              CONTACT
            </h3>

            <ul className="space-y-4 text-gray-400">

              <li className="flex gap-3">
                <span className="text-orange-500">
                  📍
                </span>

                <span>
                  Kathmandu, Nepal
                </span>
              </li>

              <li className="flex gap-3">
                <span className="text-orange-500">
                  ☎
                </span>

                <span>
                  +977 98XXXXXXXX
                </span>
              </li>

              <li className="flex gap-3">
                <span className="text-orange-500">
                  ✉
                </span>

                <span>
                  support@sportzone.com
                </span>
              </li>

            </ul>


            {/* NEWSLETTER */}

            <div className="mt-6">

              <p className="mb-3 text-sm font-bold text-white">
                Get updates & offers
              </p>

              <div className="flex">

                <input
                  type="email"
                  placeholder="Your email"
                  className="min-w-0 flex-1 bg-gray-900 px-4 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:ring-1 focus:ring-orange-500"
                />

                <button
                  className="bg-orange-500 px-4 font-bold text-black transition hover:bg-white"
                >
                  →
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>


      {/* BOTTOM FOOTER */}

      <div className="border-t border-gray-800">

        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-[5%] py-6 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between">

          <p>
            © 2026 Sport Zone. Developed by Sandesh Tiwari. All rights reserved.
          </p>

          <div className="flex gap-5">

            <a
              href="#"
              className="transition hover:text-white"
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="transition hover:text-white"
            >
              Terms & Conditions
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;