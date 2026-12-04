import { useState, type ImgHTMLAttributes } from 'react';

interface ImageWithSkeletonProps extends ImgHTMLAttributes<HTMLImageElement> {
  wrapperClassName?: string;
  skeletonTone?: 'light' | 'dark';
}

export function ImageWithSkeleton({
  wrapperClassName = 'h-full w-full',
  skeletonTone = 'dark',
  className = '',
  onLoad,
  ...imgProps
}: ImageWithSkeletonProps) {
  const [loaded, setLoaded] = useState(false);

  const shimmerBg =
    skeletonTone === 'dark'
      ? 'bg-gradient-to-r from-[#1E2024] via-[#2A2D33] to-[#1E2024]'
      : 'bg-gradient-to-r from-[#E5E7EB] via-[#F3F4F6] to-[#E5E7EB]';

  return (
    <div className={`relative overflow-hidden ${wrapperClassName}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 animate-pulse ${shimmerBg}`}
        />
      )}
      <img
        {...imgProps}
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        className={`${className} transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-[22px] bg-white p-2.5 shadow-[0_4px_16px_rgba(17,19,21,0.05)]">
      <div className="aspect-[4/3] w-full animate-pulse rounded-2xl bg-[#E5E7EB]" />
      <div className="mt-2.5 space-y-2 px-0.5">
        <div className="h-3.5 w-3/4 animate-pulse rounded-full bg-[#E5E7EB]" />
        <div className="h-3 w-1/2 animate-pulse rounded-full bg-[#F1F3F5]" />
      </div>
      <div className="mt-3 flex items-center justify-between px-0.5">
        <div className="h-4 w-14 animate-pulse rounded-full bg-[#E5E7EB]" />
        <div className="h-8 w-8 animate-pulse rounded-full bg-[#E5E7EB]" />
      </div>
    </div>
  );
}
