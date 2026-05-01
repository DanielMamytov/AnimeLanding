import { channel } from '@entities/channel';
import { SectionHeading } from '@shared/ui/SectionHeading';

export default function Schedule() {
  return (
    <section className="section-pad schedule-panel optimized-section" id="schedule">
      <SectionHeading
        eyebrow="Upload schedule"
        title="Give viewers a reason to come back."
        description="A simple release calendar makes your channel feel active, consistent, and professional."
      />

      <div className="timeline reveal delay-1">
        {channel.schedule.map((item) => (
          <div className="timeline-item" key={item.day}>
            <span>{item.day}</span>
            <strong>{item.title}</strong>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
