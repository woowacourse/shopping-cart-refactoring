import { isLength, isNumeric, isShorterThan } from "../utils";

export interface ValidationResult {
  status: "error" | "success";
  message: string;
}

export const checkValidProduct = (
  name: string,
  price: number,
): ValidationResult => {
  if (isLength(name, 0) || isShorterThan(name, 100))
    return makeValidateResult("error", "상품명은 1~100자여야 합니다");

  if (isNumeric(price) && price <= 0)
    return makeValidateResult("error", "가격은 0보다 커야 합니다");

  return makeValidateResult("success", "유효한 상품입니다");
};

const makeValidateResult = (
  status: "error" | "success",
  message: string,
): ValidationResult => ({
  status,
  message,
});
