import { channel } from '@entities/channel';

export function TopicMarquee() {
  const topics = [...channel.topics, ...channel.topics];

  return (
    <section className="marquee" aria-label="Featured topics">
      <div className="marquee-track">
        {topics.map((topic, index) => (
          <span key={`${topic}-${index}`}>{topic}</span>
        ))}
      </div>
    </section>
  );
}
