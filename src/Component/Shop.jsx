import { useState } from "react";
import { Link } from "react-router-dom";

// Boot images
import boot1 from "../assets/boot1.jpg";
import boot2 from "../assets/boot2.jpg";
import boot3 from "../assets/boot3.jpg";

// Jersey images
import jersey1 from "../assets/jersey1.jpg";
import jersey2 from "../assets/jersey2.jpg";
import jersey3 from "../assets/jersey3.jpg";

// Ball images
import ball1 from "../assets/ball1.jpg";
import ball2 from "../assets/ball2.jpg";
import ball3 from "../assets/ball3.jpg";
import ball4 from "../assets/ball4.jpg";


const Shop = () => {

  // Selected category
  const [category, setCategory] = useState("All");

  // Side menu
  const [menuOpen, setMenuOpen] = useState(false);


  // =========================
  // PRODUCTS
  // =========================

  const products = [

    {
      id: 1,
      name: "Football Shoes For Men With Grip Socks",
      image: boot1,
      price: "Rs. 4,500",
      category: "Boots",
      gender: "Men",
      sold: 5,
      rating: 4,
    },

    {
      id: 2,
      name: "Puks Benzama Full Ankle Football Shoes",
      image: boot2,
      price: "Rs. 2,999",
      category: "Boots",
      gender: "Men",
      sold: 8,
      rating: 4,
    },

    {
      id: 3,
      name: "Vector X Football Shoes Jaguar",
      image: boot3,
      price: "Rs. 5,295",
      category: "Boots",
      gender: "Men",
      sold: 93,
      rating: 5,
    },

    {
      id: 4,
      name: "Premium Football Jersey",
      image: jersey1,
      price: "Rs. 2,499",
      category: "Jerseys",
      gender: "Men",
      sold: 25,
      rating: 5,
    },

    {
      id: 5,
      name: "Elite Training Jersey",
      image: jersey2,
      price: "Rs. 2,999",
      category: "Jerseys",
      gender: "Women",
      sold: 12,
      rating: 4,
    },

    {
      id: 6,
      name: "Kids Football Jersey",
      image: jersey3,
      price: "Rs. 1,799",
      category: "Jerseys",
      gender: "Kids",
      sold: 20,
      rating: 5,
    },

    {
      id: 7,
      name: "Professional Match Ball",
      image: ball1,
      price: "Rs. 2,499",
      category: "Balls",
      gender: "Men",
      sold: 15,
      rating: 5,
    },

    {
      id: 8,
      name: "Elite Training Ball",
      image: ball2,
      price: "Rs. 2,999",
      category: "Balls",
      gender: "Women",
      sold: 10,
      rating: 4,
    },

    {
      id: 9,
      name: "Championship Football",
      image: ball3,
      price: "Rs. 3,499",
      category: "Balls",
      gender: "Men",
      sold: 31,
      rating: 5,
    },

    {
      id: 10,
      name: "Premium League Football",
      image: ball4,
      price: "Rs. 3,999",
      category: "Balls",
      gender: "Kids",
      sold: 18,
      rating: 4,
    },

  ];


  // =========================
  // CATEGORIES
  // =========================

  const categories = [
    "All",
    "Boots",
    "Jerseys",
    "Balls",
    "Training Equipment",
    "Men",
    "Women",
    "Kids",
  ];


  // =========================
  // FILTER PRODUCTS
  // =========================

  const filteredProducts = products.filter((product) => {

    // Show everything
    if (category === "All") {
      return true;
    }

    // Filter by gender
    if (
      category === "Men" ||
      category === "Women" ||
      category === "Kids"
    ) {
      return product.gender === category;
    }

    // Filter by product category
    return product.category === category;

  });


  return (

    <div className="min-h-screen bg-white">


     

      


      {/* ==================================================
          SHOP HEADER
      ================================================== */}

      <section className="bg-black px-[5%] py-20 text-white">

        <p className="
          text-sm
          font-black
          tracking-[0.3em]
          text-orange-500
        ">
          SPORT ZONE STORE
        </p>


        <h1 className="
          mt-3
          text-5xl
          font-black
          sm:text-7xl
        ">
          SHOP
          <span className="text-orange-500">
            {" "}ALL
          </span>
        </h1>


        <p className="
          mt-5
          max-w-xl
          leading-7
          text-gray-400
        ">
          Discover football boots, jerseys, balls
          and other training equipment for everyone.
        </p>

         {/* ==================================================
          RETURN TO HOME
      ================================================== */}


        <Link
          to="/"
          className="
          border-3
          gt-3
            inline-flex
            items-center
            gap-2
            rounded-full
            bg-black
            px-6
            py-3
            font-bold
            text-white
            transition
            duration-300
            hover:bg-orange-500
          "
        >
          ← Return to Home
        </Link>

      

      </section>


      {/* ==================================================
          RIGHT SIDE LIST ICON
      ================================================== */}

      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="
          fixed
          right-5
          top-1/2
          z-50
          flex
          h-14
          w-14
          -translate-y-1/2
          items-center
          justify-center
          rounded-full
          bg-black
          text-2xl
          text-white
          shadow-xl
          transition
          duration-300
          hover:bg-orange-500
        "
        title="Categories"
      >
        ☰
      </button>


      {/* ==================================================
          SIDE CATEGORY MENU
      ================================================== */}

      {menuOpen && (

        <div className="
          fixed
          right-0
          top-0
          z-40
          flex
          h-screen
          w-72
          flex-col
          bg-white
          p-8
          shadow-2xl
        ">


          {/* MENU HEADER */}

          <div className="
            flex
            items-center
            justify-between
          ">

            <h2 className="
              text-2xl
              font-black
            ">
              Categories
            </h2>


            <button
              onClick={() => setMenuOpen(false)}
              className="
                text-3xl
                font-bold
                transition
                hover:text-orange-500
              "
            >
              ×
            </button>

          </div>


          {/* CATEGORY LIST */}

          <div className="mt-8 space-y-3">

            {categories.map((item) => (

              <button
                key={item}
                onClick={() => {
                  setCategory(item);
                  setMenuOpen(false);
                }}
                className={`
                  w-full
                  rounded-lg
                  px-5
                  py-3
                  text-left
                  font-bold
                  transition
                  duration-300

                  ${
                    category === item
                      ? "bg-orange-500 text-white"
                      : "bg-gray-100 text-black hover:bg-black hover:text-white"
                  }
                `}
              >
                {item}
              </button>

            ))}

          </div>

        </div>

      )}


      {/* ==================================================
          CATEGORY BUTTONS
      ================================================== */}

      <section className="
        border-b
        border-gray-200
        px-[5%]
        py-8
      ">

        <div className="
          flex
          flex-wrap
          gap-3
        ">

          {categories.map((item) => (

            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`
                rounded-full
                px-5
                py-3
                text-sm
                font-bold
                transition
                duration-300

                ${
                  category === item
                    ? "bg-orange-500 text-white"
                    : "bg-gray-100 text-black hover:bg-black hover:text-white"
                }
              `}
            >
              {item}
            </button>

          ))}

        </div>

      </section>


      {/* ==================================================
          PRODUCT SECTION
      ================================================== */}

      <section className="
        px-[5%]
        py-16
      ">


        {/* TITLE */}

        <div className="mb-10">

          <h2 className="
            text-3xl
            font-black
            sm:text-4xl
          ">
            {category === "All"
              ? "All Products"
              : category}
          </h2>


          <p className="
            mt-2
            text-gray-500
          ">
            {filteredProducts.length} products available
          </p>

        </div>


        {/* ==================================================
            PRODUCT GRID
        ================================================== */}

        <div className="
          grid
          gap-6
          sm:grid-cols-2
          lg:grid-cols-3
          xl:grid-cols-4
        ">

          {filteredProducts.map((product) => (

            <div
              key={product.id}
              className="
                group
                overflow-hidden
                border
                border-gray-200
                bg-white
                transition
                duration-300
                hover:-translate-y-1
                hover:shadow-xl
              "
            >


              {/* PRODUCT IMAGE */}

              <div className="
                relative
                aspect-square
                overflow-hidden
                bg-gray-100
              ">

                <img
                  src={product.image}
                  alt={product.name}
                  className="
                    h-full
                    w-full
                    object-cover
                    transition
                    duration-500
                    group-hover:scale-105
                  "
                />


                {/* HEART */}

                <button
                  className="
                    absolute
                    right-4
                    top-4
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-full
                    bg-white
                    text-xl
                    shadow-md
                    transition
                    hover:text-orange-500
                  "
                >
                  ♡
                </button>

              </div>


              {/* PRODUCT DETAILS */}

              <div className="p-5">


                {/* NAME */}

                <h3 className="
                  min-h-12
                  font-bold
                  text-gray-900
                ">
                  {product.name}
                </h3>


                {/* PRICE */}

                <p className="
                  mt-3
                  text-xl
                  font-black
                  text-orange-500
                ">
                  {product.price}
                </p>


                {/* RATING */}

                <div className="
                  mt-2
                  flex
                  items-center
                  gap-1
                ">

                  <span className="text-yellow-400">
                    {"★".repeat(product.rating)}
                  </span>

                  <span className="text-gray-300">
                    {"★".repeat(5 - product.rating)}
                  </span>

                </div>


                {/* SOLD */}

                <p className="
                  mt-2
                  text-sm
                  text-gray-500
                ">
                  {product.sold} sold
                </p>


                {/* ADD TO CART */}

                <button
                  className="
                    mt-5
                    w-full
                    bg-black
                    py-3
                    font-bold
                    text-white
                    transition
                    duration-300
                    hover:bg-orange-500
                  "
                >
                  Add to Cart
                </button>

              </div>

            </div>

          ))}

        </div>


        {/* ==================================================
            NO PRODUCTS
        ================================================== */}

        {filteredProducts.length === 0 && (

          <div className="
            py-20
            text-center
          ">

            <p className="
              text-xl
              font-bold
              text-gray-700
            ">
              No products found.
            </p>

            <p className="
              mt-2
              text-gray-500
            ">
              Try another category.
            </p>

          </div>

        )}

      </section>
      
    </div>
    
  );
};


export default Shop;