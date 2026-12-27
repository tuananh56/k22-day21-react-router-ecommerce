
import { Link } from "react-router";

const NotFound = () => {
  return (
    <div className="py-20 text-center">
      <h1 className="font-bold text-blue-600 text-7xl">404</h1>

      <h2 className="mt-4 font-bold text-2xl">
        Trang không tồn tại
      </h2>

      <p className="mt-3 mb-6 text-gray-500">
        Đường dẫn bạn truy cập không hợp lệ.
      </p>

      <Link
        to="/"
        className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg text-white"
      >
        Quay về trang chủ
      </Link>
    </div>
  );
};

export default NotFound;
