import Image from "next/image";
import { products } from "@/data/products";

export default function Home() {
      const totalProducts = products.length;

    const activeProducts = products.filter(
        (product) => product.isActive
    ).length;

    const totalStock = products.reduce(
        (total, product) => total + product.stock,
        0
    );


  return (

          <main className="container">

            <h1>Product Inventory Dashboard</h1>

            <p>
                Manage your products and monitor your inventory easily.
            </p>

            <div className="stats-grid">

                <div className="stat-card">
                    <h2>{totalProducts}</h2>
                    <p>Total Products</p>
                </div>

                <div className="stat-card">
                    <h2>{activeProducts}</h2>
                    <p>Active Products</p>
                </div>

                <div className="stat-card">
                    <h2>{totalStock}</h2>
                    <p>Total Stock</p>
                </div>

            </div>

        </main>
    );

}
