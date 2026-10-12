import Link from "next/link";
import { UPCOMING_PRODUCTS } from "@/lib/products";

export function UpcomingProducts() {
  return (
    <aside className="upcoming-products" aria-label="Upcoming products">
      {UPCOMING_PRODUCTS.map((product) => (
        <div className="upcoming-products__item" key={product.name}>
          <div>
            <h3><Link href={product.href}>{product.name}<span aria-hidden="true"> ↗</span></Link></h3>
            <p>{product.description}</p>
          </div>
          <span className="product-launch-status">{product.status}</span>
        </div>
      ))}
    </aside>
  );
}
