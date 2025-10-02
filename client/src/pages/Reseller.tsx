import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ResellerForm from "@/components/ResellerForm";
import { Check } from "lucide-react";
import { Card } from "@/components/ui/card";

// ✅ Import images for the new sections
import placeOrderImg from "@assets/generated_images/resellerorder.png";
import collectionImg from "@assets/generated_images/resellercollection.png";
import exclusiveImg from "@assets/generated_images/resellerexclusivebenefit.png";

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
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-primary/5">
          <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Become a Reseller
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Join the Lindiwe Sanitary Pads reseller program and start your journey towards entrepreneurship today!
            </p>
          </div>
        </section>

        {/* New Section: How to Become a Reseller */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-6xl mx-auto px-4 md:px-8 space-y-12">

            {/* Here’s how you can become a reseller: */}
            <div className="text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
                Here’s how you can become a reseller:
              </h2>
               </div>

            {/* Place Your Order */}
            <div className="text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
                Place Your Order
              </h2>
              <img
                src={placeOrderImg}
                alt="Place Your Order"
                className="w-full max-w-2xl mx-auto rounded-xl mb-4 object-cover"
              />
              <p className="text-muted-foreground leading-relaxed">
                All resellers must place their orders and make payment via EFT transfer before collection.
              </p>
            </div>

            {/* Collection */}
            <div className="text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
                Collection
              </h2>
              <img
                src={collectionImg}
                alt="Collection"
                className="w-full max-w-2xl mx-auto rounded-xl mb-4 object-cover"
              />
              <p className="text-muted-foreground leading-relaxed">
                Products can be collected directly from our factory for added convenience.
              </p>
            </div>

            {/* Exclusive Benefits */}
            <div className="text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
                Exclusive Benefits
              </h2>
              <img
                src={exclusiveImg}
                alt="Exclusive Benefits"
                className="w-full max-w-2xl mx-auto rounded-xl mb-4 object-cover"
              />
            <p className="text-muted-foreground leading-relaxed mb-5">
                Resellers who purchase over R1,000,000 worth of products annually may qualify for the opportunity to have their own branded line.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-5">
                Terms & Conditions apply.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Join our reseller program today and embark on a rewarding journey with Lindiwe Sanitary Pads!
              </p>
            </div>
          </div>
        </section>

        {/* Application Form Section */}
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

        {/* Network Section */}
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
