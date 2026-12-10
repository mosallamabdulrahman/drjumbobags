import React from "react";
import { Product } from "../../types";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  onShowDetails: (product: Product) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  onShowDetails,
}) => {
  if (products.length === 0) {
    return (
      <div className="text-center py-8 sm:py-12 bg-gray-50 rounded-3xl">
        <p className="text-gray-400 text-xl font-medium">
          لم يتم العثور على منتجات تطابق بحثك.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onShowDetails={onShowDetails}
        />
      ))}
    </div>
  );
};

export default ProductGrid;
