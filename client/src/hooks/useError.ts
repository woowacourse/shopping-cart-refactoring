import { useState } from "react";
import { validateProduct } from "../domain/Product";

export const useError = () => {
  const [error, setError] = useState("");

  const isValidAddProduct = (name, price) => {
    const errorMessage = validateProduct(name, price);
    setError(errorMessage);

    if (errorMessage !== "") return false;
    return true;
  };

  return {
    error,
    isValidAddProduct,
  };
};
