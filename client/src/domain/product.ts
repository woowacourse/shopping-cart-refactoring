export interface Product {
  id: number;
  name: string;
  price: number;
}

export function validateProduct(name: string, price: number): string | null {
  if (name.length === 0 || name.length > 100) return "상품명은 1~100자여야 합니다";
  if (price <= 0) return "가격은 0보다 커야 합니다";
  return null;
}
