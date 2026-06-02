import { useState } from "react";
import { ERROR_MESSAGE } from "../util/message";
import { isValidName, isValidPrice } from "../domain/product";

export default function useError(name: string, price: string) {
  const [error, setError] = useState("");

  const errorHandleAdd = (): boolean => {
    if (!isValidName(name)) {
      setError(ERROR_MESSAGE.INVALID_ITEM_NAME);
      return false;
    }
    if (!isValidPrice(Number(price))) {
      setError(ERROR_MESSAGE.INVALID_PRICE_RANGE);
      return false;
    }
    setError("");
    return true;
  };
  return { error, errorHandleAdd };
}
