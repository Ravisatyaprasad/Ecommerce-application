import React from "react";
import "./App.css";
import Landing_Page from "./stores/pages/landing_page";
import Mobiles from "./stores/pages/Mobiles";
import Computerpage from "./stores/pages/computers";
import Kitchenpage from "./stores/pages/Kitchenpage";
import { Route, Routes } from "react-router-dom";
import MobileSingle from "./singles/MobileSingle";
import UserCart from "./stores/UserCart";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Landing_Page />} />
        <Route path="/mobiles" element={<Mobiles />} />
        <Route path="/computer" element={<Computerpage />} />
        <Route path="/kitchen" element={<Kitchenpage />} />
        <Route path="/mobiles/:id" element={<MobileSingle />} />
        <Route path="/cart" element={<UserCart />} />
      </Routes>
    </div>
  );
};

export default App;
