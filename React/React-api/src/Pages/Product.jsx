import { useEffect, useState } from "react";
import api from "../config/AxiosConfig";
import { AiOutlineLoading } from "react-icons/ai";
import { VscErrorCompact } from "react-icons/vsc";
import { TfiFaceSad } from "react-icons/tfi";

const Products = () => {
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await api.get("/products");

      setProducts(res.data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <>
      {loading ? (
        <div className="w-full h-[90vh] flex justify-center items-center">
          <div className="text-6xl">
            <AiOutlineLoading className="animate-spin text-green-500" />
          </div>
        </div>
      ) : error ? (
        <div className="w-full h-[90vh] flex justify-center items-center">
          <div className="flex flex-col gap-4 items-center justify-center">
            <VscErrorCompact className=" text-red-500 text-6xl" />
            {error}
          </div>
        </div>
      ) : products.length >= 0 ? (
        
<div className="w-full min-h-[90vh] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-5">

  {products.map((item) => (

    <div
      key={item.id}
      className="border rounded-xl shadow-md p-4 hover:shadow-xl transition duration-300 flex flex-col"
    >

      {/* Product Image */}
      <div className="h-50 flex justify-center items-center">
        <img
          src={item.image}
          alt={item.title}
          className="h-full w-full object-contain"
        />
      </div>

      {/* Product Details */}
      <div className="mt-4 flex-1">

        <h2 className="text-lg font-semibold line-clamp-2">
          {item.title}
        </h2>

        <p className="text-gray-500 text-sm mt-2">
          {item.category}
        </p>

        <p className="text-yellow-500 mt-2">
          ⭐ {item.rating?.rate || "New"}
        </p>

        <h3 className="text-xl font-bold text-green-600 mt-2">
          ₹ {item.price}
        </h3>

      </div>

      {/* Add To Cart */}
      <button
        onClick={() => addToCart(item)}
        className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 rounded-lg mt-4"
      >
        Add To Cart
      </button>

    </div>

  ))}

</div>
        
      ) : (
        <div className="w-full h-[90vh] flex justify-center items-center">
          <div className="flex flex-col gap-4 items-center justify-center">
            <TfiFaceSad className=" text-red-500 text-6xl" />
            {"No item Found"}
          </div>
        </div>
      )}
    </>
  );
};

export default Products;