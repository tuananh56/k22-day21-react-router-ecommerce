
import { useSearchParams } from "react-router";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Lấy dữ liệu từ URL
  const keyword = searchParams.get("keyword") || "";
  const category = searchParams.get("category") || "all";

  // Tìm kiếm và lọc sản phẩm
  const filteredProducts = products.filter((product) => {
    const matchKeyword = product.name
      .toLowerCase()
      .includes(keyword.trim().toLowerCase());

    const matchCategory =
      category === "all" || product.category === category;

    return matchKeyword && matchCategory;
  });

  // Cập nhật từ khóa, giữ nguyên category
  const handleSearch = (value) => {
    const newParams = new URLSearchParams(searchParams);

    if (value.trim()) {
      newParams.set("keyword", value);
    } else {
      newParams.delete("keyword");
    }

    setSearchParams(newParams);
  };

  // Cập nhật category, giữ nguyên keyword
  const handleCategory = (value) => {
    const newParams = new URLSearchParams(searchParams);

    if (value === "all") {
      newParams.delete("category");
    } else {
      newParams.set("category", value);
    }

    setSearchParams(newParams);
  };

  return (
    <section>
      <h1 className="mb-2 font-bold text-gray-900 text-3xl">
        Sản phẩm
      </h1>

      <p className="mb-6 text-gray-500">
        Khám phá các sản phẩm của MyShop.
      </p>

      {/* Tìm kiếm và lọc */}
      <div className="flex md:flex-row flex-col gap-4 mb-8">
        <input
          type="text"
          placeholder="Tìm kiếm sản phẩm..."
          value={keyword}
          onChange={(e) => handleSearch(e.target.value)}
          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
        />

        <select
          value={category}
          onChange={(e) => handleCategory(e.target.value)}
          className="bg-white px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">Tất cả danh mục</option>
          <option value="electronics">Điện tử</option>
          <option value="fashion">Thời trang</option>
          <option value="accessories">Phụ kiện</option>
        </select>
      </div>

      {/* Kết quả */}
      <p className="mb-5 text-gray-500">
        Tìm thấy {filteredProducts.length} sản phẩm
      </p>

      {filteredProducts.length > 0 ? (
        <div className="gap-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="bg-white p-10 rounded-xl text-center">
          <h2 className="font-semibold text-gray-700 text-xl">
            Không tìm thấy sản phẩm phù hợp
          </h2>
          <p className="mt-2 text-gray-500">
            Hãy thử từ khóa hoặc danh mục khác.
          </p>
        </div>
      )}
    </section>
  );
};

export default Products;
