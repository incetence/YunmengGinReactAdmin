interface SkeletonProps {
  className?: string;
  circle?: boolean;
}

export function Skeleton({ className = '', circle = false }: SkeletonProps) {
  return (
    <div
      className={`shimmer-bg ${circle ? 'rounded-full' : 'rounded-md'} ${className}`}
    />
  );
}
