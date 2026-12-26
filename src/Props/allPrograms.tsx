import { fetchData } from "@/Services/api_service";
import { generateUniqueTrainingImage } from "@/Utils/uniqueImageGenerator";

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
      { endpoint: "tech-series", category: "Tech Series" },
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
    const seenTitles = new Set<string>(); // Track seen program titles to avoid duplicates

    // Fetch data from each series
    for (const { endpoint, category } of seriesEndpoints) {
      try {
        const res = await fetchData.get(`/${endpoint}`);
        const seriesData = res.data;

        if (Array.isArray(seriesData) && seriesData.length > 0) {
          const firstSeries = seriesData[0];

          if (firstSeries.data && Array.isArray(firstSeries.data)) {
            firstSeries.data.forEach((programData: any) => {
              // Extract program title (the key that's not 'id')
              const programTitle = Object.keys(programData).find(
                (key) => key !== "id"
              );

              if (programTitle && Array.isArray(programData[programTitle])) {
                // Skip if this program title already exists (deduplication)
                if (seenTitles.has(programTitle)) {
                  return; // Skip duplicate
                }
                seenTitles.add(programTitle); // Mark as seen
                
                const schedules = programData[programTitle];

                // Calculate days from first schedule date range
                // Examples: "27-28 Jan" = 2 days, "18 Feb" = 1 day, "12-14 Mar" = 3 days
                let calculatedDays = 1; // Default to 1 day
                
                if (schedules.length > 0 && schedules[0].data) {
                  const firstSchedule = schedules[0].data;
                  // Check if date range contains dash (e.g., "27-28" or "12-14")
                  const dateParts = firstSchedule.split(' ')[0]; // Get "27-28" from "27-28 Jan"
                  
                  if (dateParts.includes('–') || dateParts.includes('-')) {
                    // Split by either dash type
                    const rangeParts = dateParts.split(/[–-]/);
                    if (rangeParts.length === 2) {
                      const startDay = parseInt(rangeParts[0].trim());
                      const endDay = parseInt(rangeParts[1].trim());
                      if (!isNaN(startDay) && !isNaN(endDay)) {
                        calculatedDays = endDay - startDay + 1;
                      }
                    }
                  }
                  // If no dash found, it's a single day (already set to 1)
                }
                
                // Extract dates and add year 2027
                const dates = schedules
                  .filter((schedule: any) => schedule.data)
                  .map((schedule: any) => {
                    const dateStr = schedule.data;
                    // Add year 2027 to display
                    return `${dateStr} 2027`;
                  });
                
                // Determine pricing tiers based on calculated days:
                // Tier 1 (4 sesi): 1 Day - Online: Rp 2.100.000 | Offline: Rp 2.900.000
                // Tier 2 (8 sesi): 2 Days - Online: Rp 3.500.000 | Offline: Rp 5.800.000
                // Tier 3 (12 sesi): 3 Days - Online: Rp 4.900.000 | Offline: Rp 8.700.000
                
                let duration: string;
                let priceOnline: number;
                let priceOffline: number;
                
                // Determine tier based on calculated days from schedule
                if (calculatedDays >= 3) {
                  // Tier 3: 12 sesi programs (3 days)
                  duration = "3 Days";
                  priceOnline = 4900000;  // Rp 4.900.000
                  priceOffline = 8700000; // Rp 8.700.000
                } else if (calculatedDays === 2) {
                  // Tier 2: 8 sesi programs (2 days)
                  duration = "2 Days";
                  priceOnline = 3500000;  // Rp 3.500.000
                  priceOffline = 5800000; // Rp 5.800.000
                } else {
                  // Tier 1: 4 sesi programs (1 day)
                  duration = "1 Day";
                  priceOnline = 2100000;  // Rp 2.100.000
                  priceOffline = 2900000; // Rp 2.900.000
                }
                
                // Override based on title keywords for accuracy
                const titleLower = programTitle.toLowerCase();
                if (titleLower.includes("3 hari") || titleLower.includes("3-hari")) {
                  duration = "3 Days";
                  priceOnline = 4900000;
                  priceOffline = 8700000;
                } else if (titleLower.includes("1 hari") || titleLower.includes("1-hari")) {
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
                  level: mode, // "Online", "Offline", or "Online & Offline"
                  duration: duration,
                  priceOnline: priceOnline,
                  priceOffline: priceOffline,
                  imageSrc: generateUniqueTrainingImage(programTitle, programId),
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
