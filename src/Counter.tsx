import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState<number>(0);
  return (
    <>
      <div className="text-center">
        <h2 className="text-2xl font-bold">{count}</h2>
        <button
          className="px-2 py-2 mt-3 bg-blue-500 text-white rounded"
          onClick={() => setCount(count + 1)}
        >
          Increment
        </button>
      </div>
    </>
  );
};

export default Counter;
