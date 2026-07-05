export const IMAGE_FIELDS = ["img1", "img2", "img3", "img4", "img5", "img6"];

export function toDisplayText(value) {
  if (value === null || value === undefined) {
    return "—";
  }

  const normalized = value.toString().trim();
  return normalized || "—";
}

export function toImageUrl(path) {
  if (!path) {
    return null;
  }

  return path;
}

export function isTruthyFlag(value) {
  if (value === null || value === undefined) {
    return false;
  }

  const normalized = value.toString().trim().toLowerCase();
  return ["1", "true", "yes", "y"].includes(normalized);
}

function toYesNo(value) {
  if (value === null || value === undefined) {
    return "No";
  }

  if (typeof value === "boolean") {
    return value ? "Yes" : "No";
  }

  if (typeof value === "number") {
    return value !== 0 ? "Yes" : "No";
  }

  const normalized = value.toString().trim().toLowerCase();

  if (!normalized || ["0", "false", "no", "n"].includes(normalized)) {
    return "No";
  }

  if (["1", "true", "yes", "y"].includes(normalized)) {
    return "Yes";
  }

  return "Yes";
}

export function getTapeTitle(previewTape, previewTapeId) {
  return (
    previewTape?.title?.trim() ||
    previewTape?.name?.trim() ||
    `Tape #${toDisplayText(previewTapeId)}`
  );
}

export function buildPreviewDetails(previewTape) {
  if (!previewTape) {
    return [];
  }

  return [
    { label: "ID", value: previewTape.tape_id || previewTape.id },
    { label: "Title", value: previewTape.title || previewTape.name },
    { label: "Year", value: previewTape.year },
    { label: "Distributor", value: previewTape.distributor },
    { label: "Case Type", value: previewTape.case_desc },

    { label: "Seal", value: previewTape.seal },
    { label: "Sticker", value: previewTape.sticker },
    { label: "Watermarks", value: previewTape.watermarks },
    { label: "Etching", value: previewTape.etching },
    { label: "Guard Color", value: previewTape.guard_color },
    { label: "UPC", value: previewTape.upc },
    { label: "Catalog", value: previewTape.catalog },
    { label: "Created At", value: previewTape.created_at },
    { label: "Notes", value: previewTape.notes },
    { label: "First Print", value: toYesNo(previewTape.first_Print) },
    { label: "Screener", value: toYesNo(previewTape.screener) },
    { label: "Contributor", value: previewTape.user?.name || "—" },
  ];
}

export function buildImageItems(previewTape) {
  if (!previewTape) {
    return [];
  }

  return IMAGE_FIELDS.map((field) => ({
    field,
    src: toImageUrl(previewTape[`${field}_url`] || previewTape[field]),
  })).filter((item) => Boolean(item.src));
}
