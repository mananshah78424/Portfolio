import { photos } from '@/data/photos';
import PhotoGallery from './PhotoGallery';
import { Section } from './ui';

export default function Lens() {
  return (
    <Section title="lens" accent="text-accent-yellow">
      <PhotoGallery photos={photos} />
    </Section>
  );
}
