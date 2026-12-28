
import { products } from "@/data/products";
import ProductCard from "@/custom_components/ProductCard";

export default function ProductsPage() {

    return (
        <main className="container">

            <h1>All Products</h1>

            <p>Explore our product inventory.</p>

            <div className="product-grid">

                {products.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}

            </div>

        </main>
    );
}
