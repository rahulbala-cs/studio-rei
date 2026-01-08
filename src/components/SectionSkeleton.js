export function SectionSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="max-w-6xl mx-auto px-8 py-16">
        {/* Header skeleton */}
        <div className="mb-12">
          <div className="h-12 bg-gray-200 rounded-lg w-3/4 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>

        {/* Content grid skeleton */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left column - text content */}
          <div className="space-y-6">
            <div className="h-8 bg-gray-200 rounded w-full"></div>
            <div className="h-6 bg-gray-200 rounded w-5/6"></div>
            <div className="h-6 bg-gray-200 rounded w-4/5"></div>
            <div className="h-6 bg-gray-200 rounded w-3/4"></div>
            <div className="h-6 bg-gray-200 rounded w-2/3"></div>

            {/* CTA button skeleton */}
            <div className="pt-4">
              <div className="h-12 bg-gray-200 rounded-lg w-40"></div>
            </div>
          </div>

          {/* Right column - image/content placeholder */}
          <div className="flex justify-center">
            <div className="h-80 w-full max-w-md bg-gray-200 rounded-lg"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Alternative compact version
export function CompactSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="max-w-4xl mx-auto px-8 py-12">
        <div className="text-center space-y-6">
          <div className="h-10 bg-gray-200 rounded-lg w-2/3 mx-auto"></div>
          <div className="h-5 bg-gray-200 rounded w-1/2 mx-auto"></div>
          <div className="h-5 bg-gray-200 rounded w-3/4 mx-auto"></div>
          <div className="pt-4">
            <div className="h-10 bg-gray-200 rounded-lg w-32 mx-auto"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Card grid skeleton
export function CardGridSkeleton({ count = 3 }) {
  return (
    <div className="animate-pulse">
      <div className="max-w-7xl mx-auto px-8 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          {Array.from({ length: count }).map((_, i) => (
            <div key={i} className="bg-white rounded-lg p-6 shadow-sm border">
              <div className="h-48 bg-gray-200 rounded-lg mb-4"></div>
              <div className="h-6 bg-gray-200 rounded w-3/4 mb-3"></div>
              <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
