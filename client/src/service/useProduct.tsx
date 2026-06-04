import { useState, useEffect } from "react";
import { type Product } from "../domain/Product";
import { type apiInterface } from "../infrastructure/apiInterface";

export default function useProduct(
  name: string,
  price: number,
  api: apiInterface,
) {
  const [products, setProducts] = useState<Product[]>([]);

  const addProduct = async () => {
    const product = await api.fetchAddProduct({ name, price: Number(price) });
    setProducts((prev) => [...prev, product]);
  };

  const deleteProduct = async (id: number) => {
    await api.fetchDeleteProduct(id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  useEffect(
    function initialProducts() {
      const handleGet = async () => {
        const data = await api.fetchProducts();
        setProducts(data);
      };
      handleGet();
    },
    [api],
  );

  return { products, addProduct, deleteProduct };
}
