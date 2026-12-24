/**
 * Maps series endpoint slugs to their corresponding PDF folder names in /public.
 * Folder names contain spaces and special characters, so paths must be URL-encoded when used as URLs.
 */
export const SERIES_PDF_FOLDER_MAP: Record<string, string> = {
  "credit-collection-series": "Credit & Collection Series 2027",
  "esg-series": "Enviromental, Social & Governance Series 2027",
  "finance-series": "Finance Series 2027",
  "hc-training-series": "HC Training Series 2027",
  "leadership-series": "Leadership & Managerial Series 2027",
  "new-training-2026": "New Series Training 2027",
  "office-adm-series": "Office & Administration Series 2027",
  "sales-marketing-series": "Sales & Marketing Series 2027",
  "bnsp-series": "Sertifikasi BNSP Series 2027",
};

/**
 * Normalize a string for fuzzy matching:
 * - lowercase
 * - remove leading digits and underscores (e.g. "01_", "02_")
 * - replace underscores with spaces
 * - remove special characters except alphanumeric and spaces
 */
export function normalizePdfName(name: string): string {
  return name
    .replace(/^\d+[_\s-]+/, "")
    .replace(/_/g, " ")
    .replace(/[^a-zA-Z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

/**
 * Find the best matching PDF filename (without extension) for a program title.
 * Uses partial/substring matching after normalization.
 * Returns the full public URL path (URL-encoded) if found, otherwise null.
 */
export function findMatchingPdfUrl(
  programTitle: string,
  seriesEndpoint: string,
  pdfFilenames: string[]
): string | null {
  const folder = SERIES_PDF_FOLDER_MAP[seriesEndpoint];
  if (!folder || pdfFilenames.length === 0) return null;

  const normalizedTitle = normalizePdfName(programTitle);

  for (const filename of pdfFilenames) {
    const normalizedFilename = normalizePdfName(filename);

    if (
      normalizedFilename.includes(normalizedTitle) ||
      normalizedTitle.includes(normalizedFilename) ||
      _wordsOverlap(normalizedTitle, normalizedFilename)
    ) {
      const encodedFolder = encodeURIComponent(folder);
      const encodedFilename = encodeURIComponent(filename + ".pdf");
      return `/${encodedFolder}/${encodedFilename}`;
    }
  }

  return null;
}

function _wordsOverlap(a: string, b: string): boolean {
  const wordsA = a.split(" ").filter((w) => w.length > 2);
  const wordsB = b.split(" ").filter((w) => w.length > 2);
  if (wordsA.length === 0 || wordsB.length === 0) return false;
  const shorter = wordsA.length <= wordsB.length ? wordsA : wordsB;
  const longer = wordsA.length > wordsB.length ? wordsA : wordsB;
  const matches = shorter.filter((w) =>
    longer.some((lw) => lw.includes(w) || w.includes(lw))
  );
  return matches.length / shorter.length >= 0.6;
}
