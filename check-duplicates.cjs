const fs = require('fs');

// Read database
const db = JSON.parse(fs.readFileSync('./src/DB/db.json', 'utf8'));

// Series to check
const seriesToCheck = [
  { key: 'new-training-2026', name: 'New Training' },
  { key: 'tech-series', name: 'Tech Series' },
  { key: 'bnsp-series', name: 'BNSP' },
  { key: 'esg-series', name: 'ESG' },
  { key: 'finance-series', name: 'Finance' },
  { key: 'leadership-series', name: 'Leadership' },
  { key: 'sales-marketing-series', name: 'Sales & Marketing' },
  { key: 'hc-training-series', name: 'HC Training' },
  { key: 'office-adm-series', name: 'Office Administration' },
  { key: 'credit-collection-series', name: 'Credit & Collection' }
];

console.log('=== CEK DUPLIKASI PROGRAM ===\n');

const allTitles = [];
const titleToSeries = {};

seriesToCheck.forEach(({ key, name }) => {
  if (!db[key]) return;
  
  const series = db[key];
  if (!Array.isArray(series) || series.length === 0) return;
  
  const firstSeries = series[0];
  if (!firstSeries.data || !Array.isArray(firstSeries.data)) return;
  
  firstSeries.data.forEach((programData) => {
    const programTitle = Object.keys(programData).find(k => k !== 'id');
    if (!programTitle) return;
    
    allTitles.push(programTitle);
    
    if (!titleToSeries[programTitle]) {
      titleToSeries[programTitle] = [];
    }
    titleToSeries[programTitle].push(name);
  });
});

// Find duplicates
const duplicates = Object.entries(titleToSeries).filter(([title, series]) => series.length > 1);

console.log(`Total Programs (dengan duplikasi): ${allTitles.length}`);
console.log(`Unique Programs: ${Object.keys(titleToSeries).length}`);
console.log(`Duplikasi ditemukan: ${duplicates.length}\n`);

if (duplicates.length > 0) {
  console.log('=== PROGRAM YANG DUPLIKAT ===\n');
  duplicates.forEach(([title, series]) => {
    console.log(`❌ "${title}"`);
    console.log(`   Muncul di: ${series.join(', ')}`);
    console.log('');
  });
} else {
  console.log('✅ Tidak ada duplikasi!\n');
}

console.log('\n=== BREAKDOWN PER SERIES ===\n');
seriesToCheck.forEach(({ key, name }) => {
  if (!db[key]) return;
  const series = db[key];
  if (!Array.isArray(series) || series.length === 0) return;
  const firstSeries = series[0];
  if (!firstSeries.data) return;
  
  const count = firstSeries.data.length;
  console.log(`${name}: ${count} programs`);
});
