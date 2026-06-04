import type { Product } from "../domain/Product";

export interface apiInterface {
  fetchDeleteProduct(id: number): Promise<void>;
  fetchProducts(): Promise<Product[]>;
  fetchAddProduct(body: { name: string; price: number }): Promise<Product>;
}
