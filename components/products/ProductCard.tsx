
import React, { useState } from 'react';
import { Product } from '../../types';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

interface ProductCardProps {
  product: Product;
  onShowDetails: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onShowDetails }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all group border border-gray-100">
      <div className="h-64 overflow-hidden relative">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 flex flex-wrap gap-2">
          {product.tags.slice(0, 1).map(tag => (
            <Badge key={tag} className="shadow-sm">{tag}</Badge>
          ))}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-[#145D31] transition-colors">
          {product.name}
        </h3>
        <p className="text-gray-500 text-sm mb-6 line-clamp-2 leading-relaxed">
          {product.shortDescription}
        </p>
        <Button 
          variant="outline" 
          className="w-full text-sm py-2"
          onClick={() => onShowDetails(product)}
        >
          تفاصيل المنتج
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;
