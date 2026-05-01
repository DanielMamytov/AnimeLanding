import { channel } from '@entities/channel';
import { SectionHeading } from '@shared/ui/SectionHeading';

export default function FeaturedVideo() {
  return (
    <section className="section-pad split optimized-section" id="videos">
      <SectionHeading
        eyebrow="Featured video"
        title="Make your newest upload impossible to miss."
        description="Swap the placeholder iframe with your latest YouTube video URL and the landing page is ready for launch."
      />

      <div className="video-frame reveal delay-1">
        <iframe
          src={channel.featuredVideoUrl}
          title={`${channel.name} featured YouTube video`}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    </section>
  );
}
