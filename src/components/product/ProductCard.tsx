import React from "react";

// Define what a Product looks like
interface ProductProps {
  name: string;
  email: string; // Using email as a placeholder for description
  website: string; // Using website as a placeholder for category
}

export default function ProductCard({ name, email, website }: ProductProps) {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-all hover:shadow-md">
      {/* Placeholder Image */}
      <div className="aspect-square bg-gray-100 group-hover:opacity-75">
        <div className="flex h-full items-center justify-center text-gray-400">
          Metal Item Image
        </div>
      </div>

      <div className="flex flex-1 flex-col space-y-2 p-4">
        <h3 className="text-sm font-medium text-gray-900">
          <span aria-hidden="true" className="absolute inset-0" />
          {name}
        </h3>
        <p className="text-xs text-gray-500 line-clamp-2">{email}</p>
        <div className="flex flex-1 flex-col justify-end">
          <p className="text-xs italic text-gray-400">{website}</p>
          <p className="text-base font-medium text-slate-900 mt-2">
            ₹ 1,200.00
          </p>
        </div>
      </div>
    </div>
  );
}
