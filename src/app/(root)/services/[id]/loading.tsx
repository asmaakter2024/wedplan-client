import { Skeleton } from "@/components/ui/skeleton";

/**
 * Route-level loading state for /services/[id].
 *
 * Matches the real details layout (gallery left, info card right) so the
 * page does not jump when the service arrives.
 */
export default function ServiceDetailsLoading() {
  return (
    <section className="min-h-[70vh] bg-[#f7f5f2] py-10 md:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8" aria-busy="true" aria-live="polite">
        <span className="sr-only">Loading service details…</span>

        <Skeleton className="h-4 w-44" />

        <div className="mt-6 grid gap-8 lg:grid-cols-2">
          {/* Gallery */}
          <div>
            <Skeleton className="aspect-[3/2] w-full rounded-2xl" />
            <div className="mt-3 grid grid-cols-4 gap-3">
              {Array.from({ length: 4 }).map((_, index) => (
                <Skeleton key={index} className="aspect-[3/2] w-full rounded-lg" />
              ))}
            </div>
          </div>

          {/* Info + booking card */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <Skeleton className="h-6 w-36 rounded-full" />
            <Skeleton className="mt-4 h-9 w-4/5" />
            <Skeleton className="mt-3 h-4 w-40" />
            <Skeleton className="mt-5 h-4 w-full" />
            <Skeleton className="mt-2 h-4 w-full" />
            <Skeleton className="mt-2 h-4 w-2/3" />

            <div className="mt-5 flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50 p-4">
              <Skeleton className="size-11 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-44" />
              </div>
            </div>

            <Skeleton className="my-5 h-px w-full" />
            <Skeleton className="h-6 w-44" />

            <div className="mt-4 space-y-4">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-12 w-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
