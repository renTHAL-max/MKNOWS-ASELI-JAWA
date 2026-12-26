const fs = require('fs');

// Read database
const db = JSON.parse(fs.readFileSync('./src/DB/db.json', 'utf8'));

// Function to calculate days from date range
function calculateDaysFromSchedule(scheduleData) {
  if (!scheduleData) return 1;
  
  const dateParts = scheduleData.split(' ')[0]; // Get "27-28" from "27-28 Jan"
  
  if (dateParts.includes('–') || dateParts.includes('-')) {
    const rangeParts = dateParts.split(/[–-]/);
    if (rangeParts.length === 2) {
      const startDay = parseInt(rangeParts[0].trim());
      const endDay = parseInt(rangeParts[1].trim());
      if (!isNaN(startDay) && !isNaN(endDay)) {
        return endDay - startDay + 1;
      }
    }
  }
  
  return 1; // Single day
}

// Series to check
const seriesToCheck = [
  { key: 'new-training-2026', name: 'New Training' },
  { key: 'sales-marketing-series', name: 'Sales & Marketing' },
  { key: 'credit-collection-series', name: 'Credit & Collection' },
  { key: 'hc-training-series', name: 'HC Training' },
  { key: 'finance-series', name: 'Finance' },
  { key: 'office-adm-series', name: 'Office Administration' },
  { key: 'leadership-series', name: 'Leadership' },
  { key: 'bnsp-series', name: 'BNSP' },
  { key: 'esg-series', name: 'ESG' },
  { key: 'tech-series', name: 'Tech Series' }
];

console.log('=== VERIFIKASI PERHITUNGAN HARI BERDASARKAN SESI ===\n');

let totalPrograms = 0;
let daysBreakdown = { '1 Day': 0, '2 Days': 0, '3 Days': 0, '4+ Days': 0 };

seriesToCheck.forEach(({ key, name }) => {
  if (!db[key]) {
    console.log(`❌ Series ${name} tidak ditemukan\n`);
    return;
  }
  
  const series = db[key];
  if (!Array.isArray(series) || series.length === 0) return;
  
  const firstSeries = series[0];
  if (!firstSeries.data || !Array.isArray(firstSeries.data)) return;
  
  console.log(`\n📂 ${name} (${key})`);
  console.log('─'.repeat(80));
  
  let seriesPrograms = 0;
  
  firstSeries.data.forEach((programData) => {
    const programTitle = Object.keys(programData).find(k => k !== 'id');
    if (!programTitle) return;
    
    const schedules = programData[programTitle];
    if (!Array.isArray(schedules) || schedules.length === 0) return;
    
    // Get first schedule to determine days
    const firstSchedule = schedules[0];
    const days = calculateDaysFromSchedule(firstSchedule.data);
    
    // Determine duration label
    let duration;
    if (days >= 4) {
      duration = '4+ Days';
    } else if (days === 3) {
      duration = '3 Days';
    } else if (days === 2) {
      duration = '2 Days';
    } else {
      duration = '1 Day';
    }
    
    daysBreakdown[duration]++;
    totalPrograms++;
    seriesPrograms++;
    
    // Show sample schedules
    const sampleSchedules = schedules.slice(0, 3).map(s => s.data).join(', ');
    console.log(`  • ${programTitle.substring(0, 60)}${programTitle.length > 60 ? '...' : ''}`);
    console.log(`    Jadwal: ${sampleSchedules}${schedules.length > 3 ? ` +${schedules.length - 3} lagi` : ''}`);
    console.log(`    Durasi: ${duration} (${days} hari per sesi)`);
  });
  
  console.log(`\n  Total: ${seriesPrograms} programs`);
});

console.log('\n\n=== RINGKASAN ===');
console.log('─'.repeat(80));
console.log(`Total Programs: ${totalPrograms}`);
console.log(`\nBreakdown berdasarkan durasi:`);
console.log(`  • 1 Day  (4 sesi):  ${daysBreakdown['1 Day']} programs`);
console.log(`  • 2 Days (8 sesi):  ${daysBreakdown['2 Days']} programs`);
console.log(`  • 3 Days (12 sesi): ${daysBreakdown['3 Days']} programs`);
console.log(`  • 4+ Days:          ${daysBreakdown['4+ Days']} programs`);
console.log('\n✅ Verifikasi selesai!\n');
