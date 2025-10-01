import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  image: string;
  title: string;
  description: string;
  onOrderClick?: () => void;
}

export default function ProductCard({ image, title, description, onOrderClick }: ProductCardProps) {
  return (
    <Card className="overflow-hidden rounded-2xl hover-elevate transition-all">
      <div className="aspect-[3/4] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2 text-foreground" data-testid="text-product-title">
          {title}
        </h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
        {onOrderClick && (
          <Button
            onClick={onOrderClick}
            className="w-full rounded-full mt-4"
            data-testid="button-order-now"
          >
            Order Now
          </Button>
        )}
      </div>
    </Card>
  );
}
