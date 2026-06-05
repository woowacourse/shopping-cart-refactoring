import { useState, useEffect } from "react";
import type { Product } from "../domain/product";
import { validateProduct } from "../domain/product";
import type { ProductRepository } from "../repositories/productRepository";

export function useProducts(repository: ProductRepository) {
  const [products, setProducts] = useState<Product[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    repository.getAll().then(setProducts);
  }, [repository]);

  const handleAdd = async () => {
    const validationError = validateProduct(name, Number(price));
    if (validationError) {
      setError(validationError);
      return;
    }
    setError("");
    const product = await repository.add(name, Number(price));
    setProducts((prev) => [...prev, product]);
    setName("");
    setPrice("");
  };

  const handleDelete = async (id: number) => {
    await repository.remove(id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return { products, name, price, error, setName, setPrice, handleAdd, handleDelete };
}
