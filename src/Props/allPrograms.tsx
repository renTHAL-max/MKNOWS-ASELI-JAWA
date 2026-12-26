import fs from "fs";
import path from "path";
import { fetchData } from "@/Services/api_service";
import { generateUniqueTrainingImage } from "@/Utils/uniqueImageGenerator";
import { SERIES_PDF_FOLDER_MAP, findMatchingPdfUrl } from "@/Utils/pdfMapping";

interface TrainingProgram {
  id: number;
  title: string;
  dates: string[];
  category: string;
  series: string;
  level: string;
  duration: string;
  imageSrc: string;
  priceOnline: number;
  priceOffline: number;
  pdfUrl?: string;
}

/**
 * Fetch and process all training programs from all series
 */
export async function getAllPrograms(): Promise<TrainingProgram[]> {
  try {
    const allPrograms: TrainingProgram[] = [];

    // List of all series endpoints
    const seriesEndpoints = [
      { endpoint: "new-training-2026", category: "New Training" },
      { endpoint: "bnsp-series", category: "BNSP Certification" },
      { endpoint: "esg-series", category: "ESG Series" },
      { endpoint: "finance-series", category: "Finance Series" },
      { endpoint: "leadership-series", category: "Leadership Series" },
      {
        endpoint: "sales-marketing-series",
        category: "Sales & Marketing",
      },
      { endpoint: "hc-training-series", category: "HC Training" },
      {
        endpoint: "office-adm-series",
        category: "Office Administration",
      },
      {
        endpoint: "credit-collection-series",
        category: "Credit & Collection",
      },
    ];

    let programId = 1;

    // Fetch data from each series
    for (const { endpoint, category } of seriesEndpoints) {
      try {
        const res = await fetchData.get(`/${endpoint}`);
        const seriesData = res.data;

        // Baca daftar PDF dari folder public untuk series ini
        const folderName = SERIES_PDF_FOLDER_MAP[endpoint];
        let pdfFilenames: string[] = [];
        if (folderName) {
          try {
            const pdfDir = path.join(process.cwd(), "public", folderName);
            const files = fs.readdirSync(pdfDir);
            pdfFilenames = files
              .filter((f) => f.toLowerCase().endsWith(".pdf"))
              .map((f) => f.replace(/\.pdf$/i, ""));
          } catch {
            pdfFilenames = [];
          }
        }

        if (Array.isArray(seriesData) && seriesData.length > 0) {
          const firstSeries = seriesData[0];

          if (firstSeries.data && Array.isArray(firstSeries.data)) {
            firstSeries.data.forEach((programData: any) => {
              // Extract program title (the key that's not 'id')
              const programTitle = Object.keys(programData).find(
                (key) => key !== "id" && key !== "sesi"
              );

              if (programTitle && Array.isArray(programData[programTitle])) {
                const schedules = programData[programTitle];

                // Extract dates (all dates already have 2027)
                const dates = schedules
                  .filter((schedule: any) => schedule.data)
                  .map((schedule: any) => schedule.data);

                // Get sesi count from database (added by fix-sesi-count.cjs)
                // If not available, fallback to schedule count
                const sesiCount = programData.sesi || schedules.length;
                
                // Determine pricing tiers based on VERSI BARU.xlsx:
                // 4 sesi = 1 Day   → Online: Rp 2.100.000 | Offline: Rp 2.900.000
                // 8 sesi = 2 Days  → Online: Rp 3.500.000 | Offline: Rp 5.800.000
                // 12 sesi = 3 Days → Online: Rp 4.900.000 | Offline: Rp 8.700.000
                
                let duration: string;
                let priceOnline: number;
                let priceOffline: number;
                
                // Determine tier based on sesi count from Excel
                if (sesiCount >= 12) {
                  // 12 sesi = 3 Days
                  duration = "3 Days";
                  priceOnline = 4900000;
                  priceOffline = 8700000;
                } else if (sesiCount >= 8) {
                  // 8 sesi = 2 Days
                  duration = "2 Days";
                  priceOnline = 3500000;
                  priceOffline = 5800000;
                } else {
                  // 4 sesi = 1 Day
                  duration = "1 Day";
                  priceOnline = 2100000;
                  priceOffline = 2900000;
                }
                
                // ALL programs are available in both Online & Offline modes
                const mode = "Online & Offline";

                allPrograms.push({
                  id: programId++,
                  title: programTitle,
                  dates: dates,
                  category: category,
                  series: endpoint,
                  level: mode,
                  duration: duration,
                  priceOnline: priceOnline,
                  priceOffline: priceOffline,
                  imageSrc: generateUniqueTrainingImage(programTitle, programId),
                  pdfUrl: findMatchingPdfUrl(programTitle, endpoint, pdfFilenames) || undefined,
                });
              }
            });
          }
        }
      } catch (error) {
        console.error(`Error fetching ${endpoint}:`, error);
        // Continue with other series even if one fails
      }
    }

    return allPrograms;
  } catch (error) {
    console.error("Error in getAllPrograms:", error);
    return [];
  }
}
