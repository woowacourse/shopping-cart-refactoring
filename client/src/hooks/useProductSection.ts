import { useEffect, useState } from "react";
import type { Product } from "../domain/product";
import { productApi } from "../api/productApi";

export default function useProductSection(name: string, price: string) {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("/products")
      .then((res) => res.json())
      .then(setProducts);
  }, []);

  const addProduct = async () => {
    const res = await productApi.post({ name, price });
    const product = await res.json();
    setProducts((prev) => [...prev, product]);
  };

  const handleDelete = async (id: number) => {
    await productApi.delete(id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return { products, addProduct, handleDelete };
}
