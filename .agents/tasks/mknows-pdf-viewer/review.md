# Code Review – M-Knows PDF Viewer & Tech-Series Removal

**Commits reviewed:** `7d304d8` (feat: remove tech-series, add PDF viewer per program) and `68e1a12` (fix: start JSON server during build)  
**Verdict: CHANGES_REQUESTED**

---

## Build Evidence

Commit `68e1a12` message records: *"npm run build: Compiled OK in 81s, TypeScript OK in 42s, 44/44 static pages in 24s."* Accepted as recorded build evidence.

---

## Checklist Results

### 1. `tech-series` removal

| Location | Status |
|---|---|
| `src/Props/allPrograms.tsx` | ✅ Removed |
| `src/Utils/seriesDataProcessor.ts` metadata map | ✅ Not present |
| `[slug]/page.tsx` `generateStaticParams` | ✅ Not present |
| `src/DB/db.json` top-level keys | ✅ Not present (`tech-series` was deleted; 9 required series remain) |
| `src/Components/UI/AdvancedSearchMateri.tsx` line 56 | ⚠️ **Remnant — see F-01** |
| `src/Utils/imageGenerator.ts` line 221 | Not a reachable path; `getCategoryImage` is never called |
| `src/Components/CardMateri.tsx` line 5 | Comment only; not a live reference |

### 2. `pdfMapping.ts` — 9-series folder mapping

All 9 map keys and their values match the actual `public/` folder names exactly:

| Endpoint | Map value | Matches folder |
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

### 3. `PdfViewerModal.tsx`

| Requirement | Status |
|---|---|
| iframe embed | ✅ Present (line 86) |
| "Unduh PDF" anchor tag with `download` attr | ✅ Present (line 55–64) |
| Close (✕) button | ✅ Present (SVG X cross, line 65–78); `aria-label="Tutup"` |
| Tailwind CSS styling | ✅ Throughout |
| Responsive design | ✅ `w-full max-w-5xl`, `90vh` height, `p-4` mobile padding |
| Escape key closes modal | ✅ keydown handler |
| Overlay click closes modal | ✅ `handleOverlayClick` |

### 4. `SeriesDetailPage.tsx`

| Requirement | Status |
|---|---|
| No duplicate imports | ✅ Single imports for all used modules |
| `seriesEndpoint` prop | ✅ Declared and destructured (line 23, 44) |
| `pdfFilenames` prop | ✅ Declared and destructured (line 24, 45) |
| PDF button shown only when match found | ✅ `if (!pdfUrl) return null` guard (line 198) |
| Modal wired correctly | ✅ `setActivePdfUrl` / `setActivePdfTitle` on button click, modal conditioned on `activePdfUrl` |

### 5. `[slug]/page.tsx`

| Requirement | Status |
|---|---|
| Reads PDFs with `fs.readdirSync` | ✅ Lines 32–40; filters `.pdf`, strips extension |
| Passes `pdfFilenames` to `SeriesDetailPage` | ✅ Line 70 |
| `seriesEndpoint` passed as `slug` | ✅ Line 69 |
| `params` awaited (Next.js 16) | ✅ `const { slug } = await params` |
| `generateStaticParams` lists 9 slugs | ✅ All 9 required slugs present, no `tech-series` |
| Error catch on missing folder | ✅ try/catch sets `pdfFilenames = []` |

### 6. No other series removed

Confirmed: db.json retains all 9 required series and no others were deleted.

---

## Blockers

### F-01 — `tech-series` remnant in live `AdvancedSearchMateri.tsx`

**File:** `src/Components/UI/AdvancedSearchMateri.tsx`, line 56  
**Code:** `{ value: "tech", label: "Tech Series" }`  
**Path:** This component is rendered at `/training/advanced-search` via `src/app/training/advanced-search/page.tsx` (confirmed live route). The `useAdvancedFilter` hook filters `materi-training` items by checking `item.title.toLowerCase().includes("tech")`. Since `tech-series` data was removed from db.json, selecting "Tech Series" returns 0 results with no feedback, exposing a broken filter option to users.  
**Requirement:** The brief states tech-series must be removed from "all parts of the codebase" including "any other src/ references."  
**Fix:** Remove `{ value: "tech", label: "Tech Series" }` from the `categories` array in `AdvancedSearchMateri.tsx`.

### F-02 — `credit-collection-series` and `new-training-2026` missing metadata in `seriesDataProcessor.ts`

**File:** `src/Utils/seriesDataProcessor.ts`, `getSeriesMetadata()` function  
**Path:** Both slugs are in `generateStaticParams` and therefore render as static pages. For unknown slugs, `getSeriesMetadata` returns the generic fallback `{ name: "Training Series", title: "Professional Training Series", description: "Program pelatihan profesional..." }`. Both `/training/search-training/credit-collection-series` and `/training/search-training/new-training-2026` will show "Professional Training Series" as their page title and "Training Series" in the breadcrumb and stats badge — wrong for every user who visits those pages.  
**Requirement:** The user explicitly confirmed both series must be on the web with their own PDF folders. The correct display names are visible from db.json and public folder names (`Credit & Collection Series 2027`, `New Series Training 2027`).  
**Fix:** Add entries for both slugs to the `metadata` Record in `getSeriesMetadata()`:

```ts
"credit-collection-series": {
  name: "Credit & Collection",
  title: "Credit & Collection Series",
  description: "Program pelatihan kredit dan penagihan untuk meningkatkan kompetensi di bidang manajemen kredit, collection, dan risiko.",
  color: "#3B82F6",
},
"new-training-2026": {
  name: "New Training",
  title: "New Series Training 2027",
  description: "Program pelatihan terbaru yang dirancang untuk menjawab kebutuhan kompetensi terkini di dunia bisnis.",
  color: "#70B946",
},
```
