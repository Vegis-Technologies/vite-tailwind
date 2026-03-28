import React from "react";

const Boxes = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
      <div className="flex h-[400px] w-full items-center justify-center bg-red-500 text-4xl font-bold text-white">
        1
      </div>
      <div className="col-span-2 flex h-[400px] w-full items-center justify-center bg-blue-500 text-4xl font-bold text-white">
        2
      </div>
      <div className="flex h-[400px] w-full items-center justify-center bg-yellow-500 text-4xl font-bold">
        3
      </div>
      {/* <div className="flex h-[400px] w-full items-center justify-center bg-green-500 text-4xl font-bold text-white">
        4
      </div> */}
    </div>
  );
};

export default Boxes;
