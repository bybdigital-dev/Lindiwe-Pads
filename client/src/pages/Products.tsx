import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import med from "@assets/generated_images/med.png";
import maxithick from "@assets/generated_images/maxithick.png";
import reg from "@assets/generated_images/reg.png";
import maxithick2 from "@assets/generated_images/maxithick2.png";
import UTL from "@assets/generated_images/ultrathinlong.png";
import Long from "@assets/generated_images/long.png";

export default function Products() {
  const products = [
    {
      title: "Medium",
      description:
        "Perfect for everyday use, our Medium pads offer reliable absorbency and comfort for moderate flow. Designed to stay secure and discreet all day.",
      image: med,
    },
    {
      title: "Maxi Thick",
      description:
        "For heavy flow and overnight protection, Maxi Thick provides maximum absorbency without compromising comfort. Sleep worry-free with extended coverage.",
      image: maxithick,
    },
    {
      title: "Regular",
      description:
        "Light and flexible, our Regular pads are ideal for active days. Comfortable and secure, they move with you for uninterrupted confidence.",
      image: reg,
    },
    {
      title: "Maxi Thick",
      description:
        "Discreet and versatile, this Maxi Thick liner offers protection for light to moderate flow days. Perfect for additional security without bulk.",
      image: maxithick2,
    },
    {
      title: "Ultra Thin Long",
      description:
        "Hypoallergenic and dermatologically tested, Ultra Thin Long pads provide gentle care and full coverage for sensitive skin. Comfortable, lightweight, and reliable.",
      image: UTL,
    },
    {
      title: "Long",
      description:
        "Specially designed for young women starting their journey, Long pads offer extended coverage and comfort. Includes educational materials and various pad sizes.",
      image: Long,
    },
  ];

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
