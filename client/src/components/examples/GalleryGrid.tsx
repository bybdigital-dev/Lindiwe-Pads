import GalleryGrid from '../GalleryGrid';
import heroImage from '@assets/generated_images/Empowered_women_community_hero_225a418f.png';
import factoryImage from '@assets/generated_images/Women_manufacturing_facility_teamwork_5bbf98cb.png';
import villageImage from '@assets/generated_images/African_village_community_scene_85f7eb3f.png';
import townshipImage from '@assets/generated_images/South_African_township_community_9bff2675.png';

export default function GalleryGridExample() {
  const images = [
    { src: heroImage, alt: "Community empowerment" },
    { src: factoryImage, alt: "Production team" },
    { src: villageImage, alt: "Village outreach" },
    { src: townshipImage, alt: "Township community" },
  ];

  return (
    <div className="p-8 bg-background">
      <GalleryGrid images={images} />
    </div>
  );
}
