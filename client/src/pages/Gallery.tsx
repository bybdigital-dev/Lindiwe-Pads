import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import GalleryGrid from "@/components/GalleryGrid";
import heroImage from "@assets/generated_images/Empowered_women_community_hero_225a418f.png";
import factoryImage from "@assets/generated_images/Women_manufacturing_facility_teamwork_5bbf98cb.png";
import villageImage from "@assets/generated_images/African_village_community_scene_85f7eb3f.png";
import townshipImage from "@assets/generated_images/South_African_township_community_9bff2675.png";
import cityImage from "@assets/generated_images/Modern_South_African_cityscape_ab37d3a9.png";
import productImage from "@assets/generated_images/Sanitary_pad_product_packaging_7ced385b.png";

export default function Gallery() {
  const images = [
    { src: heroImage, alt: "Community empowerment event" },
    { src: factoryImage, alt: "Our production team at work" },
    { src: villageImage, alt: "Village outreach program" },
    { src: townshipImage, alt: "Township community engagement" },
    { src: cityImage, alt: "Expanding to urban markets" },
    { src: productImage, alt: "Quality product showcase" },
    { src: heroImage, alt: "Women leadership training" },
    { src: factoryImage, alt: "Manufacturing excellence" },
    { src: villageImage, alt: "Rural community support" },
    { src: townshipImage, alt: "Local business development" },
    { src: cityImage, alt: "Growing our impact" },
    { src: productImage, alt: "Product innovation" },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      <div className="pt-20">
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
                Our Gallery
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Explore the faces and stories behind Lindiwe Sanitary Pads. From our production
                facilities to community outreach programs, see the impact we're making together.
              </p>
            </div>

            <GalleryGrid images={images} />
          </div>
        </section>

        <section className="py-16 md:py-24 bg-primary/5">
          <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
              Be Part of Our Story
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Every image represents a woman empowered, a community strengthened, and a step toward
              revolutionizing menstrual health in South Africa.
            </p>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
