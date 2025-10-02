import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import GalleryGrid from "@/components/GalleryGrid";
import image1 from "@assets/generated_images/image1.jpg";
import image2 from "@assets/generated_images/image2.jpg";
import image3 from "@assets/generated_images/image3.jpeg";
import image4 from "@assets/generated_images/image4.png";
import image5 from "@assets/generated_images/image5.png";
import image7 from "@assets/generated_images/image7.png";
import image8 from "@assets/generated_images/image8.png";
import image9 from "@assets/generated_images/Image9.png";
import image10 from "@assets/generated_images/Empowered_women_community_hero_225a418f.png";

export default function Gallery() {
  const images = [
    { src: image1, alt: "Community empowerment event" },
    { src: image2, alt: "Our production team at work" },
    { src: image3, alt: "Village outreach program" },
    { src: image4, alt: "Township community engagement" },
    { src: image5, alt: "Expanding to urban markets" },
    { src: image7, alt: "Quality product showcase" },
    { src: image8, alt: "Women leadership training" },
    { src: image9, alt: "Manufacturing excellence" },
    { src: image10, alt: "Rural community support" },
    { src: image1, alt: "Local business development" },
    { src: image1, alt: "Growing our impact" },
    { src: image1, alt: "Product innovation" },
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
