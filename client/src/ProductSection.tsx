// src/ProductPage.tsx  — 모든 게 여기 있다
import { useState, useEffect, ChangeEvent } from "react";

import { getProduct, postProduct, deleteProduct } from "./api";

interface Product {
  id: number;
  name: string;
  price: number;
}

const validateProduct = (name: string, price: string) => {
  if (name.length === 0 || name.length > 100) {
    throw new Error("상품명은 1~100자여야 합니다");
  }
  if (Number(price) <= 0) {
    throw new Error("가격은 0보다 커야 합니다");
  }
};

const useProductForm = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const handleNameChange = (e: ChangeEvent<HTMLInputElement>) =>
    setName(e.target.value);
  const handlePriceChange = (e: ChangeEvent<HTMLInputElement>) =>
    setPrice(e.target.value);

  const reset = () => {
    setName("");
    setPrice("");
  };

  return { name, price, handleNameChange, handlePriceChange, reset };
};

const useGetProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    getProduct().then(setProducts);
  }, []);

  return { products, setProducts };
};

export default function ProductSection() {
  const { products, setProducts } = useGetProducts();

  const [error, setError] = useState("");

  const { name, price, handleNameChange, handlePriceChange, reset } =
    useProductForm();
  const handleAdd = async () => {
    try {
      validateProduct(name, price);
      setError("");

      const res = await postProduct(name, price);
      const product = await res.json();

      setProducts((prev) => [...prev, product]);

      reset();
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
        return;
      }
    }
  };

  const handleDelete = async (id: number) => {
    await deleteProduct(id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div>
      <input value={name} onChange={handleNameChange} placeholder="상품명" />
      <input
        value={price}
        onChange={handlePriceChange}
        placeholder="가격"
        type="number"
      />
      <button onClick={handleAdd}>추가</button>
      {error && <p>{error}</p>}
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {product.name} — {product.price.toLocaleString()}원
            <button onClick={() => handleDelete(product.id)}>삭제</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
