import React from "react";
import { useState } from "react";

const State = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState({ user: "gaurav", age: 26 });

  const changeName = () => {
    const newName = { ...name };
    // newName.user = "karan";
    // newName.age = "22";
    // setName(newName);
    setName((prev) => ({ ...name, user: "karan", age: 22 }));
  };

  return (
    <>
      <h1>the count is : {count} </h1>
      <button onClick={() => setCount(count + 1)}>increse +</button>
      <button onClick={() => setCount(count - 1)}>decrease -</button>
      <button onClick={() => setCount(0)}>reset</button>

      <h1>
        my name is {name.user} age is {name.age}
      </h1>
      <button onClick={changeName}>reset</button>
    </>
  );
};

export default State;
