import React from "react";
import { kitchenData } from "../data/kitchen";

const Kitchens = () => {
  const firstfiveImages = kitchenData.slice(0, 5);

  return (
    <>
      <div className="protitle">
        <h2>Kitchenitems</h2>
      </div>
      <div className="proSection">
        {firstfiveImages.map((item) => {
          return (
            <div className="imgBox">
              <img className="proImage" src={item.image} alt="" />
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Kitchens;
