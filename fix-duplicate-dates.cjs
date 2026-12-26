const fs = require('fs');

// Read database
const db = JSON.parse(fs.readFileSync('./src/DB/db.json', 'utf8'));

let totalFixed = 0;

// Series to check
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

console.log('=== FIXING DUPLICATE DATE FORMAT (e.g., 4-4 Feb → 4 Feb) ===\n');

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
      
      const originalDate = schedule.data;
      
      // Fix pattern: "4-4 Feb" → "4 Feb" (same number repeated)
      const fixedDate = originalDate.replace(/(\d+)-\1(\s)/g, '$1$2');
      
      if (fixedDate !== originalDate) {
        console.log(`✅ Fixed: "${originalDate}" → "${fixedDate}"`);
        console.log(`   Program: ${programTitle}`);
        schedule.data = fixedDate;
        totalFixed++;
      }
    });
  });
});

// Write back to file
fs.writeFileSync('./src/DB/db.json', JSON.stringify(db, null, 2), 'utf8');

console.log(`\n✅ Total fixed: ${totalFixed} schedules`);
console.log('✅ Database updated successfully!\n');
