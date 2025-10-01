import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import StatsSection from "@/components/StatsSection";
import factoryImage from "@assets/generated_images/Women_manufacturing_facility_teamwork_5bbf98cb.png";

export default function About() {
  const stats = [
    { number: "90+", label: "Women Employed" },
    { number: "2020", label: "Year Founded" },
    { number: "50+", label: "Communities Reached" },
    { number: "100%", label: "Women-Owned" },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      <div className="pt-20">
        <div
          className="relative h-[40vh] md:h-[50vh] bg-cover bg-center"
          style={{ backgroundImage: `url(${factoryImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40"></div>
          <div className="relative h-full flex items-center justify-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white text-center px-4">
              About Us
            </h1>
          </div>
        </div>

        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-4xl mx-auto px-4 md:px-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-foreground">
              Empowering Women, Transforming Lives
            </h2>
            <div className="space-y-6 text-lg text-foreground/80 leading-relaxed">
              <p>
                Lindiwe Sanitary Pads (LSP) is more than a business – it's a movement. We are a
                100% female-owned and operated company dedicated to revolutionizing menstrual
                health while creating economic opportunities for women across South Africa.
              </p>
              <p>
                Our journey began with a simple but powerful vision: to ensure that every woman has
                access to quality, affordable sanitary products while empowering other women through
                meaningful employment and entrepreneurship opportunities.
              </p>
              <p>
                Today, we proudly employ over 90 women in our production facilities, providing them
                with stable income, skills development, and the opportunity to support their
                families. Each product we create represents not just quality and care, but also the
                hope and dignity of the women who make them.
              </p>
            </div>
          </div>
        </section>

        <StatsSection stats={stats} />

        <section className="py-16 md:py-24 bg-card">
          <div className="max-w-4xl mx-auto px-4 md:px-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-foreground">
              Our Core Values
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-2 text-primary">
                  Female Empowerment
                </h3>
                <p className="text-foreground/80 leading-relaxed">
                  We believe in creating opportunities for women to achieve financial independence
                  and become leaders in their communities.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-primary">
                  Quality & Dignity
                </h3>
                <p className="text-foreground/80 leading-relaxed">
                  Every woman deserves access to high-quality menstrual products that allow her to
                  maintain her dignity and participate fully in life.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-primary">
                  Community Impact
                </h3>
                <p className="text-foreground/80 leading-relaxed">
                  We're committed to building stronger communities by supporting local employment
                  and reinvesting in women's development programs.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-primary">
                  Sustainability
                </h3>
                <p className="text-foreground/80 leading-relaxed">
                  Our business model is built on sustainable practices that benefit both people and
                  the planet for generations to come.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
