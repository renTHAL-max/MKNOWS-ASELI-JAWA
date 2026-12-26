import fs from 'fs';

const holidays2027 = [
  '2027-01-01', '2027-01-05', '2027-02-06', '2027-03-08', '2027-03-10', 
  '2027-03-11', '2027-03-26', '2027-03-28', '2027-05-01', '2027-05-06',
  '2027-05-17', '2027-05-20', '2027-06-01', '2027-06-06', '2027-08-15',
  '2027-08-17', '2027-12-25', '2027-12-26',
  // Cuti Bersama
  '2027-02-05', '2027-03-09', '2027-03-12', '2027-03-15', '2027-03-25',
  '2027-05-18', '2027-05-19', '2027-12-24'
];

const monthMap = {
  'Jan': 1, 'Feb': 2, 'Mar': 3, 'Apr': 4, 'Mei': 5, 'Jun': 6,
  'Jul': 7, 'Agu': 8, 'Sep': 9, 'Okt': 10, 'Nov': 11, 'Des': 12
};

function getDayName(year, month, day) {
  const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const date = new Date(year, month - 1, day);
  return days[date.getDay()];
}

function isHoliday(year, month, day) {
  const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  return holidays2027.includes(dateStr);
}

function isWeekend(year, month, day) {
  const date = new Date(year, month - 1, day);
  const dayOfWeek = date.getDay();
  return dayOfWeek === 0 || dayOfWeek === 6;
}

// Check specific dates from ChatGPT
const datesToCheck = [
  '14-15 Jan', '10-11 Feb', '8-9 Feb', '15-16 Feb', '12-13 Jul', '17-18 Nov'
];

console.log('🔍 CHECKING SPECIFIC DATES FROM CHATGPT:\n');
console.log('═══════════════════════════════════════════════════════════════\n');

datesToCheck.forEach(dateStr => {
  const match = dateStr.match(/(\d+)-(\d+)\s+(\w+)/);
  if (!match) return;
  
  const [, day1, day2, monthName] = match;
  const month = monthMap[monthName];
  const d1 = parseInt(day1);
  const d2 = parseInt(day2);
  
  console.log(`📅 ${dateStr} 2027:`);
  console.log(`   ${d1} ${monthName}: ${getDayName(2027, month, d1)}`);
  
  if (isHoliday(2027, month, d1)) {
    console.log(`   ❌ LIBUR NASIONAL/CUTI BERSAMA`);
  } else if (isWeekend(2027, month, d1)) {
    console.log(`   ❌ WEEKEND`);
  } else {
    console.log(`   ✅ Hari kerja`);
  }
  
  console.log(`   ${d2} ${monthName}: ${getDayName(2027, month, d2)}`);
  
  if (isHoliday(2027, month, d2)) {
    console.log(`   ❌ LIBUR NASIONAL/CUTI BERSAMA`);
  } else if (isWeekend(2027, month, d2)) {
    console.log(`   ❌ WEEKEND`);
  } else {
    console.log(`   ✅ Hari kerja`);
  }
  
  console.log('');
});

// Now check ALL dates in db.json comprehensively
console.log('\n═══════════════════════════════════════════════════════════════');
console.log('🔍 COMPREHENSIVE CHECK OF ALL SCHEDULES IN DB.JSON:\n');

const dbData = JSON.parse(fs.readFileSync('src/DB/db.json', 'utf8'));
const conflicts = [];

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
      
      const match = schedule.data.match(/(\d+)-(\d+)\s+(\w+)/);
      if (!match) return;
      
      const [, day1, day2, monthName] = match;
      const month = monthMap[monthName];
      const d1 = parseInt(day1);
      const d2 = parseInt(day2);
      
      const issues = [];
      
      if (isHoliday(2027, month, d1)) {
        issues.push(`${d1} ${monthName} = ${getDayName(2027, month, d1)} (LIBUR)`);
      }
      if (isHoliday(2027, month, d2)) {
        issues.push(`${d2} ${monthName} = ${getDayName(2027, month, d2)} (LIBUR)`);
      }
      if (isWeekend(2027, month, d1)) {
        issues.push(`${d1} ${monthName} = ${getDayName(2027, month, d1)} (WEEKEND)`);
      }
      if (isWeekend(2027, month, d2)) {
        issues.push(`${d2} ${monthName} = ${getDayName(2027, month, d2)} (WEEKEND)`);
      }
      
      if (issues.length > 0) {
        conflicts.push({
          program: title.substring(0, 80),
          schedule: schedule.data,
          issues: issues
        });
      }
    });
  });
});

if (conflicts.length === 0) {
  console.log('✅ PERFECT! Tidak ada konflik dengan libur atau weekend!');
} else {
  console.log(`❌ DITEMUKAN ${conflicts.length} KONFLIK:\n`);
  conflicts.forEach((c, idx) => {
    console.log(`${idx + 1}. ${c.program}`);
    console.log(`   Jadwal: ${c.schedule} 2027`);
    c.issues.forEach(issue => console.log(`   ⚠️  ${issue}`));
    console.log('');
  });
}
