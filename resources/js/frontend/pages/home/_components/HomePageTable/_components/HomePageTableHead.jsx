import React from "react";

export default function HomePageTableHead({ isAuthenticated }) {
  return (
    <thead className="bg-base-100">
      <tr className="text-xs">
        <th className="w-14 sm:w-20">#</th>
        <th className="min-w-[180px] pr-2 sm:min-w-[240px] lg:pr-0">Title</th>
        <th className="hidden w-15 max-w-15 pl-1 pr-4 text-left sm:table-cell lg:w-20 lg:max-w-20 lg:pr-12">Year</th>
        <th className="hidden w-[11rem] max-w-[11rem] pl-2 md:table-cell">Distributor</th>
        <th className="hidden w-[11rem] max-w-[11rem] lg:table-cell">Seal</th>
        <th className="hidden w-[11rem] max-w-[11rem] xl:table-cell">Sticker</th>
        <th className="hidden w-[11rem] max-w-[11rem] xl:table-cell">Watermarks</th>
        <th className="hidden w-[11rem] max-w-[11rem] xl:table-cell">Guard</th>
        <th className="hidden w-[11rem] max-w-[11rem] 2xl:table-cell">UPC</th>
        <th className="hidden w-[11rem] max-w-[11rem] 2xl:table-cell">Etching</th>
        <th className="hidden sm:table-cell">QA</th>
        {isAuthenticated ? <th className="hidden lg:table-cell text-center">Collection</th> : null}
        <th className="text-right">View</th>
      </tr>
    </thead>
  );
}
