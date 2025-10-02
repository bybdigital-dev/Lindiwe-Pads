import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { Building2, Heart, Users } from "lucide-react";
import heroImage from "@assets/generated_images/Empowered_women_community_hero_225a418f.png";

export default function BuyToDonate() {
  const involvementOptions = [
    {
      icon: Building2,
      title: "Purchase in Bulk & Donate",
      description:
        "Donate pads to schools, shelters, and community centres, making a tangible impact on the lives of those in need.",
    },
    {
      icon: Heart,
      title: "Support CSI Programs",
      description:
        "Integrate sanitary pads into your company's Corporate Social Investment initiatives and fulfill your CSI commitments.",
    },
    {
      icon: Users,
      title: "Organise Pad Runs",
      description:
        "Purchase pads and allow us to supply your pad runs, supporting community events that promote menstrual health awareness.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero
        imageSrc={heroImage}
        title="Partner with Lindiwe Sanitary Pads: Make a Difference Today!"
        subtitle="Empower communities while supporting your Corporate Social Investment goals."
        primaryCTA={{ label: "Contact Us to Get Started", href: "/contact" }}
      />

      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center text-foreground">
            About the Program
          </h2>
          <div className="space-y-6 text-lg text-foreground/80 leading-relaxed">
            <p>
              We invite big corporations to partner with us through our unique{" "}
              <span className="font-semibold text-primary">"Buy to Donate"</span> program. Your
              company can contribute to CSI initiatives, support charities, and participate in pad
              runs to provide essential sanitary products to those in need.
            </p>
            <p>
              Through this partnership, you're not just fulfilling corporate social responsibility
              – you're making a real difference in the lives of women and girls across South
              Africa, ensuring they have access to essential menstrual health products.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-foreground">
            How You Can Get Involved
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {involvementOptions.map((option, index) => (
              <Card
                key={index}
                className="p-8 rounded-2xl hover-elevate transition-all"
                data-testid={`card-involvement-${index}`}
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                    <option.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{option.title}</h3>
                  <p className="text-foreground/80 leading-relaxed">{option.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center text-foreground">
            Why Partner with LSP?
          </h2>
          <div className="space-y-6">
            <Card className="p-6 rounded-xl">
              <h3 className="text-xl font-semibold mb-3 text-primary">
                Direct Community Impact
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                Your contribution directly supports women and girls in underserved communities,
                helping them maintain dignity and continue their education and work without
                interruption.
              </p>
            </Card>
            <Card className="p-6 rounded-xl">
              <h3 className="text-xl font-semibold mb-3 text-primary">
                Support Women Empowerment
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                Every purchase supports our 90+ female employees and contributes to a sustainable
                business model that empowers women economically.
              </p>
            </Card>
            <Card className="p-6 rounded-xl">
              <h3 className="text-xl font-semibold mb-3 text-primary">
                Fulfill CSI Commitments
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                Partner with a 100% female-owned, BBBEE-compliant company that aligns with your
                corporate social investment goals and values.
              </p>
            </Card>
            <Card className="p-6 rounded-xl">
              <h3 className="text-xl font-semibold mb-3 text-primary">Quality Assurance</h3>
              <p className="text-foreground/80 leading-relaxed">
                Provide high-quality, locally manufactured sanitary products that meet stringent
                health and safety standards.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-lg md:text-xl mb-8 text-primary-foreground/90 leading-relaxed">
            Partner with Lindiwe Sanitary Pads today and become a champion for change in your
            community. Together, we can ensure every woman has access to essential menstrual health
            products.
          </p>
          <Link href="/contact">
            <Button
              size="lg"
              variant="outline"
              className="rounded-full px-8 backdrop-blur-sm bg-primary-foreground/90 border-primary-foreground hover:bg-primary-foreground text-primary"
              data-testid="button-contact-cta"
            >
              Get in Touch
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
