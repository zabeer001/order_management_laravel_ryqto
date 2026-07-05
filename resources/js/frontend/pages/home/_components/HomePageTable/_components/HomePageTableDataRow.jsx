import React from "react";
import PosterCell from "../../cells/PosterCell";
import Chip from "../../ui/Chip";
import { useCollectionButtonState } from "../../HomePageTapePreviewModal/_compoennts/tapeNavigation/utils/useCollectionButtonState";

export default function HomePageTableDataRow({ isAuthenticated, row, onOpenPreview }) {
  const sealValue = row.seal && row.seal !== "?" ? row.seal : "—";
  const {
    handleToggleCollection,
    isInCollection,
    isUpdatingCollection,
  } = useCollectionButtonState({
    isAuthenticated,
    tapeId: row.id,
    initialIsInCollection: row.isInCollection,
  });

  return (
    <tr key={row.id} className="hover">
      <td className="w-14 align-middle font-mono text-xs sm:w-20 sm:text-sm">{row.tapeId}</td>

      <td className="max-w-[220px] align-middle pr-2">
        <div className="sm:hidden">
          <PosterCell
            src={row.poster}
            title={row.title}
            firstPrint={row.firstPrint}
            screener={row.screener}
          />
        </div>

        <div className="hidden items-center justify-between gap-4 sm:flex">
          <PosterCell
            src={row.poster}
            title={row.title}
            firstPrint={row.firstPrint}
            screener={row.screener}
          />
          
        </div>
      </td>

      <td className="hidden w-14 max-w-14 px-1 text-left text-sm font-semibold align-middle sm:table-cell p-3">
        <div className="whitespace-normal break-words leading-snug">{row.year}</div>
      </td>
      <td className="hidden w-[11rem] max-w-[11rem] pl-2 text-sm align-middle md:table-cell">
        <div className="max-w-[11rem] whitespace-normal break-words leading-snug">
          {row.distributor}
        </div>
      </td>
      <td className="hidden w-[11rem] max-w-[11rem] text-sm align-middle lg:table-cell ">
        <div className="max-w-[11rem] whitespace-normal break-words leading-snug">
          {sealValue}
        </div>
      </td>
      <td className="hidden w-[11rem] max-w-[11rem] text-sm align-middle xl:table-cell ">
        <div className="max-w-[11rem] whitespace-normal break-words leading-snug">
          {row.sticker}
        </div>
      </td>
      <td className="hidden w-[11rem] max-w-[11rem] text-sm align-middle xl:table-cell ">
        <div className="max-w-[11rem] whitespace-normal break-words leading-snug">
          {row.waterMarks}
        </div>
      </td>
      <td className="hidden w-[11rem] max-w-[11rem] text-sm align-middle xl:table-cell ">
        <div className="max-w-[11rem] whitespace-normal break-words leading-snug">
          {row.guardColor}
        </div>
      </td>
      <td className="hidden w-[11rem] max-w-[11rem] text-sm align-middle 2xl:table-cell ">
        <div className="max-w-[11rem] whitespace-normal break-words leading-snug">
          {row.upc}
        </div>
      </td>
      <td className="hidden w-[11rem] max-w-[11rem] text-sm align-middle 2xl:table-cell ">
        <div className="max-w-[11rem] whitespace-normal break-words leading-snug">
          {row.etching}
        </div>
      </td>

      <td className="hidden align-middle sm:table-cell">
        <Chip tone={row.qa ? "success" : "warning"}>{row.qa ? "Yes" : "No"}</Chip>
      </td>

      {isAuthenticated ? (
        <td className="hidden align-middle text-center lg:table-cell">
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full p-1 transition-opacity hover:opacity-80 disabled:cursor-wait disabled:opacity-60"
            onClick={handleToggleCollection}
            disabled={isUpdatingCollection}
            aria-label={isInCollection ? "Remove from collection" : "Add to collection"}
            title={isInCollection ? "Remove from collection" : "Add to collection"}
          >
            {isInCollection ? (
              <Chip tone="success">✓</Chip>
            ) : (
              <span
                className={`inline-block h-3 w-3 rounded-full ${
                  isUpdatingCollection ? "bg-gray-400" : "bg-gray-300"
                }`}
              />
            )}
          </button>
        </td>
      ) : null}

      <td className="text-right">
        <button
          type="button"
          className="btn btn-ghost bg-info text-info-content btn-xs btn-square rounded-xl sm:btn-sm"
          aria-label="View"
          onClick={() => onOpenPreview(row.id)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.27 2.943 9.542 7-1.273 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
            />
            <circle cx="12" cy="12" r="2.5" />
          </svg>
        </button>
      </td>
    </tr>
  );
}
