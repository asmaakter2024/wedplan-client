import { Skeleton } from "@/components/ui/skeleton";

/**
 * Route-level loading state for /services.
 *
 * Shown by the framework during client-side navigation to the Browse page,
 * so the visitor sees the filter bar and card skeletons immediately instead
 * of a blank frame while the RSC payload arrives.
 */
export default function BrowseServicesLoading() {
  return (
    <section className="min-h-[70vh] bg-[#f7f5f2] py-14 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-busy="true" aria-live="polite">
        <span className="sr-only">Loading wedding services…</span>

        <Skeleton className="h-6 w-56 rounded-full" />
        <Skeleton className="mt-5 h-10 w-80" />
        <Skeleton className="mt-4 h-5 w-full max-w-xl" />

        {/* Filter bar */}
        <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm md:p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <Skeleton className="h-11 flex-1" />
            <Skeleton className="h-11 lg:w-56" />
            <Skeleton className="h-11 flex-1" />
            <Skeleton className="h-11 lg:w-56" />
            <Skeleton className="h-11 lg:w-56" />
            <Skeleton className="h-11 w-28" />
          </div>
        </div>

        <Skeleton className="mt-6 h-5 w-72" />

        {/* Card grid */}
        <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white"
            >
              <Skeleton className="aspect-[3/2] w-full rounded-none" />
              <div className="space-y-3 p-5">
                <Skeleton className="h-5 w-4/5" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-9 w-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
