import { Product } from "prisma/generated";



export interface IProductRepository {
  findAll(): Promise<Product[] | null>;
  findByQueryParams(query: unknown): Promise<Product | Product[] | null>;
}
