/**
 * Test Transformasi Budaya PDF matching
 */

function normalizePdfName(name) {
  let normalized = name
    .toLowerCase()
    .replace(/\.pdf$/i, "")
    .replace(/[_\-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const removeWords = [
    "bnsp",
    "pelatihan",
    "sertifikasi",
    "training",
    "program",
    "series",
    "ms",
    "madya",
  ];

  removeWords.forEach((word) => {
    const regex = new RegExp(`\\b${word}\\b`, "gi");
    normalized = normalized.replace(regex, "");
  });

  normalized = normalized.replace(/\s+/g, " ").trim();
  return normalized;
}

function calculateWordOverlap(titleWords, normalizedFilename) {
  if (titleWords.length === 0) return 0;
  
  const filenameWords = normalizedFilename.split(" ").filter((w) => w.length > 2);
  const matchingWords = titleWords.filter((word) =>
    filenameWords.some((fw) => fw.includes(word) || word.includes(fw))
  );
  
  return matchingWords.length / titleWords.length;
}

// Test case
const programTitle = "Transformasi Budaya Organisasi dan Menciptakan Agen Perubahan";
const pdfFilename = "Transformasi Budaya Organisasi dan Menciptakan Agen Perubahan.pdf";

console.log("\n🧪 Testing PDF Matching:\n");
console.log("Program Title:", programTitle);
console.log("PDF Filename:", pdfFilename);
console.log("\n--- NORMALIZATION ---");

const normalizedTitle = normalizePdfName(programTitle);
const normalizedFilename = normalizePdfName(pdfFilename);

console.log("Normalized Title:", normalizedTitle);
console.log("Normalized Filename:", normalizedFilename);

console.log("\n--- PASS 1: Substring Match ---");
const pass1Match = normalizedFilename.includes(normalizedTitle) || normalizedTitle.includes(normalizedFilename);
console.log("Match:", pass1Match);

console.log("\n--- PASS 2: Word Overlap ---");
const titleWords = normalizedTitle.split(" ").filter((w) => w.length > 2);
console.log("Title Words:", titleWords);

const filenameWords = normalizedFilename.split(" ").filter((w) => w.length > 2);
console.log("Filename Words:", filenameWords);

const score = calculateWordOverlap(titleWords, normalizedFilename);
console.log("Overlap Score:", score, `(${(score * 100).toFixed(1)}%)`);
console.log("Threshold: 0.6 (60%)");
console.log("Match:", score >= 0.6 ? "✅ YES" : "❌ NO");

console.log("\n✅ Test Complete!\n");
