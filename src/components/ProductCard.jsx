import { React, useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { add, like, remove, } from "../store/cartSlice";
import AddButton from "./AddButton";


function ProductCard({ data, AddBtnRender }) {
  // const [liked, setLiked] = useState(false);
  const dispatch = useDispatch();
  const quantity = useSelector((state) => {
    const item = state.cart.find((i) => i.id === data.id);
    return item ? item.quantity : 0;
  });
  const isLiked = useSelector((state)=>{
    const item = state.cart.find((i)=>i.id === data.id)
    return item ? item.likes : 0;
  }
  );
  const handleAddToCart = (data) => {
    dispatch(add(data));
  };
  const increment = (data) => {
    dispatch(add(data));
  };

  const decrement = (data) => {
    dispatch(remove({ id: data.id }));
  };

  const  handleLike=(data) =>{
    dispatch(like(data))
  }

  return (
    <div className="flex flex-col items-center justify-center rounded-lg bg-transparent w-40 h-60 md:w-42 md:h-62 px-2">
      <div className="relative w-full h-2/3 py-2 rounded-2xl bg-[#f8f8ff]">
        <img
          src={data?.image || "/placeholder.png"}
          alt={data?.title || "No title"}
          className="w-full h-full object-scale-down rounded-lg"
        />
        <button
          onClick={() => handleLike}
          className={`absolute top-1 right-1 w-5 h-5 flex items-center justify-center rounded-full cursor-pointer transition-transform duration-200 ${
            isLiked ? "scale-125" : "scale-100"
          }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill={isLiked ? "red" : "none"}
            stroke={isLiked ? "red" : "currentColor"}
            strokeWidth="2"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5
                  2 5.42 4.42 3 7.5 3
                  c1.74 0 3.41 0.81 4.5 2.09
                  C13.09 3.81 14.76 3 16.5 3
                  19.58 3 22 5.42 22 8.5
                  c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            />
          </svg>
        </button>
        {AddBtnRender && (
          <AddButton
            data={data}
            onAddCart={handleAddToCart}
            prodQuantity={quantity}
            onIncrement={increment}
            onDecrement={decrement}
          />
        )}
      </div>
      {/*Title*/}
      <div className="flex flex-col w-full h-auto relative">
        {/* Title */}
        <p
          className="w-full mb-2 text-xs md:text-sm font-semibold pt-2 text-center whitespace-nowrap md:whitespace-normal overflow-x-auto md:line-clamp-2"
          title={data?.title}
        >
          {data?.title || "No title"}
        </p>
      </div>

      {/* Price - fixed at bottom */}
      <div className="w-full flex justify-between items-center px-2 pb-2 bg-transparent overflow-y-hidden">
        {/* Rating on the left */}
        <span className="flex flex-row items-center text-xs md:text-sm font-semibold whitespace-nowrap md:whitespace-normal md:truncate scrollbar-hide">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-3 h-3 text-yellow-500"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.173c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.286 3.967c.3.921-.755 1.688-1.54 1.118l-3.38-2.455a1 1 0 00-1.175 0l-3.38 2.455c-.784.57-1.838-.197-1.539-1.118l1.285-3.967a1 1 0 00-.364-1.118L2.5 9.394c-.783-.57-.38-1.81.588-1.81h4.173a1 1 0 00.95-.69l1.286-3.967z" />
          </svg>
          {data?.rating?.rate || "No rating"} (
          {data?.rating?.count || "No rating"})
        </span>

        {/* Price on the right */}
        <span
          className="text-xs md:text-sm font-semibold whitespace-nowrap md:whitespace-normal md:truncate scrollbar-hide"
          price={data?.price}
        >
          ${data?.price || "No price"}
        </span>
      </div>
    </div>
  );
}

export default ProductCard;
