export interface Product {
  id: number;
  name: string;
  price: number;
}

export const isValidName = (name: string) =>
  name.length >= 1 && name.length <= 100;
export const isValidPrice = (price: number) => price > 0;
