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
 * - replace underscores and hyphens with spaces
 * - replace & with "and"
 * - remove common words (bnsp, pelatihan, sertifikasi)
 * - remove remaining special characters
 * - collapse whitespace
 */
export function normalizePdfName(name: string): string {
  return name
    .replace(/^\d+[_\s-]+/, "")   // hapus nomor di awal: "01_"
    .replace(/[_\-]+/g, " ")       // underscore & hyphen → spasi
    .replace(/&/g, " and ")        // & → and
    .replace(/\b(bnsp|pelatihan|sertifikasi|training|program|series|ms|madya)\b/gi, " ") // hapus kata umum
    .replace(/[^a-zA-Z0-9\s]/g, " ") // hapus karakter lain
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
  const titleWords = normalizedTitle.split(" ").filter((w) => w.length > 2);

  // Pass 1: exact substring match
  for (const filename of pdfFilenames) {
    const normalizedFilename = normalizePdfName(filename);
    if (
      normalizedFilename.includes(normalizedTitle) ||
      normalizedTitle.includes(normalizedFilename)
    ) {
      return _buildUrl(folder, filename);
    }
  }

  // Pass 2: high word overlap match (80% threshold for better accuracy)
  let bestMatch = null;
  let bestScore = 0;
  
  for (const filename of pdfFilenames) {
    const normalizedFilename = normalizePdfName(filename);
    const score = _calculateWordOverlap(titleWords, normalizedFilename);
    
    if (score > bestScore && score >= 0.6) {
      bestScore = score;
      bestMatch = filename;
    }
  }

  if (bestMatch) {
    return _buildUrl(folder, bestMatch);
  }

  return null;
}

function _buildUrl(folder: string, filenameWithoutExt: string): string {
  // folder name may contain spaces & special chars — encode each segment separately
  const encodedFolder = folder.split("/").map(encodeURIComponent).join("/");
  const encodedFilename = encodeURIComponent(filenameWithoutExt + ".pdf");
  return `/${encodedFolder}/${encodedFilename}`;
}

function _calculateWordOverlap(titleWords: string[], normalizedFilename: string): number {
  if (titleWords.length === 0) return 0;
  
  const matches = titleWords.filter((word) => normalizedFilename.includes(word));
  return matches.length / titleWords.length;
}
