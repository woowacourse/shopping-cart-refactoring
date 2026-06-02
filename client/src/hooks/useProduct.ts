import { useState } from "react";
import type { Product } from "../ProductSection";

export const useProduct = () => {
  const [products, setProducts] = useState<Product[]>([]);

  const fetchProducts = () => {
    fetch("/products")
      .then((res) => res.json())
      .then(setProducts);
  };

  const handleChangeProducts = (products) => {
    setProducts(products);
  };

  return { products, fetchProducts, handleChangeProducts };
};
