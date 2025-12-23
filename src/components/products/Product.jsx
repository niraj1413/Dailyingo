import { useState } from "react";
import { ProductList } from "../../components/productList/ProductList";
import Heading from "../heading/Heading";
import Card from "../card/Card";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";


const Product = () => {
  const categories = ["All", "Fruits", "Vegetables", "Dairy", "Seafood", "Meat"];
  const [activeTab, setActiveTab] = useState("All");

  // ✅ FIX: get searchQuery from Redux
  const searchQuery = useSelector((state) => state.search.query);

  const filteredProducts = ProductList.filter((item) => {
    const matchCategory =
      activeTab === "All" || item.category === activeTab;

    const matchSearch = item.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    return matchCategory && matchSearch;
  });

  return (
    <section>
      <div className="max-w-[1400px] mx-auto px-10 py-20">
        <Heading highlight="Our" heading="Products" />

        {/* Tabs */}
        <div className="flex justify-center gap-3 mt-10 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-5 py-2 rounded-lg text-lg ${
                activeTab === cat
                  ? "bg-gradient-to-b from-orange-400 to-orange-500 text-white"
                  : "bg-zinc-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-12">
          {filteredProducts.slice(0, 8).map((product) => (
            <Card
              key={product.id}
              id={product.id}
              image={product.image}
              title={product.title}
              price={product.price}
            />
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <Link
            to="/allproducts"
            className="bg-gradient-to-b from-orange-300 to-orange-500
            text-white py-3 px-8 rounded-lg hover:scale-105 transition"
          >
            View All
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Product;
