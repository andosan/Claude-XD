"use client";

import { Product } from "@/lib/supabase";

interface ProductCardProps {
  product: Product;
  onEnquiry?: (product: Product) => void;
  onDetails?: (product: Product) => void;
}

export default function ProductCard({ product, onEnquiry, onDetails }: ProductCardProps) {
  const handleEnquiry = () => {
    if (onEnquiry) {
      onEnquiry(product);
    }
  };

  const handleDetails = () => {
    if (onDetails) {
      onDetails(product);
    }
  };

  return (
    <div className="bg-white overflow-hidden">
      {/* Image */}
      <div className="relative aspect-[4/3] bg-gray-200">
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <svg
              className="w-16 h-16"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="py-4">
        <h3 className="text-lg font-medium text-gray-900 mb-1">
          {product.name}
        </h3>
        <p className="text-gray-500 text-sm mb-4">
          {product.material || "Material"}
        </p>

        {/* Price */}
        <div className="flex items-baseline justify-end mb-4">
          <span className="text-gray-500 text-sm mr-2">price from</span>
          <span className="text-3xl font-light text-gray-900">
            {typeof product.price === 'number' ? product.price : product.price}
          </span>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={handleDetails}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-300 rounded text-gray-700 hover:bg-gray-50 transition-colors text-sm font-medium"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            DETAILS
          </button>
          <button
            onClick={handleEnquiry}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-pink-500 text-white rounded hover:bg-pink-600 transition-colors text-sm font-medium"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            ENQUIRY
          </button>
        </div>
      </div>
    </div>
  );
}
