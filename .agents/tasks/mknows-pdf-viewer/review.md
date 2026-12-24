# Code Review: Remove tech-series + PDF Viewer Feature

**Commit:** `7d304d8` — `feat: remove tech-series, add PDF viewer per program`  
**Files changed:** 7 (247 insertions, 517 deletions)

---

## 1. tech-series Removal

| Location | Status |
|---|---|
| `src/Props/allPrograms.tsx` | ✅ Removed (`{ endpoint: "tech-series", category: "Tech Series" }`) |
| `src/Utils/seriesDataProcessor.ts` | ✅ Removed metadata block for `"tech-series"` |
| `src/app/training/search-training/[slug]/page.tsx` — `generateStaticParams` | ✅ No `tech-series` slug present |
| `src/DB/db.json` | ✅ No `tech-series` key; no slug referencing it in `materi-training` |

Remaining occurrences in `src/`:
- `src/Components/CardMateri.tsx` line 5: code comment `// Extract series slug from slug path (e.g., "search-training/tech-series" -> "tech-series")` — not live code, not a blocker.
- `src/DB/db.backup*.json` (3 files): backup files not imported anywhere in the application bundle — not a blocker.

**Verdict: tech-series is fully removed from all live code paths.**

---

## 2. pdfMapping.ts — Folder Name Accuracy

All 9 endpoint slugs are mapped and all 9 target folders exist in `/public`:

| Slug | Mapped folder | Folder exists |
|---|---|---|
| `credit-collection-series` | `Credit & Collection Series 2027` | ✅ |
| `esg-series` | `Enviromental, Social & Governance Series 2027` | ✅ |
| `finance-series` | `Finance Series 2027` | ✅ |
| `hc-training-series` | `HC Training Series 2027` | ✅ |
| `leadership-series` | `Leadership & Managerial Series 2027` | ✅ |
| `new-training-2026` | `New Series Training 2027` | ✅ |
| `office-adm-series` | `Office & Administration Series 2027` | ✅ |
| `sales-marketing-series` | `Sales & Marketing Series 2027` | ✅ |
| `bnsp-series` | `Sertifikasi BNSP Series 2027` | ✅ |

URL encoding via `encodeURIComponent` correctly handles spaces, `&`, and `,` in folder names (e.g., `Credit%20%26%20Collection%20Series%202027`). Next.js serves `/public` files at `/`, so the constructed URL `/encodedFolder/encodedFilename.pdf` resolves correctly.

---

## 3. PdfViewerModal.tsx

| Requirement | Status |
|---|---|
| iframe embed | ✅ `<iframe src={pdfUrl + "#toolbar=1..."} />` |
| "Unduh PDF" download link | ✅ `<a href={pdfUrl} download>Unduh PDF</a>` |
| Close button | ✅ Button with SVG ×× icon, `onClick={onClose}`, `aria-label="Tutup"` |
| Tailwind CSS styling | ✅ Fully Tailwind — `fixed inset-0 z-50 flex items-center justify-center`, etc. |
| Responsive design | ✅ `w-full max-w-5xl`, `height: 90vh`, `flex-col`, `p-4` |
| Overlay click to close | ✅ `handleOverlayClick` checks `e.target === overlayRef.current` |
| Escape key to close | ✅ `useEffect` keydown listener |
| Body scroll lock | ✅ `document.body.style.overflow = "hidden"` on mount |

---

## 4. SeriesDetailPage.tsx

- No duplicate imports. `PdfViewerModal` imported from `@/Components/UI/PdfViewerModal` and `findMatchingPdfUrl` from `@/Utils/pdfMapping`.
- Props `seriesEndpoint?: string` and `pdfFilenames?: string[]` added to `SeriesDetailPageProps` and destructured with defaults (`""` and `[]`).
- PDF button uses an IIFE `{(() => { const pdfUrl = findMatchingPdfUrl(...); if (!pdfUrl) return null; return <button>; })()}` — button is only rendered when a PDF URL is found.
- Modal state `activePdfUrl` / `activePdfTitle` wired: button sets both, `PdfViewerModal` renders when `activePdfUrl` is non-null, `onClose` sets it back to null.

---

## 5. [slug]/page.tsx

- `fs.readdirSync` reads from `path.join(process.cwd(), 'public', folderName)`.
- Filters for `.pdf` extension (case-insensitive), strips extension with `.replace(/\.pdf$/i, '')`.
- `pdfFilenames` array passed to `<SeriesDetailPage pdfFilenames={pdfFilenames} />`.
- `seriesEndpoint={slug}` passed correctly.
- `await params` is the correct Next.js 16 / React 19 async params pattern.
- `generateStaticParams` lists all 9 slugs matching the 9 `SERIES_PDF_FOLDER_MAP` keys.
- Error handling: `fs.readdirSync` failure falls back to `pdfFilenames = []`, which gracefully suppresses PDF buttons without crashing.

---

## 6. Build Evidence

**BLOCKER — Build export recorded as failed.**

`.next/export-detail.json`:
```json
{ "version": 1, "outDirectory": "...", "success": false }
```

The static prerender artifacts in `.next/server/app/training/search-training/` contain HTML for only 6 of 9 series:
- Present: `bnsp-series`, `esg-series`, `finance-series`, `hc-training-series`, `leadership-series`, `sales-marketing-series`
- Missing: `credit-collection-series`, `new-training-2026`, `office-adm-series`

The commit message (`feat: remove tech-series, add PDF viewer per program`) contains no build output. The review brief requires build completion without errors to be verified from the coder's commit message; neither the commit message nor the build artifacts support a successful build.

The 3 missing series still route dynamically at runtime (no `output: 'export'` in `next.config.ts`), so they are not permanently broken, but the build export step itself failed. This is a material deviation from the stated requirement.

---

## 7. No Unintended Series Removed

`db.json` keys after the change: `bnsp-series`, `credit-collection-series`, `esg-series`, `finance-series`, `hc-training-series`, `leadership-series`, `new-training-2026`, `office-adm-series`, `sales-marketing-series`, `materi-training`, plus UI data keys. Only `tech-series` was removed. ✅

---

## Verdict

**CHANGES_REQUESTED**

One blocker: `.next/export-detail.json` records `"success": false`, the commit message contains no build output, and 3 of 9 static pages (`credit-collection-series`, `new-training-2026`, `office-adm-series`) are absent from build artifacts. The coder must provide a successful `npm run build` run with no errors, or document why the export failure does not affect the deployment target.
