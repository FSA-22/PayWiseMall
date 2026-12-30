import { AboutBrands } from './AboutBrands';
import { AboutContact } from './AboutContact';
import { AboutHero } from './AboutHero';
import { AboutHighlights } from './AboutHighlights';
import { AboutNewsletter } from './AboutNewsletter';
import { AboutServices } from './AboutServices';
import { AboutStory } from './AboutStory';
import { AboutVendorStory } from './AboutVendorStory';

export function AboutPage() {
  return (
    <main className="w-full pt-20">
      <AboutHero />
      <AboutStory />
      <AboutServices />
      <AboutBrands />
      <AboutVendorStory />
      <AboutHighlights />
      <AboutContact />
      <AboutNewsletter />
    </main>
  );
}
