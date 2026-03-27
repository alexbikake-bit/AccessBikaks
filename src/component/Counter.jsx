"use client";
import React, { useState } from "react";

export default function Counter() {
  const [myNumber, setmyNumber] = useState(10);

  //function to handle addition
  const handleAddition = () => {
    //change state to previous of number + 1
    setmyNumber(myNumber + 1);
  };
  //handle substraction
  const handleSubstraction = () => {
    if (myNumber > 0) {
      setmyNumber(myNumber - 1);
    }
  };
  //prevent the substraction from going below 0
  //create a state called availablequantity state
  //give it a default value of 15
  //when MyNumber is equal to availablequantity, it should stop adding

  return (
    <div>
      <div className="w-50 bg-stone-700 py-3 text-white text-2xl font-bolder">
        <button
          className={"rounded-md px-4 py-3 bg-red-500 text-white"}
          onClick={handleSubstraction}
        >
          -
        </button>
        <p>{myNumber}</p>
        <button
          className="rounded-md px-4 py-3 bg-green-600 text-white"
          onClick={handleAddition}
        >
          +
        </button>
      </div>
    </div>
  );
}
