"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect, Suspense } from "react";
import { SERIES_PDF_FOLDER_MAP, normalizePdfName } from "@/Utils/pdfMapping";

function findPdfUrl(title: string, seriesEndpoint: string): string | null {
  const folder = SERIES_PDF_FOLDER_MAP[seriesEndpoint];
  if (!folder) return null;

  // We can't use fs.readdirSync on the client, so we build candidate URLs
  // by trying both naming conventions: "NN_Title_With_Underscores.pdf" and "Title With Spaces.pdf"
  // We return the folder path and let the browser try loading it via iframe.
  // Instead, we pass the pdfUrl directly from the server via URL param.
  return null;
}

function PreviewContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(true);
  const [pdfError, setPdfError] = useState(false);

  const trainingTitle = searchParams.get("title") || "Jadwal Public Training 2027";
  const seriesEndpoint = searchParams.get("series") || "";
  const pdfUrlParam = searchParams.get("pdf") || "";

  // pdfUrl: prefer explicit param, fallback to null
  const pdfUrl = pdfUrlParam || null;

  const handleDownload = () => {
    if (!pdfUrl) return;
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = trainingTitle + ".pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleBack = () => {
    router.back();
  };

  const handleIframeLoad = () => {
    setIsLoading(false);
  };

  const handleIframeError = () => {
    setIsLoading(false);
    setPdfError(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-[140px] pb-10 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header with Actions */}
        <div className="bg-white rounded-t-2xl shadow-lg p-6 flex flex-col sm:flex-row justify-between items-center gap-4 border-b-2 border-gray-200">
          <div>
            <h1 className="font-montserrat font-bold text-2xl md:text-3xl text-[#02353C]">
              {trainingTitle}
            </h1>
          </div>

          <div className="flex gap-3">
            {/* Back Button */}
            <button
              onClick={handleBack}
              className="flex items-center gap-2 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-montserrat font-semibold rounded-xl transition-all duration-300 shadow-md hover:shadow-lg"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              Kembali
            </button>

            {/* Download Button */}
            {pdfUrl && (
              <button
                onClick={handleDownload}
                className="flex items-center gap-2 px-6 py-3 bg-[#70B946] hover:bg-[#5fa037] text-white font-montserrat font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Download PDF
              </button>
            )}
          </div>
        </div>

        {/* PDF Preview */}
        <div className="bg-white rounded-b-2xl shadow-lg overflow-hidden">
          <div className="relative w-full bg-gray-100" style={{ height: "80vh" }}>
            {/* Loading State */}
            {isLoading && pdfUrl && (
              <div className="absolute inset-0 flex items-center justify-center bg-white">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-[#70B946] mx-auto mb-4"></div>
                  <p className="font-montserrat text-gray-600">
                    Memuat preview...
                  </p>
                </div>
              </div>
            )}

            {/* PDF Embed */}
            {pdfUrl ? (
              <iframe
                src={`${pdfUrl}#toolbar=0&navpanes=0&scrollbar=1`}
                className="w-full h-full border-0"
                onLoad={handleIframeLoad}
                onError={handleIframeError}
                title={`Preview ${trainingTitle}`}
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-white">
                <div className="bg-white p-8 rounded-2xl text-center max-w-md">
                  <svg
                    className="w-20 h-20 mx-auto text-gray-300 mb-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  <h3 className="font-montserrat font-bold text-xl text-[#02353C] mb-2">
                    File PDF Tidak Tersedia
                  </h3>
                  <p className="text-gray-600 font-montserrat">
                    Materi PDF untuk program ini belum tersedia.
                  </p>
                </div>
              </div>
            )}

            {/* Fallback if PDF fails to load */}
            {pdfError && pdfUrl && (
              <div className="absolute inset-0 flex items-center justify-center bg-white/95 backdrop-blur-sm">
                <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-md border-2 border-gray-200">
                  <svg
                    className="w-20 h-20 mx-auto text-[#70B946] mb-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  <h3 className="font-montserrat font-bold text-xl text-[#02353C] mb-2">
                    File PDF Tidak Tersedia
                  </h3>
                  <p className="text-gray-600 font-montserrat mb-6">
                    Browser Anda tidak mendukung preview PDF atau file belum tersedia.
                  </p>
                  <button
                    onClick={handleDownload}
                    className="px-6 py-3 bg-[#70B946] hover:bg-[#5fa037] text-white font-montserrat font-semibold rounded-xl transition-all"
                  >
                    Download Langsung
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PreviewJadwalPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gray-50 pt-[140px] pb-10 px-4 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-[#70B946] mx-auto mb-4"></div>
            <p className="font-montserrat text-gray-600">Memuat preview...</p>
          </div>
        </div>
      }
    >
      <PreviewContent />
    </Suspense>
  );
}
