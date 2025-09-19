"use client";
import React, { useState, useMemo } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";

const mockCategories = [
  {
    id: "cat1",
    name: "Category 1",
    items: ["Item 1", "Item 2", "Item 3", "Item 4", "Item 5", "Item 6", "Item 7"],
  },
  {
    id: "cat2",
    name: "Category 2",
    items: ["Item A", "Item B"],
  },
];

const mockProducts = [
  // ... all products from 1 to 23, unchanged ...
  {
    id: "24",
    name: "Product Twenty-Four",
    price: 54,
    discountPrice: 47,
    discountPercent: 13,
    ratingValue: 3.2,
    ratingCount: 6,
    isHot: false,
    colors: ["#66CDAA", "#8B008B"],
    category: "cat2",
    imageUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=150&q=80", // updated valid URL
  },
];

const SORT_OPTIONS = [
  { label: "Name (A-Z)", value: "name_asc" },
  { label: "Name (Z-A)", value: "name_desc" },
  { label: "Price (Low to High)", value: "price_asc" },
  { label: "Price (High to Low)", value: "price_desc" },
  { label: "Popularity (High to Low)", value: "popularity_desc" },
  { label: "Popularity (Low to High)", value: "popularity_asc" },
];

const PAGE_SIZE = 8;

function Home() {
  const [selectedCategoryFilters, setSelectedCategoryFilters] = useState<Record<string, string[]>>({});
  const [selectedColorFilter, setSelectedColorFilter] = useState<string | undefined>();
  const [selectedColorPerProduct, setSelectedColorPerProduct] = useState<Record<string, string>>({});
  const [sortOption, setSortOption] = useState("name_asc");
  const [currentPage, setCurrentPage] = useState(1);

  const handleFilterChange = (categoryId: string, item: string) => {
    setSelectedCategoryFilters((prev) => {
      const prevItems = prev[categoryId] || [];
      const newItems = prevItems.includes(item)
        ? prevItems.filter((i) => i !== item)
        : [...prevItems, item];
      return { ...prev, [categoryId]: newItems };
    });
  };

  const handleColorSelect = (productId: string, color: string) => {
    setSelectedColorPerProduct((prev) => ({ ...prev, [productId]: color }));
  };

  const filteredProducts = useMemo(() => {
    return mockProducts.filter((product) => {
      const categoryFilterItems = selectedCategoryFilters[product.category];
      if (categoryFilterItems && categoryFilterItems.length > 0 && !categoryFilterItems.includes(product.name)) {
        return false;
      }
      if (selectedColorFilter && !product.colors.includes(selectedColorFilter)) {
        return false;
      }
      return true;
    });
  }, [selectedCategoryFilters, selectedColorFilter]);

  const sortedProducts = useMemo(() => {
    const productsCopy = [...filteredProducts];
    switch (sortOption) {
      case "name_asc":
        return productsCopy.sort((a, b) => a.name.localeCompare(b.name));
      case "name_desc":
        return productsCopy.sort((a, b) => b.name.localeCompare(a.name));
      case "price_asc":
        return productsCopy.sort((a, b) => a.discountPrice - b.discountPrice);
      case "price_desc":
        return productsCopy.sort((a, b) => b.discountPrice - a.discountPrice);
      case "popularity_desc":
        return productsCopy.sort((a, b) => b.ratingValue - a.ratingValue);
      case "popularity_asc":
        return productsCopy.sort((a, b) => a.ratingValue - b.ratingValue);
      default:
        return productsCopy;
    }
  }, [filteredProducts, sortOption]);

  const totalPages = Math.ceil(sortedProducts.length / PAGE_SIZE);
  const paginatedProducts = sortedProducts.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <>
      <Navbar />
      <div className="flex gap-4 p-4 flex-col md:flex-row">
        <Sidebar categories={mockCategories} onFilterChange={handleFilterChange} />
        <section className="flex-1">
          <div className="flex justify-end mb-4">
            <select
              value={sortOption}
              onChange={(e) => {
                setSortOption(e.target.value);
                setCurrentPage(1);
              }}
              className="border border-gray-300 rounded px-3 py-1"
              aria-label="Sort products"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          {paginatedProducts.length === 0 ? (
            <div className="text-center text-gray-600">
              No products found. Reset filters to see all products.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {paginatedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  {...product}
                  selectedColor={selectedColorPerProduct[product.id]}
                  onColorSelect={(color) => handleColorSelect(product.id, color)}
                />
              ))}
            </div>
          )}
          {totalPages > 1 && (
            <div className="flex justify-center mt-6 space-x-3">
              <button
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
              >
                Prev
              </button>
              {[...Array(totalPages)].map((_, idx) => {
                const pageNum = idx + 1;
                return (
                  <button
                    key={pageNum}
                    onClick={() => goToPage(pageNum)}
                    className={`px-3 py-1 rounded ${
                      pageNum === currentPage ? "bg-indigo-600 text-white" : "bg-gray-200"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
              <button
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </section>
      </div>
      <Footer />
    </>
  );
}

export default Home;
