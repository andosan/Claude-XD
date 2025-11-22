"use client";

import { useState, useEffect } from "react";
import { Product } from "@/lib/supabase";
import ProductCard from "./ProductCard";
import { useEnquiry } from "@/context/EnquiryContext";

export default function ProductCatalogue() {
  const { addToEnquiry } = useEnquiry();
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedSubCategory, setSelectedSubCategory] = useState("All");
  const [categories, setCategories] = useState<string[]>([]);
  const [subCategories, setSubCategories] = useState<string[]>([]);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch("/api/products");
        const data = await response.json();

        if (!data.success) {
          throw new Error(data.error || "Failed to fetch products");
        }

        setProducts(data.products);
        setFilteredProducts(data.products);

        // Extract unique categories
        const uniqueCategories = [
          ...new Set(data.products.map((p: Product) => p.category).filter(Boolean)),
        ] as string[];
        setCategories(uniqueCategories);

        // Extract unique sub-categories
        const uniqueSubCategories = [
          ...new Set(data.products.map((p: Product) => p.sub_category).filter(Boolean)),
        ] as string[];
        setSubCategories(uniqueSubCategories);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  useEffect(() => {
    let filtered = products;

    // Filter by category
    if (selectedCategory !== "All") {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    // Filter by sub-category
    if (selectedSubCategory !== "All") {
      filtered = filtered.filter((p) => p.sub_category === selectedSubCategory);
    }

    // Filter by search term
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          (p.description && p.description.toLowerCase().includes(term)) ||
          (p.material && p.material.toLowerCase().includes(term)) ||
          (p.category && p.category.toLowerCase().includes(term))
      );
    }

    setFilteredProducts(filtered);
  }, [searchTerm, selectedCategory, selectedSubCategory, products]);

  // Update sub-categories when category changes
  useEffect(() => {
    if (selectedCategory === "All") {
      const uniqueSubCategories = [
        ...new Set(products.map((p: Product) => p.sub_category).filter(Boolean)),
      ] as string[];
      setSubCategories(uniqueSubCategories);
    } else {
      const uniqueSubCategories = [
        ...new Set(
          products
            .filter((p) => p.category === selectedCategory)
            .map((p: Product) => p.sub_category)
            .filter(Boolean)
        ),
      ] as string[];
      setSubCategories(uniqueSubCategories);
    }
    setSelectedSubCategory("All");
  }, [selectedCategory, products]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center bg-red-50 p-6 rounded-lg max-w-md">
          <svg
            className="w-12 h-12 text-red-500 mx-auto mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
          <h3 className="text-lg font-semibold text-red-800 mb-2">
            Error Loading Products
          </h3>
          <p className="text-red-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Sidebar Filters */}
      <div className="w-full lg:w-64 flex-shrink-0">
        {/* Search */}
        <div className="mb-6">
          <label className="block text-sm font-bold text-gray-800 mb-2 tracking-wide">
            SEARCH
          </label>
          <input
            type="text"
            placeholder=""
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-pink-500 focus:border-transparent"
          />
        </div>

        {/* Filters Label */}
        <div className="mb-4">
          <span className="block text-sm font-bold text-gray-800 tracking-wide">
            FILTERS
          </span>
        </div>

        {/* Category Filter */}
        <div className="mb-4">
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded appearance-none bg-white focus:ring-2 focus:ring-pink-500 focus:border-transparent pr-10"
            >
              <option value="All">Categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Sub-Category Filter */}
        <div className="mb-4">
          <div className="relative">
            <select
              value={selectedSubCategory}
              onChange={(e) => setSelectedSubCategory(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded appearance-none bg-white focus:ring-2 focus:ring-pink-500 focus:border-transparent pr-10"
            >
              <option value="All">Sub categories</option>
              {subCategories.map((subCategory) => (
                <option key={subCategory} value={subCategory}>
                  {subCategory}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {/* Category Title */}
        <div className="mb-8">
          <h2 className="text-3xl lg:text-4xl font-bold">
            <span className="text-pink-500">
              {selectedCategory === "All" ? "CATEGORY" : selectedCategory.toUpperCase()}
            </span>
            <span className="text-gray-400 ml-3">
              {selectedSubCategory === "All" ? "SUB CATEGORY" : selectedSubCategory.toUpperCase()}
            </span>
          </h2>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onEnquiry={addToEnquiry}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <svg
              className="w-16 h-16 text-gray-400 mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              No products found
            </h3>
            <p className="text-gray-600">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
