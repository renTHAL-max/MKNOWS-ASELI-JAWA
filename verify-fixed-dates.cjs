const fs = require('fs');

// Read database
const db = JSON.parse(fs.readFileSync('./src/DB/db.json', 'utf8'));

console.log('=== VERIFYING DATE FORMAT ===\n');

const seriesToCheck = [
  'new-training-2026',
  'tech-series', 
  'bnsp-series',
  'esg-series',
  'finance-series',
  'leadership-series',
  'sales-marketing-series',
  'hc-training-series',
  'office-adm-series',
  'credit-collection-series'
];

let totalChecked = 0;
let stillHasDuplicates = 0;

seriesToCheck.forEach(seriesKey => {
  if (!db[seriesKey] || !Array.isArray(db[seriesKey]) || db[seriesKey].length === 0) return;
  
  const series = db[seriesKey][0];
  if (!series.data || !Array.isArray(series.data)) return;
  
  series.data.forEach(programData => {
    const programTitle = Object.keys(programData).find(k => k !== 'id');
    if (!programTitle) return;
    
    const schedules = programData[programTitle];
    if (!Array.isArray(schedules)) return;
    
    schedules.forEach(schedule => {
      if (!schedule.data) return;
      totalChecked++;
      
      // Check for pattern like "4-4 " or "13-13 "
      if (/(\d+)-\1\s/.test(schedule.data)) {
        console.log(`❌ Still has duplicate: "${schedule.data}" in ${programTitle}`);
        stillHasDuplicates++;
      }
    });
  });
});

console.log(`\n📊 Total schedules checked: ${totalChecked}`);
console.log(`${stillHasDuplicates === 0 ? '✅' : '❌'} Schedules with duplicate format: ${stillHasDuplicates}`);

if (stillHasDuplicates === 0) {
  console.log('\n🎉 All dates are now in correct format!\n');
} else {
  console.log('\n⚠️ Some dates still need fixing.\n');
}
