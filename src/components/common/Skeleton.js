import React from 'react';

const shimmerClass = 'bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer';
const shimmerStyle = { backgroundSize: '200% 100%' };

export const SkeletonBlock = ({ className = '' }) => (
  <div className={`rounded-lg ${shimmerClass} ${className}`} style={shimmerStyle} />
);

export const SkeletonCard = ({ width = '320px' }) => (
  <div className="bg-white rounded-2xl overflow-hidden shadow-card flex-shrink-0" style={{ width }}>
    <SkeletonBlock className="h-36 !rounded-none" />
    <div className="p-4 space-y-3">
      <SkeletonBlock className="h-5 w-3/4" />
      <SkeletonBlock className="h-4 w-1/2" />
      <div className="flex justify-between">
        <SkeletonBlock className="h-4 w-20" />
        <SkeletonBlock className="h-4 w-16" />
      </div>
    </div>
  </div>
);

export const SkeletonCuisineChip = () => (
  <SkeletonBlock className="h-10 w-28 !rounded-full flex-shrink-0" />
);

export const SkeletonCuisineCard = () => (
  <div className="flex flex-col items-center flex-shrink-0">
    <SkeletonBlock className="w-32 h-28 !rounded-2xl mb-2" />
    <SkeletonBlock className="h-4 w-20" />
  </div>
);

export const SkeletonDetailPage = () => (
  <div className="min-h-screen bg-white">
    <SkeletonBlock className="h-56 w-full !rounded-none" />
    <div className="p-4 space-y-4">
      <SkeletonBlock className="h-7 w-2/3" />
      <SkeletonBlock className="h-4 w-1/2" />
      <div className="flex gap-4 mt-4">
        <SkeletonBlock className="h-10 w-24 !rounded-full" />
        <SkeletonBlock className="h-10 w-24 !rounded-full" />
        <SkeletonBlock className="h-10 w-24 !rounded-full" />
      </div>
      <div className="space-y-3 mt-6">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="flex gap-4 items-center">
            <SkeletonBlock className="w-20 h-20 !rounded-xl flex-shrink-0" />
            <div className="flex-1 space-y-2">
              <SkeletonBlock className="h-5 w-3/4" />
              <SkeletonBlock className="h-4 w-1/2" />
              <SkeletonBlock className="h-4 w-20" />
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export const SkeletonGrid = ({ count = 4, width = '300px' }) => (
  <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonCard key={i} width={width} />
    ))}
  </div>
);

export const SkeletonListPage = ({ count = 6 }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonCard key={i} width="100%" />
    ))}
  </div>
);
