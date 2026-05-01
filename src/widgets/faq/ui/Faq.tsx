import { channel } from '@entities/channel';
import { SectionHeading } from '@shared/ui/SectionHeading';

export default function Faq() {
  return (
    <section className="section-pad faq-section optimized-section">
      <SectionHeading centered eyebrow="FAQ" title="Everything new viewers need to know." />

      <div className="faq-list reveal delay-1">
        {channel.faqs.map((item, index) => (
          <details key={item.question} open={index === 0}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
