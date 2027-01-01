
export type Product = {
    id: number;
    name: string;
    description: string | null;
    price: number;
    stock: number;
    category: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
};


export type ProductFormData = {
  name: string;
  description?: string;
  price: number;
  stock?: number;
  category: string;
  isActive?: boolean;
};