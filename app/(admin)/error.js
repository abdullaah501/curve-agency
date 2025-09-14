'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Error({ error, reset }) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleReset = async () => {
    if (reset) {
      setIsLoading(true);
      try {
        await reset();
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50" role="alert">
      <h2 className="text-2xl font-bold text-gray-800">Something went wrong!</h2>
      <p className="mt-2 text-gray-600">{error?.message || "An unexpected error occurred."}</p>
      <div className="flex gap-4 mt-6">
        <button
          onClick={handleReset}
          className="p-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          aria-label="Try again"
          disabled={isLoading}
        >
          {isLoading ? "Retrying..." : "Try Again"}
        </button>
        <button
          onClick={() => router.push("/")}
          className="p-2 bg-gray-500 text-white rounded hover:bg-gray-600"
          aria-label="Go to home page"
        >
          Go Home
        </button>
      </div>
    </div>
  );
}