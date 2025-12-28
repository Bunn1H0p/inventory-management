"use client";

import { useCreateProductMutation, useGetProductsQuery } from "@/state/api";
import { PlusCircleIcon, SearchIcon } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Header from "@/app/(components)/Header";
import Rating from "@/app/(components)/Rating";
import CreateProductModal from "./CreateProductModal";

type ProductFormData = {
  name: string;
  price: number;
  stockQuantity: number;
  rating: number;
};

function useDebouncedValue<T>(value: T, delay = 300) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);

  return debounced;
}

const normalizeQuery = (s: string) =>
  s.trim().toLowerCase().replace(/\s+/g, " "); // collapse multiple spaces

const Products = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const urlSearch = searchParams.get("search") ?? "";

  // ✅ What the user sees/types (NOT normalized)
  const [searchTerm, setSearchTerm] = useState(urlSearch);

  // ✅ Only handling is normalized (API + URL)
  const normalizedForHandling = useMemo(
    () => normalizeQuery(searchTerm),
    [searchTerm]
  );

  useEffect(() => {
    console.log("raw vs normalized:", {
      raw: JSON.stringify(searchTerm),
      normalized: JSON.stringify(normalizedForHandling),
    });
  }, [searchTerm, normalizedForHandling]);

  // One debounce for both API + URL updates
  const debouncedNormalized = useDebouncedValue(normalizedForHandling, 300);

  useEffect(() => {
    console.log("debouncedNormalized:", JSON.stringify(debouncedNormalized));
  }, [debouncedNormalized]);

  const { data: products, isLoading, isError } =
    useGetProductsQuery(debouncedNormalized);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [createProduct] = useCreateProductMutation();

  const handleCreateProduct = async (productData: ProductFormData) => {
    await createProduct(productData);
  };

  const setUrlSearch = useCallback(
    (normalizedTerm: string) => {
      const params = new URLSearchParams(searchParams.toString());

      if (normalizedTerm) params.set("search", normalizedTerm);
      else params.delete("search");

      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [router, pathname, searchParams]
  );

  // ✅ Compare normalized-to-normalized to avoid the SUNCEP/suncep infinite replace loop
  useEffect(() => {
    const normalizedUrl = normalizeQuery(urlSearch);

    if (debouncedNormalized !== normalizedUrl) {
      setUrlSearch(debouncedNormalized);
    }
  }, [debouncedNormalized, urlSearch, setUrlSearch]);

  const onSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      // optional: commit immediately (skip waiting for debounce)
      setUrlSearch(normalizeQuery(searchTerm));
    }
  };

  if (isLoading) {
    return <div className="py-4 text-muted-foreground">Loading...</div>;
  }

  if (isError || !products) {
    return (
      <div className="py-4 text-center text-destructive">
        Failed to fetch products
      </div>
    );
  }

  return (
    <div className="mx-auto w-full pb-5">
      {/* SEARCH BAR */}
      <div className="mb-6">
        <div className="flex items-center rounded-lg border border-border bg-background">
          <SearchIcon className="m-2 h-5 w-5 text-muted-foreground" />
          <input
            className="w-full rounded-lg bg-background px-4 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none"
            placeholder="Search products..."
            value={searchTerm} // ✅ shows exactly what user typed
            onChange={(e) => {
              console.log("onChange raw:", JSON.stringify(e.target.value));
              setSearchTerm(e.target.value);
            }}
            onKeyDown={onSearchKeyDown}
          />
        </div>
      </div>

      {/* HEADER BAR */}
      <div className="mb-6 flex items-center justify-between">
        <Header name="Products" />

        <button
          className="flex items-center rounded-lg bg-primary px-4 py-2 font-semibold text-background transition hover:opacity-90"
          onClick={() => setIsModalOpen(true)}
        >
          <PlusCircleIcon className="mr-2 h-5 w-5" />
          Create Product
        </button>
      </div>

      {/* BODY PRODUCTS LIST */}
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <div
            key={product.productId}
            className="rounded-lg border border-border bg-background p-4 shadow"
          >
            <div className="flex flex-col items-center">
              <div className="mb-3 flex h-36 w-36 items-center justify-center rounded-2xl bg-accent text-muted-foreground">
                img
              </div>

              <h3 className="text-lg font-semibold text-foreground">
                {product.name}
              </h3>

              <p className="text-foreground">${product.price.toFixed(2)}</p>

              <div className="mt-1 text-sm text-muted-foreground">
                Stock: {product.stockQuantity}
              </div>

              {product.rating && (
                <div className="mt-2 flex items-center">
                  <Rating rating={product.rating} />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <CreateProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={handleCreateProduct}
      />
    </div>
  );
};

export default Products;
