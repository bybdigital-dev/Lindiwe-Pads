import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import villageImage from "@assets/generated_images/African_village_community_scene_85f7eb3f.png";
import townshipImage from "@assets/generated_images/South_African_township_community_9bff2675.png";
import cityImage from "@assets/generated_images/Modern_South_African_cityscape_ab37d3a9.png";
import heroImage from "@assets/generated_images/Empowered_women_community_hero_225a418f.png";

export default function BrandStory() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <div className="pt-20">
        <div
          className="relative h-[40vh] md:h-[50vh] bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40"></div>
          <div className="relative h-full flex items-center justify-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white text-center px-4">
              Our Brand Story
            </h1>
          </div>
        </div>

        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-4xl mx-auto px-4 md:px-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
              From Village to Global Vision
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-12">
              The story of Lindiwe Sanitary Pads is a journey of transformation, resilience, and
              empowerment that spans from rural villages to modern cities.
            </p>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-card">
          <div className="max-w-6xl mx-auto px-4 md:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1">
                <h3 className="text-2xl md:text-3xl font-bold mb-4 text-primary">
                  The Village
                </h3>
                <p className="text-foreground/80 leading-relaxed mb-4">
                  Our story begins in the rural villages of South Africa, where countless young
                  girls miss school each month due to lack of access to sanitary products. We saw
                  mothers struggling to provide for their daughters, and communities facing a
                  challenge that held back an entire generation.
                </p>
                <p className="text-foreground/80 leading-relaxed">
                  This is where the seed of Lindiwe was planted – in the understanding that
                  menstrual health is not just a personal issue, but a community and economic one
                  that affects everyone.
                </p>
              </div>
              <div className="order-1 md:order-2">
                <img
                  src={villageImage}
                  alt="Village community"
                  className="rounded-2xl shadow-lg w-full"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-background">
          <div className="max-w-6xl mx-auto px-4 md:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <img
                  src={townshipImage}
                  alt="Township community"
                  className="rounded-2xl shadow-lg w-full"
                />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold mb-4 text-primary">
                  The Township
                </h3>
                <p className="text-foreground/80 leading-relaxed mb-4">
                  Moving into the townships, we discovered resilient women eager for opportunities
                  to support their families. These were women with skills, determination, and dreams
                  – they just needed a chance.
                </p>
                <p className="text-foreground/80 leading-relaxed">
                  We established our first production facility in a township, training and employing
                  local women. Each woman we hired became part of something bigger – a movement to
                  take back control of the menstrual economy and create lasting change in their
                  communities.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-card">
          <div className="max-w-6xl mx-auto px-4 md:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1">
                <h3 className="text-2xl md:text-3xl font-bold mb-4 text-primary">
                  The City
                </h3>
                <p className="text-foreground/80 leading-relaxed mb-4">
                  Today, Lindiwe Sanitary Pads has grown into a recognized brand reaching urban
                  centers across South Africa. But our success in the city hasn't made us forget our
                  roots – instead, it has amplified our mission.
                </p>
                <p className="text-foreground/80 leading-relaxed">
                  We now employ over 90 women, produce thousands of products daily, and serve
                  communities across 50+ locations. Yet our vision remains unchanged: to empower
                  women and revolutionize menstrual health for all.
                </p>
              </div>
              <div className="order-1 md:order-2">
                <img
                  src={cityImage}
                  alt="Modern cityscape"
                  className="rounded-2xl shadow-lg w-full"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">The Empowerment Journey</h2>
            <p className="text-lg md:text-xl mb-8 text-primary-foreground/90 leading-relaxed">
              Every product we make, every woman we employ, and every community we reach is part of
              our ongoing journey. From village dreams to township factories to city-wide impact –
              we're not just making sanitary pads, we're making history.
            </p>
            <p className="text-xl md:text-2xl font-semibold text-primary-foreground">
              Join us in taking back the menstrual economy.
            </p>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
