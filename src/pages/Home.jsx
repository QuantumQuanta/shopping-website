import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import bag from "../assets/bag_main.png";
import camera from "../assets/camera_main.png";
import headphones from "../assets/headphones_main.png";
import laptop from "../assets/laptop_main.png";
import shoes from "../assets/shoes_main.png";
import smartphone from "../assets/mobile_main.png";
import watch from "../assets/watch_main.png";
import offer from "../assets/offer.png";
export default function ShoppingLandingPage() {
  const navigate = useNavigate();
  const products = [
    { id: 1, name: "Smartphone", img: smartphone },
    { id: 2, name: "Shoes", img: shoes },
    { id: 3, name: "Watch", img: watch },
    { id: 4, name: "Laptop", img: laptop },
    { id: 5, name: "Headphones", img: headphones },
    { id: 6, name: "Camera", img: camera },
    { id: 7, name: "Bag", img: bag },
  ];

  // Duplicate list for smooth infinite loop
  const repeatedProducts = [...products, ...products];

  return (
    <>
      <div className="bg-gray-100 py-16 px-6 md:px-20">
        <h2 className="text-3xl font-bold text-center mb-10">
          Trending Products
        </h2>

        <div className="overflow-hidden relative">
          <motion.div
            className="flex space-x-6"
            animate={{ x: ["0%", "-100%"] }}
            transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
          >
            {repeatedProducts.map((p, index) => (
              <div
                key={index}
                onClick={() => navigate("/product")}
                className="min-w-[250px] bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition"
              >
                <img
                  src={p.img}
                  alt={p.name}
                  className="w-full h-56 object-cover"
                />
                <div className="p-4 text-center">
                  <h3 className="font-semibold text-lg">{p.name}</h3>
                  <p className="text-gray-500 text-sm mt-1">$99.00</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
      <div className="pb-10 flex justify-center items-center" onClick={() => navigate("/product")}>
        <img
          src={offer}
          alt="Offer"
          className="w-full max-w-6xl h-auto object-cover"
        />
      </div>
    </>
  );
}
