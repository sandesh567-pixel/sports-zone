import ball1 from "../assets/ball1.jpg";
import ball2 from "../assets/ball2.jpg";
import ball3 from "../assets/ball3.jpg";
import ball4 from "../assets/ball4.jpg";

const Ball = () => {

  const balls = [
    {
      image: ball1,
      name: "Professional Match Ball",
      price: "Rs. 2,499",
    },
    {
      image: ball2,
      name: "Elite Training Ball",
      price: "Rs. 2,999",
    },
    {
      image: ball3,
      name: "Championship Football",
      price: "Rs. 3,499",
    },
    {
      image: ball4,
      name: "Premium League Ball",
      price: "Rs. 3,999",
    },
  ];


  return (
    <section
      id="balls"
      className="bg-gray-100 px-[5%] py-20"
    >

      <div className="mb-10">

        <p className="text-sm font-black tracking-[0.2em] text-orange-500">
          FOOTBALLS
        </p>

        <h2 className="mt-2 text-4xl font-black sm:text-5xl">
          Play With Quality
        </h2>

      </div>


      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

        {balls.map((ball) => (

          <div
            key={ball.name}
            className="group overflow-hidden bg-white"
          >

            <div className="overflow-hidden">

              <img
                src={ball.image}
                alt={ball.name}
                className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105"
              />

            </div>


            <div className="p-5">

              <h3 className="font-bold">
                {ball.name}
              </h3>

              <p className="mt-2 font-black text-orange-500">
                {ball.price}
              </p>

              <a
                href="/shop"
                className="mt-4 inline-block font-bold"
              >
                View Product →
              </a>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
};

export default Ball;