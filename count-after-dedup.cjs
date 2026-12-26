const fs = require('fs');

// Read database
const db = JSON.parse(fs.readFileSync('./src/DB/db.json', 'utf8'));

// Series to check (in order of priority - first occurrence kept)
const seriesEndpoints = [
  { key: 'new-training-2026', name: 'New Training' },
  { key: 'tech-series', name: 'Tech Series' },
  { key: 'bnsp-series', name: 'BNSP Certification' },
  { key: 'esg-series', name: 'ESG Series' },
  { key: 'finance-series', name: 'Finance Series' },
  { key: 'leadership-series', name: 'Leadership Series' },
  { key: 'sales-marketing-series', name: 'Sales & Marketing' },
  { key: 'hc-training-series', name: 'HC Training' },
  { key: 'office-adm-series', name: 'Office Administration' },
  { key: 'credit-collection-series', name: 'Credit & Collection' }
];

console.log('=== SIMULASI DEDUPLIKASI (seperti di allPrograms.tsx) ===\n');

const seenTitles = new Set();
const keptPrograms = [];
const skippedPrograms = [];

seriesEndpoints.forEach(({ key, name }) => {
  if (!db[key]) return;
  
  const series = db[key];
  if (!Array.isArray(series) || series.length === 0) return;
  
  const firstSeries = series[0];
  if (!firstSeries.data || !Array.isArray(firstSeries.data)) return;
  
  let seriesKept = 0;
  let seriesSkipped = 0;
  
  firstSeries.data.forEach((programData) => {
    const programTitle = Object.keys(programData).find(k => k !== 'id');
    if (!programTitle) return;
    
    if (seenTitles.has(programTitle)) {
      // Skip duplicate
      skippedPrograms.push({ title: programTitle, series: name });
      seriesSkipped++;
    } else {
      // Keep first occurrence
      seenTitles.add(programTitle);
      keptPrograms.push({ title: programTitle, series: name });
      seriesKept++;
    }
  });
  
  console.log(`${name}: ${seriesKept} kept${seriesSkipped > 0 ? `, ${seriesSkipped} skipped` : ''}`);
});

console.log('\n=== HASIL ===');
console.log(`Total Programs Sebelum: 227`);
console.log(`Total Programs Sesudah: ${keptPrograms.length}`);
console.log(`Programs Di-skip: ${skippedPrograms.length}`);

if (skippedPrograms.length > 0) {
  console.log('\n=== PROGRAMS YANG DI-SKIP (DUPLIKAT) ===\n');
  skippedPrograms.forEach(({ title, series }) => {
    console.log(`🚫 ${series}: "${title.substring(0, 70)}${title.length > 70 ? '...' : ''}"`);
  });
}

console.log('\n✅ Deduplikasi selesai!\n');
