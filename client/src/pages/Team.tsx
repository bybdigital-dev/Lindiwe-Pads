import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Award, Lightbulb, Heart, Trophy } from "lucide-react";

export default function Team() {
  const achievements = [
    {
      icon: Award,
      title: "2022 BIS Conference Award",
      description: "Inaugural Recognition",
    },
    {
      icon: Trophy,
      title: "Entrepreneur of the Year",
      description: "Business Partners 2023",
    },
    {
      icon: Lightbulb,
      title: "Industry Pioneer",
      description: "Africa's First Female-Led Plant",
    },
    {
      icon: Heart,
      title: "Empowerment Leader",
      description: "90+ Women Employed",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      <div className="pt-20">
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Meet the Team
            </h1>
            <p className="text-2xl md:text-3xl text-primary font-semibold">
              Vukulu Byo Ndzi Be!
            </p>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-card">
          <div className="max-w-6xl mx-auto px-4 md:px-8">
            <div className="grid md:grid-cols-5 gap-12 items-start">
              <div className="md:col-span-2">
                <div className="sticky top-24">
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-primary/10 mb-6">
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-32 h-32 rounded-full bg-primary/20 mx-auto mb-4 flex items-center justify-center">
                          <span className="text-5xl font-bold text-primary">LN</span>
                        </div>
                        <p className="text-sm text-muted-foreground px-4">
                          Profile photo coming soon
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="text-center md:text-left">
                    <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                      Lindiwe Nkuna Kgopa
                    </h2>
                    <p className="text-lg text-primary font-semibold mb-6">
                      Pioneering Industrialist and Catalyst for Change
                    </p>
                  </div>
                </div>
              </div>

              <div className="md:col-span-3">
                <div className="space-y-6 text-foreground/80 leading-relaxed">
                  <p>
                    Lindiwe Nkuna Kgopa is South Africa's trailblazing industrialist, renowned for
                    her unparalleled contributions to the manufacturing sector and her relentless
                    drive for social change. As the founder and visionary behind Lindiwe Pads,
                    Lindiwe has shattered glass ceilings by establishing Africa's first large-scale
                    sanitary pad manufacturing plant, a ground-breaking facility run entirely by
                    women. This state-of-the-art plant, capable of producing 800 pads per minute
                    across various specifications, stands as a testament to her innovative spirit and
                    unwavering commitment to excellence.
                  </p>
                  <p>
                    In recognition of her extraordinary achievements, Lindiwe has garnered
                    prestigious accolades, including the 2022 Inaugural BIS Conference Award and the
                    coveted Entrepreneur of the Year award in the Business Partners Emerging Category
                    (2023). Her remarkable success has cemented her status as a beacon of inspiration
                    for aspiring entrepreneurs.
                  </p>
                  <p>
                    Lindiwe Pads is not just a brand; it is a movement redefining the menstrual
                    economy. As the only black female entrepreneur at the forefront of this vital
                    industry, Lindiwe stands as a powerful symbol of empowerment. Her unwavering
                    dedication to producing SABS-compliant, proudly South African sanitary pads has
                    positioned Lindiwe Pads as a formidable force in a sector historically dominated
                    by men.
                  </p>
                  <p>
                    Lindiwe Nkuna Kgopa's journey is a testament to the transformative power of
                    vision, resilience, and leadership. Through her work, she is driving profound
                    change, making an indelible impact on the lives of women across the continent,
                    and championing a new era of female-led industrial innovation.
                  </p>
                </div>

                <div className="mt-12">
                  <h3 className="text-2xl font-bold text-foreground mb-6">
                    Key Achievements
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-6">
                    {achievements.map((achievement, index) => (
                      <div
                        key={index}
                        className="flex items-start space-x-4 p-4 rounded-xl bg-background hover-elevate transition-all"
                        data-testid={`achievement-${index}`}
                      >
                        <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center"
                          style={{
                            background: index === 0 || index === 1
                              ? "linear-gradient(135deg, hsl(43, 48%, 58%) 0%, hsl(43, 48%, 48%) 100%)"
                              : "hsl(var(--primary) / 0.1)"
                          }}
                        >
                          <achievement.icon 
                            className="w-6 h-6"
                            style={{
                              color: index === 0 || index === 1 ? "#ffffff" : "hsl(var(--primary))"
                            }}
                          />
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground mb-1">
                            {achievement.title}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {achievement.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Leading a Movement
            </h2>
            <p className="text-lg md:text-xl text-primary-foreground/90 leading-relaxed">
              Under Lindiwe's visionary leadership, Lindiwe Pads continues to break barriers,
              empower women, and revolutionize the menstrual health industry across Africa.
            </p>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
