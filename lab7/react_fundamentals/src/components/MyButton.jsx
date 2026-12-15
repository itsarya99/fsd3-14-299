import React from "react";
import { useState } from "react";

export const MyButton = () => {
  const [counter, setCounter] = useState(0);
  const handleClick = () => {
    setCounter(counter + 1);
  };
  const handleDecrement = () => {
    setCounter(counter - 1);

  };


  //want to create increment and decrement button with counter value displayed in h3 tag
  
  return (
    <>
      <button
        style={{
          height: "50px",
          width: "100px",
          backgroundColor: "blue",
          color: "white",
          padding: "10px",
          borderRadius: "5px",
        }}
        onClick={handleClick}
      >
        Click Me
      </button>
      <h3>Counter:{counter}</h3>
      <button onClick={handleDecrement}>Decrement</button>
    </>
  );
};

export default MyButton;
