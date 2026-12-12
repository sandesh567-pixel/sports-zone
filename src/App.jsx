import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Header from "./Component/Header";
import Hero from "./Component/Hero";
import MovingText from "./Component/MovingText";
import Arrival from "./Component/Arrival";
import NewArrival from "./Component/NewArrival";
import Boot from "./Component/Boot";
import Ball from "./Component/Ball";
import Offer from "./Component/Offer";
import Loginpage from "./Component/Loginpage";
import Shop from "./Component/Shop";
import Footer from "./Component/Footer";


const Home = () => {
  return (
    <>
      <Header />

      <Hero />

      <MovingText />

      <Arrival />

      <NewArrival />

      <Boot />

      <Ball />

      <Offer />

      <Footer />
    </>
  );
};


const App = () => {
  return (
    <BrowserRouter>

      <Routes>

        {/* HOME PAGE */}

        <Route
          path="/"
          element={<Home />}
        />


        {/* SHOP PAGE */}

        <Route
          path="/shop"
          element={<Shop />}
        />


        {/* LOGIN PAGE */}

        <Route
          path="/login"
          element={<Loginpage />}
        />

      </Routes>

    </BrowserRouter>
  );
};


export default App;