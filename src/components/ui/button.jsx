import React from "react";
import { cn } from "../../util";

// xs
// sm
// md
// lg
// xl
// 2xl
// 3xl

const Button = ({ text }) => {
  return (
    // <button className="h-16 w-40 rounded-[6px] border-2 border-dashed border-green-800 bg-green-600 px-4 py-2 text-white">
    //   {text}
    // </button>
    <button
      className={cn(
        "bg-green-600 text-white",
        "rounded-[6px] px-4 py-2",
        "border-2 border-dashed border-green-800",
        "h-16 w-40",

        // Breakpoint for responsivenes
        "lg:bg-amber-500",
        "md:bg-blue-500",
        "2xl:bg-red-500",
      )}
    >
      {text}
    </button>
  );
};

export default Button;
