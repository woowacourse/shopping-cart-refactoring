import { useEffect, useState } from "react";
import { type Product } from "../domain/Product";
import { infra } from "../infrastructure/infra";

export const useProductService = () => {
  const [products, setProducts] = useState<Product[]>([]);

  // 자연스러운 것이다.
  useEffect(() => {
    const fetchProducts = async () => {
      const products = await infra.fetchProducts();
      setProducts(products);
    };

    fetchProducts();
  }, []);

  const addProduct = async (name, price) => {
    const product = await infra.postProduct(name, price);
    setProducts((prev) => [...prev, product]);
  };

  const deleteProduct = async (id) => {
    await infra.deleteProduct(id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return {
    products,
    addProduct,
    deleteProduct,
  };
};
