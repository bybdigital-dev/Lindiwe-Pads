import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import productImage from "@assets/generated_images/Sanitary_pad_product_packaging_7ced385b.png";

export default function Products() {
  const products = [
    {
      title: "Classic Comfort Pads",
      description:
        "Our signature product - ultra-absorbent, comfortable, and designed for everyday use. Perfect for moderate to heavy flow.",
      image: productImage,
    },
    {
      title: "Night Protection Pads",
      description:
        "Extended coverage and maximum absorption for worry-free nights. Stay comfortable and confident while you sleep.",
      image: productImage,
    },
    {
      title: "Active Lifestyle Pads",
      description:
        "Designed for movement with secure adhesive and flexible fit. Perfect for sports, exercise, and active days.",
      image: productImage,
    },
    {
      title: "Ultra-Thin Daily Pads",
      description:
        "Discreet protection for light flow days or as a panty liner. Thin, comfortable, and barely noticeable.",
      image: productImage,
    },
    {
      title: "Sensitive Skin Pads",
      description:
        "Hypoallergenic and dermatologically tested for sensitive skin. Gentle care without compromising on protection.",
      image: productImage,
    },
    {
      title: "Teen Starter Pack",
      description:
        "Specially designed for young women starting their journey. Includes educational materials and various pad sizes.",
      image: productImage,
    },
  ];

  const handleOrderClick = (productTitle: string) => {
    console.log(`Order clicked for: ${productTitle}`);
  };

  return (
    <div className="min-h-screen">
      <Navigation />

      <div className="pt-20">
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
                Our Products
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Quality sanitary products designed with care and made by empowered women. Every
                purchase supports our mission of female empowerment and community development.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product, index) => (
                <ProductCard
                  key={index}
                  image={product.image}
                  title={product.title}
                  description={product.description}
                  onOrderClick={() => handleOrderClick(product.title)}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-primary/5">
          <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
              Why Choose LSP Products?
            </h2>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div>
                <div className="text-4xl font-bold text-primary mb-2">100%</div>
                <p className="text-foreground/80">Quality Tested</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">90+</div>
                <p className="text-foreground/80">Women Employed</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">5000+</div>
                <p className="text-foreground/80">Products Daily</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
