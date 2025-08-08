import React from "react";
import Mobiles from "./Mobiles";
import Computers from "./Computers";
import Kitchens from "./Kitchenitems";

const products = () => {
  return (
    <div>
      <Mobiles />
      <Computers />
      <Kitchens />
    </div>
  );
};

export default products;
