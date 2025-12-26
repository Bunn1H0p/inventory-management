"use client";

import { useCreateProductMutation, useGetProductsQuery } from "@/state/api";
import { PlusCircleIcon, SearchIcon } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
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

const Products = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const urlSearch = searchParams.get("search") ?? "";

  const [searchTerm, setSearchTerm] = useState(urlSearch);

  useEffect(() => {
    setSearchTerm(urlSearch);
  }, [urlSearch]);

  const debouncedSearchTerm = useDebouncedValue(searchTerm, 300);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const {
    data: products,
    isLoading,
    isError,
  } = useGetProductsQuery(debouncedSearchTerm);

  const [createProduct] = useCreateProductMutation();

  const handleCreateProduct = async (productData: ProductFormData) => {
    await createProduct(productData);
  };

  const setUrlSearch = useCallback((term: string) => {
    const params = new URLSearchParams(searchParams.toString());
    const trimmed = term.trim();
  
    if (trimmed) params.set("search", trimmed);
    else params.delete("search");
  
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }, [router, pathname, searchParams]);

  const debouncedUrlSearch = useDebouncedValue(searchTerm, 500);

  useEffect(() => {
    if (debouncedUrlSearch.trim() !== urlSearch.trim()) {
      setUrlSearch(debouncedUrlSearch);
    }
  }, [debouncedUrlSearch, urlSearch, setUrlSearch]);

  const onSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const trimmed = searchTerm.trim();
      setSearchTerm(trimmed);
      setUrlSearch(trimmed);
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
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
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
              {/* IMAGE PLACEHOLDER */}
              <div className="mb-3 flex h-36 w-36 items-center justify-center rounded-2xl bg-accent text-muted-foreground">
                img
              </div>

              <h3 className="text-lg font-semibold text-foreground">
                {product.name}
              </h3>

              <p className="text-foreground">
                ${product.price.toFixed(2)}
              </p>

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

      {/* MODAL */}
      <CreateProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={handleCreateProduct}
      />
    </div>
  );
};

export default Products;
