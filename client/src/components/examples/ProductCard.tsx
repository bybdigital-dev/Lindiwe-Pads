import ProductCard from '../ProductCard';
import productImage from '@assets/generated_images/Sanitary_pad_product_packaging_7ced385b.png';

export default function ProductCardExample() {
  return (
    <div className="p-8 bg-background max-w-sm">
      <ProductCard
        image={productImage}
        title="Classic Comfort Pads"
        description="Our signature product - ultra-absorbent, comfortable, and designed for everyday use."
        onOrderClick={() => console.log('Order clicked')}
      />
    </div>
  );
}
