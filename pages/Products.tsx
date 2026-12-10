import React, { useState, useMemo } from "react";
import Container from "../components/layout/Container";
import SectionTitle from "../components/ui/SectionTitle";
import FilterBar from "../components/products/FilterBar";
import ProductGrid from "../components/products/ProductGrid";
import { products } from "../data/products";
import { Product } from "../types";
import Button from "../components/ui/Button";

const Products: React.FC = () => {
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState("الكل");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch =
        p.name.includes(search) || p.shortDescription.includes(search);
      const matchesTag =
        activeTag === "الكل" || p.tags.includes(activeTag as any);
      return matchesSearch && matchesTag;
    });
  }, [search, activeTag]);

  return (
    <div className="py-8 sm:py-12 min-h-screen bg-gray-50/50">
      <Container>
        <div className="animate-fade-in-up">
          <SectionTitle
            title="منتجاتنا المنسوجة"
            subtitle="نقدم حلول تعبئة وتغليف قماشية متخصصة: الجمبو باج، السلينج باج، وجميع أنواع الشكائر."
          />
        </div>

        <div className="animate-fade-in-up delay-100">
          <FilterBar
            search={search}
            setSearch={setSearch}
            activeTag={activeTag}
            setActiveTag={setActiveTag}
          />
        </div>

        <div className="animate-fade-in-up delay-200">
          <ProductGrid
            products={filteredProducts}
            onShowDetails={(p) => setSelectedProduct(p)}
          />
        </div>
      </Container>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-[2rem] w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col md:flex-row shadow-2xl relative">
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 left-4 z-10 bg-white/80 p-2 rounded-full hover:bg-white text-slate-900 transition-colors"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <div className="md:w-1/2 h-64 md:h-auto">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="md:w-1/2 p-8 md:p-12 overflow-y-auto">
              <div className="flex flex-wrap gap-2 mb-4">
                {selectedProduct.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-bold uppercase tracking-wider text-[#145D31] bg-green-50 px-3 py-1 rounded-full border border-green-100"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h2 className="text-3xl font-black text-slate-900 mb-4">
                {selectedProduct.name}
              </h2>
              <p className="text-gray-500 mb-8 leading-relaxed font-light">
                {selectedProduct.shortDescription}
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                    <span className="w-2 h-6 bg-[#145D31] rounded-full"></span>
                    المميزات الفنية
                  </h3>
                  <ul className="space-y-3">
                    {selectedProduct.highlights.map((h, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm text-gray-600"
                      >
                        <svg
                          className="w-4 h-4 text-[#145D31] mt-0.5 shrink-0"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-gray-100">
                <a
                  href={`https://wa.me/201507751781?text=استفسار بخصوص ${selectedProduct.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button className="w-full">طلب المنتج الآن</Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;
