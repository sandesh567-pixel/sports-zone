import { useState } from "react";
import { Link } from "react-router-dom";

const Loginpage = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Login form submitted");
  };


  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-5">

      <div className="grid w-full max-w-5xl overflow-hidden bg-white shadow-2xl md:grid-cols-2">

        {/* LEFT */}

        <div className="hidden bg-black p-12 text-white md:flex md:flex-col md:justify-center">

          <p className="text-sm font-black tracking-[0.3em] text-orange-500">
            SPORT ZONE
          </p>

          <h1 className="mt-5 text-5xl font-black">
            Welcome
            <br />
            Back.
          </h1>

          <p className="mt-5 leading-7 text-gray-400">
            Sign in to explore football boots,
            jerseys, balls and training equipment.
          </p>

        </div>


        {/* RIGHT */}

        <div className="p-8 sm:p-12">

          <Link
            to="/"
            className="text-sm font-bold text-gray-500 hover:text-orange-500"
          >
            ← Back Home
          </Link>


          <h2 className="mt-8 text-3xl font-black">
            Sign In
          </h2>

          <p className="mt-2 text-gray-500">
            Login to your Sport Zone account.
          </p>


          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-5"
          >

            {/* EMAIL */}

            <div>

              <label className="mb-2 block text-sm font-bold">
                Email
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="w-full border border-gray-300 px-4 py-3 outline-none transition focus:border-orange-500"
              />

            </div>


            {/* PASSWORD */}

            <div>

              <label className="mb-2 block text-sm font-bold">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                className="w-full border border-gray-300 px-4 py-3 outline-none transition focus:border-orange-500"
              />

            </div>


            <button
              type="submit"
              className="w-full bg-black py-4 font-black text-white transition hover:bg-orange-500"
            >
              Sign In
            </button>

          </form>


          <p className="mt-6 text-center text-sm text-gray-500">
            Don't have an account?{" "}
            <span className="font-bold text-orange-500">
              Create Account
            </span>
          </p>

        </div>

      </div>

    </div>
  );
};

export default Loginpage;