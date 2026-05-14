"use client";

import { useState, useEffect } from "react";
import { fetchUsers } from "@/src/api/productApi";
import ProductCard from "@/src/components/product/ProductCard";

// 1. Define the shape of your data
interface Product {
  id: number;
  name: string;
  email: string;
  website: string;
}

export default function ProductListPage() {
  // 2. Apply the Type to state
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await fetchUsers();

      // Ensure data is an array before setting it
      if (Array.isArray(data)) {
        setProducts(data);
      } else {
        setProducts([]);
      }

      setError(null);
    } catch (err) {
      setError("Failed to load products. Please check your connection.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading) return <div className="p-10 text-center">Loading...</div>;
  if (error)
    return <div className="p-10 text-center text-red-500">{error}</div>;

  return (
    <div className="bg-white p-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-900">
        Our Brass Collection
      </h2>
      <div className="grid grid-cols-1 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 gap-x-8">
        {products.map((item) => (
          <ProductCard
            key={item.id} // This error is now gone!
            name={item.name}
            email={item.email}
            website={item.website}
          />
        ))}
      </div>
    </div>
  );
}
