import './App.css'

import { useState } from "react";

const App = () => {
  const [a, setA] = useState(20);

  const increaseA = () => {
    setA(a + 5);
  };
  const decreaseA = () => {
    setA(a - 5);
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center bg-amber-200">
      <h1 className="bg-blue-400 w-60 p-3 m-3 text-center text-3xl">
        Value of a is: {a}
      </h1>

    <div className="flex flex-row">
      <button
        onClick={increaseA}
        className="bg-gray-600 text-white m-5 p-2 rounded-xl"
      >
        Increase
      </button>

      <button
        onClick={decreaseA}
        className="bg-gray-600 text-white m-5 p-2 rounded-xl"
      >
        Decrease
      </button>
    </div>
      
    </div>
  );
};

export default App;
