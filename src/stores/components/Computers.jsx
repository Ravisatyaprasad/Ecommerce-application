import React from "react";
import { computerData } from "../data/computers";

const computers = () => {
  const firstfiveImages = computerData.slice(0, 5);

  return (
    <>
      <div className="protitle">
        <h2>Computers</h2>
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

export default computers;
