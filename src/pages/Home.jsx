
import { Link } from "react-router";

const Home = () => {
  return (
    <section className="bg-white shadow-sm p-10 md:p-16 rounded-2xl text-center">
      <h1 className="mb-4 font-bold text-gray-900 text-4xl">
        Chào mừng đến với MyShop
      </h1>

      <p className="mb-8 text-gray-500 text-lg">
        Khám phá những sản phẩm chất lượng với mức giá tốt nhất.
      </p>

      <Link
        to="/products"
        className="inline-block bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold text-white transition"
      >
        Khám phá sản phẩm
      </Link>
    </section>
  );
};

export default Home;
