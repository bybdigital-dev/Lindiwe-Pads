import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import FeatureCard from "@/components/FeatureCard";
import StatsSection from "@/components/StatsSection";
import Footer from "@/components/Footer";
import { Heart, Package, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import heroImage from "@assets/generated_images/Empowered_women_community_hero_225a418f.png";

export default function Home() {
  const features = [
    {
      icon: Heart,
      title: "Empowering Women",
      description:
        "We employ 90+ women, providing financial independence and supporting their families through meaningful work.",
    },
    {
      icon: Package,
      title: "Quality Products",
      description:
        "Premium sanitary products designed for comfort, protection, and confidence during every stage of your cycle.",
    },
    {
      icon: Users,
      title: "Community Impact",
      description:
        "Every purchase supports our mission to revolutionize menstrual health and empower women across communities.",
    },
  ];

  const stats = [
    { number: "90+", label: "Women Employed" },
    { number: "5000+", label: "Products Daily" },
    { number: "50+", label: "Communities Served" },
    { number: "100%", label: "Female-Led" },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero
        imageSrc={heroImage}
        title="Taking Back the Menstrual Economy"
        subtitle="Revolutionising Sanitary Health Globally"
        primaryCTA={{ label: "Explore Our Products", href: "/products" }}
        secondaryCTA={{ label: "Become a Reseller", href: "/reseller" }}
      />

      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Our Mission
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Lindiwe Sanitary Pads is committed to empowering women through quality menstrual health
            products and economic opportunities. We're not just selling pads – we're changing lives
            and building communities.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-foreground">
            Why Choose LSP
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </div>
      </section>

      <StatsSection stats={stats} />

      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Join Our Movement</h2>
          <p className="text-lg md:text-xl mb-8 text-primary-foreground/90 leading-relaxed">
            Become a reseller and help us empower women in your community while building your own
            business.
          </p>
          <Link href="/reseller">
            <Button
              size="lg"
              variant="outline"
              className="rounded-full px-8 backdrop-blur-sm bg-primary-foreground/90 border-primary-foreground hover:bg-primary-foreground text-primary"
              data-testid="button-join-movement"
            >
              Learn More
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
