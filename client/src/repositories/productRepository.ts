import type { Product } from "../domain/product";

export interface ProductRepository {
  getAll(): Promise<Product[]>;
  add(name: string, price: number): Promise<Product>;
  remove(id: number): Promise<void>;
}
