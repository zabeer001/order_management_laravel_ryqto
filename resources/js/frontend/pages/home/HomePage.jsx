import React, { Suspense, lazy } from "react";
import { useQuery } from "@tanstack/react-query";
import { getPreviewTapeIdFromUrl } from "../../../shared/authRedirect";
import useAuth from "../../../shared/hooks/useAuth";
import HomePageFilters from "./_components/HomePageFilters";
import HomePageHeader from "./_components/HomePageHeader";
import useHomePageStore from "./_store/useHomePageStore";

const HomePageTable = lazy(() => import("./_components/HomePageTable/HomePageTable"));
const HomePageTapePreviewModal = lazy(() => import("./_components/HomePageTapePreviewModal/HomePageTapePreviewModal"));

function LowerFoldFallback() {
  return (
    <div className="mt-4 space-y-3">
      <div className="h-16 w-full animate-pulse rounded-2xl bg-base-200" />
      <div className="overflow-hidden rounded-2xl border border-base-300 bg-base-100">
        <div className="h-12 animate-pulse border-b border-base-300 bg-base-200" />
        <div className="space-y-2 p-3">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="h-11 animate-pulse rounded-xl bg-base-200" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function TapeDBDaisyLayout() {
  const { isCheckingAuth } = useAuth();
  const loadTapes = useHomePageStore((state) => state.loadTapes);
  const loadStats = useHomePageStore((state) => state.loadStats);
  const openTapePreview = useHomePageStore((state) => state.openTapePreview);
  const previewTapeId = getPreviewTapeIdFromUrl();

  useQuery({
    queryKey: ["home-tape-stats"],
    queryFn: loadStats,
    retry: false,
    refetchOnWindowFocus: false,
  });

  useQuery({
    queryKey: ["home-tapes"],
    queryFn: () => loadTapes(),
    enabled: !isCheckingAuth,
    retry: false,
    refetchOnWindowFocus: false,
  });

  useQuery({
    queryKey: ["home-preview-tape", previewTapeId],
    queryFn: () => openTapePreview(previewTapeId),
    enabled: Boolean(previewTapeId),
    retry: false,
    refetchOnWindowFocus: false,
  });

  return (
    <div className="min-h-screen">
      {/* Page */}
      <div className="w-full px-4 py-6">
        <HomePageHeader />
        <HomePageFilters />
        <Suspense fallback={<LowerFoldFallback />}>
          <HomePageTable />
          <HomePageTapePreviewModal />
        </Suspense>

        {/* Optional: bottom spacing */}
        <div className="h-8" />
      </div>
    </div>
  );
}
