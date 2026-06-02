export interface Product {
  id: number;
  name: string;
  price: number;
}
export const validateProduct = (name, price) => {
  if (name.length === 0 || name.length > 100) {
    return "상품명은 1~100자여야 합니다";
  }
  if (Number(price) <= 0) {
    return "가격은 0보다 커야 합니다";
  }
  return "";
};
