import fs from 'fs';

const holidays2027 = [
  '2027-01-01', '2027-01-05', '2027-02-06', '2027-03-08', '2027-03-10', 
  '2027-03-11', '2027-03-26', '2027-03-28', '2027-05-01', '2027-05-06',
  '2027-05-17', '2027-05-20', '2027-06-01', '2027-06-06', '2027-08-15',
  '2027-08-17', '2027-12-25', '2027-12-26',
  '2027-02-05', '2027-03-09', '2027-03-12', '2027-03-15', '2027-03-25',
  '2027-05-18', '2027-05-19', '2027-12-24'
];

const monthMap = {
  'Jan': 1, 'Feb': 2, 'Mar': 3, 'Apr': 4, 'Mei': 5, 'Jun': 6,
  'Jul': 7, 'Agu': 8, 'Sep': 9, 'Okt': 10, 'Nov': 11, 'Des': 12
};

function isWeekend(year, month, day) {
  const date = new Date(year, month - 1, day);
  const dayOfWeek = date.getDay();
  return dayOfWeek === 0 || dayOfWeek === 6;
}

function isHoliday(year, month, day) {
  const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  return holidays2027.includes(dateStr);
}

// Read db.json
const dbData = JSON.parse(fs.readFileSync('src/DB/db.json', 'utf8'));

console.log('🔍 Checking all schedules for conflicts with 2027 holidays/weekends...\n');

const conflicts = [];
let totalChecked = 0;

const seriesKeys = [
  'new-training-2026', 'tech-series', 'bnsp-series', 'esg-series',
  'finance-series', 'office-adm-series', 'leadership-series',
  'sales-marketing-series', 'credit-collection-series', 'hc-training-series'
];

seriesKeys.forEach(seriesKey => {
  const series = dbData[seriesKey];
  if (!series || !series[0] || !series[0].data) return;
  
  series[0].data.forEach(programData => {
    const title = Object.keys(programData).find(k => k !== 'id');
    if (!title) return;
    
    const schedules = programData[title];
    if (!Array.isArray(schedules)) return;
    
    schedules.forEach(schedule => {
      if (!schedule.data) return;
      
      totalChecked++;
      
      const match = schedule.data.match(/(\d+)-(\d+)\s+(\w+)/);
      if (match) {
        const [, day1, day2, monthName] = match;
        const month = monthMap[monthName];
        const d1 = parseInt(day1);
        const d2 = parseInt(day2);
        
        const issues = [];
        
        if (isHoliday(2027, month, d1)) {
          issues.push(`${day1} ${monthName} 2027 is a holiday`);
        }
        if (isHoliday(2027, month, d2)) {
          issues.push(`${day2} ${monthName} 2027 is a holiday`);
        }
        if (isWeekend(2027, month, d1)) {
          issues.push(`${day1} ${monthName} 2027 is weekend`);
        }
        if (isWeekend(2027, month, d2)) {
          issues.push(`${day2} ${monthName} 2027 is weekend`);
        }
        
        if (issues.length > 0) {
          conflicts.push({
            program: title,
            schedule: schedule.data,
            issues: issues
          });
        }
      }
    });
  });
});

console.log(`✓ Checked ${totalChecked} schedule entries\n`);

if (conflicts.length === 0) {
  console.log('✅ PERFECT! No conflicts found!');
  console.log('🎉 All schedules are safe from 2027 holidays and weekends!');
} else {
  console.log(`❌ Found ${conflicts.length} conflicts:\n`);
  conflicts.forEach((c, idx) => {
    console.log(`${idx + 1}. ${c.program}`);
    console.log(`   Schedule: ${c.schedule}`);
    console.log(`   Issues: ${c.issues.join(', ')}`);
  });
}
