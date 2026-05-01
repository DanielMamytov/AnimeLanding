import { lazy, Suspense } from 'react';

import { Footer } from '@widgets/footer';
import { Header } from '@widgets/header';
import { Hero } from '@widgets/hero';
import { TopicMarquee } from '@widgets/topic-marquee';
import { SectionSkeleton } from '@shared/ui/SectionSkeleton';

const FeaturedVideo = lazy(() => import('@widgets/featured-video'));
const Playlists = lazy(() => import('@widgets/playlists'));
const Schedule = lazy(() => import('@widgets/schedule'));
const CreatorCard = lazy(() => import('@widgets/creator-card'));
const Community = lazy(() => import('@widgets/community'));
const Faq = lazy(() => import('@widgets/faq'));
const CtaBanner = lazy(() => import('@widgets/cta-banner'));

export function HomePage() {
  return (
    <div className="site-shell">
      <Header />

      <main id="top">
        <Hero />
        <TopicMarquee />

        <Suspense fallback={<SectionSkeleton label="Loading featured anime channel sections" />}>
          <FeaturedVideo />
          <Playlists />
          <Schedule />
          <CreatorCard />
          <Community />
          <Faq />
          <CtaBanner />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
