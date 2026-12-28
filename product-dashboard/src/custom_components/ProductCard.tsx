
import Link from "next/link";
import { Product } from "@/types/product";
import styles from "./ProductCard.module.css";

type Props = {
    product: Product;
};

export default function ProductCard({ product }: Props) {

    return (
        <div className={styles.card}>

            <h2 className={styles.name}>
                {product.name}
            </h2>

            <p>
                <strong>Category:</strong> {product.category}
            </p>

            <p>
                <strong>Price:</strong> {product.price}
            </p>

            <p>
                <strong>Stock:</strong> {product.stock}
            </p>

            <p>
                <strong>Description:</strong>{" "}
                {product.description ?? "No description"}
            </p>

            <p>
                <strong>Status:</strong>{" "}
                {product.isActive ? "Active" : "Inactive"}
            </p>

            <Link
                href={`/products/${product.id}`}
                className={styles.link}
            >
                View details
            </Link>

        </div>
    );
}
