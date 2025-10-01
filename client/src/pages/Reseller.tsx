import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ResellerForm from "@/components/ResellerForm";
import { Check } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function Reseller() {
  const benefits = [
    "Competitive wholesale pricing",
    "Flexible payment terms",
    "Marketing support and materials",
    "Product training and education",
    "Ongoing business development support",
    "Join a network of empowered resellers",
    "Make a difference in your community",
    "Build a sustainable income stream",
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      <div className="pt-20">
        <section className="py-16 md:py-24 bg-primary/5">
          <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Become a Reseller
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Join our movement. Empower women in your community while building your own successful
              business.
            </p>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-6xl mx-auto px-4 md:px-8">
            <div className="grid md:grid-cols-5 gap-12">
              <div className="md:col-span-3">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 text-foreground">
                  Application Form
                </h2>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  Fill out the form below and we'll get in touch with you within 48 hours to
                  discuss the next steps in your reseller journey.
                </p>
                <Card className="p-6 md:p-8 rounded-2xl">
                  <ResellerForm />
                </Card>
              </div>

              <div className="md:col-span-2">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 text-foreground">
                  Reseller Benefits
                </h2>
                <div className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-0.5">
                        <Check className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-foreground/80 leading-relaxed">{benefit}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 p-6 bg-primary/5 rounded-xl">
                  <h3 className="font-semibold text-foreground mb-2">Questions?</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Contact our reseller support team for more information about the program.
                  </p>
                  <a
                    href="mailto:resellers@lindiwepads.co.za"
                    className="text-primary font-medium hover:underline"
                    data-testid="link-reseller-email"
                  >
                    resellers@lindiwepads.co.za
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-card">
          <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
              Join 100+ Resellers Nationwide
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our reseller network is growing across South Africa, bringing quality products and
              economic opportunities to communities everywhere.
            </p>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
