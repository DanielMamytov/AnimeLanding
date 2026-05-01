import { channel } from '@entities/channel';
import { Button } from '@shared/ui/Button';

export default function CtaBanner() {
  return (
    <section className="cta-banner reveal optimized-section" aria-labelledby="cta-title">
      <div>
        <p className="eyebrow">Ready for the next episode?</p>
        <h2 id="cta-title">Subscribe for anime takes with style.</h2>
      </div>
      <Button href={channel.youtubeSubscribeUrl} target="_blank" rel="noopener noreferrer">
        Subscribe now
      </Button>
    </section>
  );
}
