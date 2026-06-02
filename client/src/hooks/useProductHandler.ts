import { useState } from "react";

export const useProductHandler = ({ handleChangeProducts }) => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [error, setError] = useState("");

  const handleAdd = async () => {
    const isValid = validateProduct();
    if (!isValid) return;

    // 유효할 때
    setError("");

    const res = await fetch("/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, price: Number(price) }),
    });

    const product = await res.json();

    handleChangeProducts((prev) => [...prev, product]);

    setName("");
    setPrice("");
  };

  const handleDelete = async (id: number) => {
    await fetch(`/products/${id}`, { method: "DELETE" });
    handleChangeProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const validateProduct = () => {
    if (name.length === 0 || name.length > 100) {
      setError("상품명은 1~100자여야 합니다");
      return false;
    }
    if (Number(price) <= 0) {
      setError("가격은 0보다 커야 합니다");
      return false;
    }
    return true;
  };

  return { error, handleAdd, handleDelete, name, price, setName, setPrice };
};
