type SectionSkeletonProps = {
  label?: string;
};

export function SectionSkeleton({ label = 'Loading section' }: SectionSkeletonProps) {
  return (
    <div className="skeleton-wrap" role="status" aria-label={label}>
      <div className="skeleton-card" />
      <span className="sr-only">{label}</span>
    </div>
  );
}
