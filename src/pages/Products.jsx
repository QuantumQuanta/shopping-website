import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import ProductSkeleton from "../components/ProductSkeleton";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { ShoppingCartIcon } from "lucide-react";

function Products() {
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [addButton, setAddButton] = useState(false);
  const productNumber = useSelector((state) =>
    state.cart.reduce((total, item) => total + item.quantity, 0)
  );
  const cart = useSelector((state) => state.cart);
  // console.log("Product No.:", productNumber);
  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log("ON mount useEffect!");
        setLoading(true);

        const resp = await fetch(`https://fakestoreapi.com/products`);
        const jsonData = await resp.json();
        console.log(jsonData);
        if (Array.isArray(jsonData) && jsonData.length > 0) {
          setProducts(jsonData);
          setAddButton(true);
        }
      } catch (err) {
        console.error("Failed to Fetch Details!", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);
  if (loading) return <ProductSkeleton />;
  return (
    <div
      className={`overflow-hidden bg-[#ffffff]
  `}
    >
      <div className="fixed z-50 top-11 right-0">
        <Link
          to="/cart"
          className="flex items-center justify-center gap-1 md:gap-2 bg-[#5fa8d3] text-white font-medium
               h-8 md:h-10 px-3 md:px-4 rounded-l-xl shadow-lg hover:bg-blue-300 transition-all"
        >
          <ShoppingCartIcon className="w-5 h-5 md:w-7 md:h-7" />
          <span className="text-sm md:text-xl lg:text-2xl font-semibold">
            {productNumber}
          </span>
        </Link>
      </div>

      <div className="flex justify-center mb-13">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-18 lg:gap-14 my-2">
          {products.map((prodData) => (
            <ProductCard
              key={prodData.id}
              data={prodData}
              AddBtnRender={addButton}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Products;
