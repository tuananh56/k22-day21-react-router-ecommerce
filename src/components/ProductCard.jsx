
import { Link } from "react-router";

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white shadow-sm hover:shadow-lg rounded-xl overflow-hidden transition">
      <Link to={`/products/${product.id}`}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-56 object-cover"
        />
      </Link>

      <div className="p-4">
        <p className="mb-2 text-blue-600 text-sm">
          {product.category}
        </p>

        <Link to={`/products/${product.id}`}>
          <h3 className="font-semibold text-gray-800 hover:text-blue-600 text-lg">
            {product.name}
          </h3>
        </Link>

        <p className="mt-3 font-bold text-red-600 text-lg">
          {product.price.toLocaleString("vi-VN")} ₫
        </p>

        <Link
          to={`/products/${product.id}`}
          className="block bg-blue-600 hover:bg-blue-700 mt-4 py-2 rounded-lg text-white text-center transition"
        >
          Xem chi tiết
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
