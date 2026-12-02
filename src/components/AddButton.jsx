import { useState } from "react";

function AddButton({
  data,
  onAddCart,
  prodQuantity,
  onIncrement,
  onDecrement,
}) {
  return (
    <>
      {prodQuantity === 0 ? (
        <button
          onClick={() => onAddCart(data)}
          className="absolute bottom-1 right-1 h-6 px-2 bg-[#5fa8d3] text-white text-sm rounded-lg hover:bg-[#38b000] transition"
        >
          Add
        </button>
      ) : (
        <div
          className={`absolute bottom-1 right-1 flex items-center gap-2 rounded-lg transition-colors text-sm md:text-md
                          ${
                            prodQuantity > 0
                              ? "bg-[linear-gradient(to_right,#38b000_0%,#70e000_45%,#70e000_50%,#70e000_75%,#38b000_100%)]"
                              : "bg-[#5fa8d3]"
                          }
                      `}
        >
          <button
            onClick={() => onDecrement(data)}
            className="px-2 py-1 text-sm text-[#ffffff] font-bold bg-transparent rounded-l-lg"
          >
            -
          </button>
          <span className="text-[#ffffff] text-sm py-1 px-2 font-bold bg-transparent">
            {prodQuantity}
          </span>
          <button
            onClick={() => onIncrement(data)}
            className="px-2 py-1 text-[#ffffff] text-sm font-bold bg-transparent rounded-r-lg"
          >
            +
          </button>
        </div>
      )}
    </>
  );
}

export default AddButton;
