import { Carousel } from "@/components/Carousel";
import { ProductCard } from "@/components/cards/ProductCard";
import { Container } from "@/components/ui/Container";
import { products } from "@/data/products";

// Show the three digital products on a full-width section.
export function Products() {
  return (
    <section id="products" className="scroll-mt-24 bg-section py-16">
      <Container>
        <Carousel
          eyebrow="DIGITAL PRODUCTS"
          title="ของดีจาก PanNote"
          subtitle="แบบและโน้ตที่พร้อมส่งต่อ ราคาและลิงก์ซื้อจะมาทีหลัง"
        >
          {products.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </Carousel>
      </Container>
    </section>
  );
}
