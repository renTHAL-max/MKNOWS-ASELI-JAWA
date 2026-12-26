const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'src', 'DB', 'db.json');
const data = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));

// PDF folder mapping
const SERIES_PDF_FOLDER_MAP = {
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

console.log('='.repeat(70));
console.log('🔍 PDF MAPPING CHECK');
console.log('='.repeat(70));

let totalPrograms = 0;
let programsWithPdf = 0;
let programsWithoutPdf = [];

// Normalize function
function normalizeName(name) {
  return name
    .replace(/^\d+[_\s-]+/, "")
    .replace(/[_\-]+/g, " ")
    .replace(/&/g, " and ")
    .replace(/\b(bnsp|pelatihan|sertifikasi|training|program|series|ms|madya)\b/gi, " ")
    .replace(/[^a-zA-Z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

// Check each series
Object.keys(SERIES_PDF_FOLDER_MAP).forEach(seriesKey => {
  const folderName = SERIES_PDF_FOLDER_MAP[seriesKey];
  const pdfDir = path.join(__dirname, 'public', folderName);
  
  console.log(`\n📁 ${seriesKey}`);
  console.log(`   Folder: ${folderName}`);
  
  // Get PDFs in folder
  let pdfFiles = [];
  try {
    const files = fs.readdirSync(pdfDir);
    pdfFiles = files.filter(f => f.toLowerCase().endsWith('.pdf'));
    console.log(`   PDFs available: ${pdfFiles.length}`);
  } catch (err) {
    console.log(`   ⚠️  Folder not found!`);
    return;
  }
  
  // Get programs from database
  const seriesData = data[seriesKey];
  if (!seriesData || !seriesData[0]?.data) {
    console.log(`   No programs in database`);
    return;
  }
  
  const programs = seriesData[0].data;
  console.log(`   Programs in DB: ${programs.length}\n`);
  
  // Check each program
  programs.forEach(prog => {
    const title = Object.keys(prog).find(k => k !== 'id' && k !== 'sesi');
    if (!title) return;
    
    totalPrograms++;
    
    // Try to find matching PDF
    const normalizedTitle = normalizeName(title);
    const titleWords = normalizedTitle.split(" ").filter(w => w.length > 2);
    let matchedPdf = null;
    let bestScore = 0;
    
    // Look for match
    for (const pdfFile of pdfFiles) {
      const pdfNameWithoutExt = pdfFile.replace(/\.pdf$/i, '');
      const normalizedPdf = normalizeName(pdfNameWithoutExt);
      
      // Exact match
      if (normalizedPdf.includes(normalizedTitle) || normalizedTitle.includes(normalizedPdf)) {
        matchedPdf = pdfFile;
        break;
      }
      
      // Word overlap
      const matches = titleWords.filter(word => normalizedPdf.includes(word));
      const score = matches.length / titleWords.length;
      
      if (score > bestScore && score >= 0.6) {
        bestScore = score;
        matchedPdf = pdfFile;
      }
    }
    
    if (matchedPdf) {
      programsWithPdf++;
      console.log(`   ✅ "${title}"`);
      console.log(`      → ${matchedPdf}`);
    } else {
      programsWithoutPdf.push({ series: seriesKey, title });
      console.log(`   ❌ "${title}"`);
      console.log(`      → NO MATCH FOUND`);
    }
  });
});

console.log('\n' + '='.repeat(70));
console.log('📊 SUMMARY');
console.log('='.repeat(70));
console.log(`Total programs: ${totalPrograms}`);
console.log(`With PDF match: ${programsWithPdf} (${((programsWithPdf/totalPrograms)*100).toFixed(1)}%)`);
console.log(`Without PDF: ${programsWithoutPdf.length} (${((programsWithoutPdf.length/totalPrograms)*100).toFixed(1)}%)`);

if (programsWithoutPdf.length > 0) {
  console.log('\n❌ Programs WITHOUT PDF:');
  programsWithoutPdf.forEach(p => {
    console.log(`   - ${p.series}: "${p.title}"`);
  });
}

console.log('='.repeat(70));
