
import { Product } from "@/types/product";

export const products: Product[] = [
    {
        id: 1,
        name: "Gaming Laptop",
        description: "High performance gaming laptop",
        price: 85000,
        stock: 10,
        category: "Electronics",
        isActive: true,
        createdAt: "2026-01-10",
        updatedAt: "2026-02-15"
    },
    {
        id: 2,
        name: "Wireless Mouse",
        description: "Wireless optical mouse",
        price: 1200,
        stock: 25,
        category: "Electronics",
        isActive: true,
        createdAt: "2026-01-12",
        updatedAt: "2026-02-16"
    },
    {
        id: 3,
        name: "Mechanical Keyboard",
        description: null,
        price: 3500,
        stock: 15,
        category: "Electronics",
        isActive: false,
        createdAt: "2026-01-15",
        updatedAt: "2026-02-18"
    },
    {
        id: 4,
        name: "Office Chair",
        description: "Comfortable office chair",
        price: 6500,
        stock: 8,
        category: "Furniture",
        isActive: true,
        createdAt: "2026-01-20",
        updatedAt: "2026-02-20"
    },
    {
        id: 5,
        name: "Study Table",
        description: "Wooden study table",
        price: 7500,
        stock: 5,
        category: "Furniture",
        isActive: true,
        createdAt: "2026-01-22",
        updatedAt: "2026-02-22"
    },
    {
        id: 6,
        name: "Notebook",
        description: "A4 size writing notebook",
        price: 100,
        stock: 50,
        category: "Stationery",
        isActive: true,
        createdAt: "2026-01-25",
        updatedAt: "2026-02-25"
    }
];
