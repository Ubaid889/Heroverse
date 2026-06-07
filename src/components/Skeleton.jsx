import React from 'react';

export const ProductSkeleton = ({ count = 4 }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="bg-dark-800 rounded-xl overflow-hidden border border-dark-600">
          <div className="aspect-square skeleton" />
          <div className="p-4 space-y-3">
            <div className="h-3 w-16 skeleton rounded" />
            <div className="h-5 w-3/4 skeleton rounded" />
            <div className="h-4 w-full skeleton rounded" />
            <div className="h-4 w-2/3 skeleton rounded" />
            <div className="flex justify-between items-center">
              <div className="h-6 w-24 skeleton rounded" />
              <div className="h-4 w-16 skeleton rounded" />
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export const HeroSkeleton = ({ count = 4 }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="rounded-2xl overflow-hidden glass-strong">
          <div className="aspect-[3/4] skeleton" />
          <div className="absolute bottom-0 left-0 right-0 p-6 space-y-3">
            <div className="h-3 w-12 skeleton rounded" />
            <div className="h-7 w-32 skeleton rounded" />
            <div className="h-4 w-24 skeleton rounded" />
            <div className="flex gap-2">
              <div className="h-6 w-20 skeleton rounded-full" />
              <div className="h-6 w-16 skeleton rounded-full" />
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export const TextSkeleton = ({ lines = 3 }) => {
  return (
    <>
      {Array.from({ length: lines }).map((_, index) => (
        <div
          key={index}
          className={`skeleton rounded ${
            index === lines - 1 ? 'w-3/4' : 'w-full'
          } h-4`}
        />
      ))}
    </>
  );
};

export const DashboardSkeleton = () => {
  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="bg-dark-800 rounded-xl p-6 border border-dark-600">
            <div className="h-4 w-20 skeleton rounded mb-2" />
            <div className="h-8 w-32 skeleton rounded" />
          </div>
        ))}
      </div>
      
      {/* Recent Activity */}
      <div className="bg-dark-800 rounded-xl p-6 border border-dark-600">
        <div className="h-6 w-40 skeleton rounded mb-6" />
        <div className="space-y-4">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="flex items-center space-x-4">
              <div className="w-10 h-10 rounded-full skeleton" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-3/4 skeleton rounded" />
                <div className="h-3 w-1/2 skeleton rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};