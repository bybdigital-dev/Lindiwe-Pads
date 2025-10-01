import Hero from '../Hero';
import heroImage from '@assets/generated_images/Empowered_women_community_hero_225a418f.png';

export default function HeroExample() {
  return (
    <Hero
      imageSrc={heroImage}
      title="Taking Back the Menstrual Economy"
      subtitle="Revolutionising Sanitary Health Globally"
      primaryCTA={{ label: "Explore Our Products", href: "/products" }}
      secondaryCTA={{ label: "Become a Reseller", href: "/reseller" }}
    />
  );
}
