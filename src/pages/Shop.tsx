import React, { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { PRODUCTS } from "../constants";
import { ProductCard } from "../components/ProductCard";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { cn } from "../lib/utils";
import { motion, AnimatePresence } from "motion/react";

export function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const activeCategory = searchParams.get("cat") || "All";
  const activeGender = searchParams.get("gender") || "All";

  const categories = ["All", "Sneakers", "Formal", "Sandals"];
  const genders = ["All", "Men", "Women", "Kids"];

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCategory = activeCategory === "All" || product.category === activeCategory;
      const matchesGender = activeGender === "All" || product.gender === activeGender;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            product.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesGender && matchesSearch;
    });
  }, [activeCategory, activeGender, searchQuery]);

  const updateFilter = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value === "All") {
      newParams.delete(key);
    } else {
      newParams.set(key, value);
    }
    setSearchParams(newParams);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-4">
          <h1 className="text-sm font-black text-green-700 uppercase tracking-[0.3em]">Shop All</h1>
          <h2 className="text-4xl sm:text-6xl font-black text-gray-900 tracking-tighter leading-none italic">
            FIND YOUR <br />PERFECT <span className="text-green-600">PAIR</span>
          </h2>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative flex-grow sm:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search kicks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-full pl-12 pr-6 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-green-600/20 focus:border-green-600 transition-all"
            />
          </div>
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className={cn(
              "flex items-center justify-center space-x-2 px-8 py-4 rounded-full border border-gray-200 font-bold text-sm transition-all",
              isFilterOpen ? "bg-gray-900 text-white border-gray-900" : "bg-white text-gray-900 hover:bg-gray-50"
            )}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters</span>
          </button>
        </div>
      </div>

      {/* Filters Drawer (Mobile/Desktop) */}
      <AnimatePresence>
        {isFilterOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-gray-50 rounded-3xl p-8 grid grid-cols-1 sm:grid-cols-2 gap-12 border border-gray-100">
              <div className="space-y-6">
                <h4 className="text-xs font-black uppercase tracking-widest text-gray-400">Category</h4>
                <div className="flex flex-wrap gap-3">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => updateFilter("cat", cat)}
                      className={cn(
                        "px-6 py-3 rounded-full text-sm font-bold transition-all",
                        activeCategory === cat
                          ? "bg-green-800 text-white shadow-lg shadow-green-800/20"
                          : "bg-white text-gray-600 border border-gray-200 hover:border-green-800"
                      )}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <h4 className="text-xs font-black uppercase tracking-widest text-gray-400">Gender</h4>
                <div className="flex flex-wrap gap-3">
                  {genders.map((g) => (
                    <button
                      key={g}
                      onClick={() => updateFilter("gender", g)}
                      className={cn(
                        "px-6 py-3 rounded-full text-sm font-bold transition-all",
                        activeGender === g
                          ? "bg-green-800 text-white shadow-lg shadow-green-800/20"
                          : "bg-white text-gray-600 border border-gray-200 hover:border-green-800"
                      )}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Product Grid */}
      <div className="space-y-12">
        <div className="flex items-center justify-between">
          <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">
            Showing {filteredProducts.length} results
          </p>
          {(activeCategory !== "All" || activeGender !== "All" || searchQuery) && (
            <button
              onClick={() => {
                setSearchParams({});
                setSearchQuery("");
              }}
              className="text-xs font-black text-red-600 uppercase tracking-widest flex items-center space-x-2 hover:text-red-700"
            >
              <X className="w-3 h-3" />
              <span>Clear All</span>
            </button>
          )}
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <div key={product.id}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          <div className="py-24 text-center space-y-6">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
              <Search className="w-10 h-10 text-gray-300" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-gray-900">No kicks found!</h3>
              <p className="text-gray-500">Try adjusting your filters or search terms.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
