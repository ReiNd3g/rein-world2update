import { worlds } from '@/data/content';
import WorldSection from '../WorldSection';
import FashionRunway from './FashionRunway';

export default function WorldFashion() {
  return (
    <WorldSection world={worlds[2]} variant="fashion">
      <FashionRunway />
    </WorldSection>
  );
}
