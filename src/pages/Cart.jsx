import { useState, useEffect } from "react";
import ProductSkeleton from "../components/ProductSkeleton";
import { useSelector } from "react-redux";
import CartProduct from "../components/cartProduct";
import GrandTotal from "../components/GrandTotal";

function Cart() {
  const [loading, setLoading] = useState(false);
  // const [products, setProducts] = useState([]);
  const cartProds = useSelector((state) => state.cart);
  const productNumber = useSelector((state) =>
    state.cart.reduce((total, item) => total + item.quantity, 0)
  );
  const grandTotal = useSelector((state) =>
    state.cart
      .reduce((total, item) => total + item.price * item.quantity, 0)
      .toFixed(2)
  );
  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       console.log("ON mount useEffect!");
  //       setLoading(true);
  //       // simulate 3 seconds loading
  //       await new Promise((resolve) => setTimeout(resolve, 3000));
  //     } catch (err) {
  //       console.error("Failed to Fetch Details!", err);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchData();
  // }, []);
  if (loading) return <ProductSkeleton />;
  return (
    <div
      className={`overflow-hidden bg-[#ffffff]
  `}
    >
      <div className="flex justify-center text-3xl font-onest">
        Shopping Cart: {productNumber}
      </div>
      <div className="flex flex-col justify-center mb-13">
        <div className="flex flex-col my-2">
          {cartProds.map((prodData) => (
            <CartProduct
              key={prodData.id}
              data={prodData}
              AddBtnRender={true}
            />
          ))}
        </div>
        {grandTotal != 0.0 && (
          // <div className="flex justify-between shadow-lg bg-[#cae9ff] border border-[#5fa8d3] rounded-xl text-white px-10 py-6">
          //   <p >Grand Total:</p>
          //   <p>{grandTotal}</p>
          // </div>
          <GrandTotal grandTotal={grandTotal}/>
        )}
      </div>
    </div>
  );
}

export default Cart;
