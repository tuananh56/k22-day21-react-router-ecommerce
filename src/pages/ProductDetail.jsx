
import { Link, useNavigate, useParams } from "react-router";
import products from "../data/products";

const ProductDetail = () => {
  // Lấy ID từ URL
  const { productId } = useParams();

  // Khởi tạo hàm điều hướng
  const navigate = useNavigate();

  // Tìm sản phẩm theo ID
  const product = products.find(
    (item) => item.id === Number(productId)
  );

  // Nếu không tìm thấy sản phẩm
  if (!product) {
    return (
      <div className="bg-white shadow-sm p-10 rounded-2xl text-center">
        <h1 className="mb-3 font-bold text-red-600 text-2xl">
          Sản phẩm không tồn tại!
        </h1>

        <p className="mb-6 text-gray-500">
          Sản phẩm bạn đang tìm kiếm không có trong cửa hàng.
        </p>

        <Link
          to="/products"
          className="inline-block bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg text-white"
        >
          Quay lại danh sách
        </Link>
      </div>
    );
  }

  return (
    <section>
      {/* Nút quay lại */}
      <button
        onClick={() => navigate("/products")}
        className="hover:bg-gray-100 mb-6 px-5 py-2 border border-gray-300 rounded-lg transition"
      >
        ← Quay lại danh sách
      </button>

      {/* Thông tin sản phẩm */}
      <div className="grid grid-cols-1 md:grid-cols-2 bg-white shadow-sm rounded-2xl overflow-hidden">
        <div>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full min-h-80 object-cover"
          />
        </div>

        <div className="p-8 md:p-10">
          <span className="inline-block bg-blue-100 mb-4 px-3 py-1 rounded-full text-blue-600 text-sm">
            {product.category}
          </span>

          <h1 className="mb-5 font-bold text-gray-900 text-3xl">
            {product.name}
          </h1>

          <p className="mb-6 font-bold text-red-600 text-2xl">
            {product.price.toLocaleString("vi-VN")} ₫
          </p>

          <div className="pt-5 border-gray-200 border-t">
            <h2 className="mb-2 font-semibold text-lg">
              Mô tả sản phẩm
            </h2>

            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>
          </div>

          <button
            onClick={() => navigate("/products")}
            className="bg-blue-600 hover:bg-blue-700 mt-8 py-3 rounded-lg w-full font-semibold text-white transition"
          >
            Tiếp tục mua sắm
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductDetail;
