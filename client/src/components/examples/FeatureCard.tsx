import FeatureCard from '../FeatureCard';
import { Heart } from 'lucide-react';

export default function FeatureCardExample() {
  return (
    <div className="p-8 bg-background">
      <FeatureCard
        icon={Heart}
        title="Empowering Women"
        description="We employ 90+ women, providing financial independence and supporting their families through meaningful work."
      />
    </div>
  );
}
