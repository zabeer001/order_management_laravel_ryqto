import React from "react";
import useHomePageStore from "../_store/useHomePageStore";

export default function HomePageHeader() {
  const loading = useHomePageStore((state) => state.loading);
  const totalCount = useHomePageStore((state) => state.totalCount);
  const screenerTotalCount = useHomePageStore((state) => state.screenerTotalCount);
  const firstPrintTotalCount = useHomePageStore((state) => state.firstPrintTotalCount);

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">Your VHS catalog and collection tool</h1>
        <p className="text-sm text-base-content/70">
          Register to log your collection and to help contribute missing tapes
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
        <div className="stats shadow bg-base-100">
          <div className="stat py-3">
            <div className="stat-title text-xs">Total</div>
            <div className="stat-value text-xl">{loading ? "..." : totalCount}</div>
          </div>
          <div className="stat py-3">
            <div className="stat-title text-xs">Screener</div>
            <div className="stat-value text-xl">{loading ? "..." : screenerTotalCount}</div>
          </div>
          <div className="stat py-3">
            <div className="stat-title text-xs">First Print</div>
            <div className="stat-value text-xl">{loading ? "..." : firstPrintTotalCount}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
